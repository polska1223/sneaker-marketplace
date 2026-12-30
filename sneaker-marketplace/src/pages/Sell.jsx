import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Sell.css";
import AuthenticityForm from "../components/AuthenticityForm";

function Sell() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function checkUser() {
            const { data } = await supabase.auth.getUser();

            if (!data.user) {
                navigate("/login");
                return;
            }

            setUser(data.user);
        }

        checkUser();
    }, [navigate]);

    async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const form = new FormData(e.target);

    const file = form.get("image");

    const extraFiles = form
        .getAll("extra_images")
        .filter((file) => file.size > 0);

    if (extraFiles.length > 5) {
        setMessage("Je mag maximaal 5 extra foto's toevoegen.");
        setSaving(false);
        return;
    }

    // Hoofdafbeelding uploaden
    const path = `${user.id}/${crypto.randomUUID()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
        .from("sneakers")
        .upload(path, file);

    if (uploadError) {
        setMessage(uploadError.message);
        setSaving(false);
        return;
    }

    const { data } = supabase.storage
        .from("sneakers")
        .getPublicUrl(path);

    // Extra afbeeldingen uploaden
    const extraImages = [];

    for (const extraFile of extraFiles) {
        const extraPath =
            `${user.id}/${crypto.randomUUID()}-${extraFile.name}`;

        const { error } = await supabase.storage
            .from("sneakers")
            .upload(extraPath, extraFile);

        if (error) {
            setMessage(error.message);
            setSaving(false);
            return;
        }

        const { data: extraData } = supabase.storage
            .from("sneakers")
            .getPublicUrl(extraPath);

        extraImages.push(extraData.publicUrl);
    }

    // Advertentie opslaan
    const { error } = await supabase.from("Sneakers").insert({
        Name: form.get("name"),
        brand: form.get("brand"),
        price: Number(form.get("price")),
        size: Number(form.get("size")),
        condition: form.get("condition"),
        description: form.get("description"),
        image_url: data.publicUrl,
        user_id: user.id,

        extra_images: extraImages,
        original_box: form.has("original_box"),
        proof_of_purchase: form.has("proof_of_purchase"),
        label_checked: form.has("label_checked"),
        stitching_checked: form.has("stitching_checked"),
        logo_checked: form.has("logo_checked"),
        sole_checked: form.has("sole_checked")
    });

    if (error) {
        setMessage(error.message);
        setSaving(false);
        return;
    }

    navigate("/");
}

    if (!user) return <p>Laden...</p>;

    return (
        <section className="sellPage">
            <div className="sellContainer">

                <h1>VERKOOP JOUW SNEAKERS</h1>
                <p>Geef jouw sneakers een tweede leven.</p>

                <form onSubmit={handleSubmit}>

                    <label>Naam</label>
                    <input name="name" type="text" required />

                    <label>Merk</label>
                    <input name="brand" type="text" required />

                    <label>Prijs (€)</label>
                    <input name="price" type="number" min="1" step="0.01" required />

                    <label>Maat</label>
                    <input name="size" type="number" min="20" max="55" step="0.5" required />

                    <label>Conditie</label>
                    <select name="condition" required>
                        <option value="">Kies een conditie</option>
                        <option>Nieuw</option>
                        <option>Zo goed als nieuw</option>
                        <option>Goed</option>
                        <option>Gebruikt</option>
                    </select>

                    <label>Beschrijving</label>
                    <textarea name="description" required />

                    <label>Afbeelding</label>
                    <input
                        name="image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        required
                    />

                     <AuthenticityForm />

                    <button type="submit" disabled={saving}>
                        {saving ? "Bezig met plaatsen..." : "Advertentie plaatsen"}
                    </button>

                    <p>{message}</p>


                </form>
            </div>
        </section>
    );
}

export default Sell;