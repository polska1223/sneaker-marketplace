import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Sell.css";
import AuthenticityForm from "../components/AuthenticityForm";

function EditSneaker() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [sneaker, setSneaker] = useState(null);
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function getSneaker() {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                navigate("/login");
                return;
            }

            const { data, error } = await supabase
                .from("Sneakers")
                .select("*")
                .eq("id", id)
                .eq("user_id", user.id)
                .single();

            if (error || !data) {
                navigate("/profile");
                return;
            }

            setSneaker(data);
        }

        getSneaker();
    }, [id, navigate]);

    function handleChange(e) {
        setSneaker({
            ...sneaker,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        setMessage("");

        const form = new FormData(e.target);

        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            navigate("/login");
            return;
        }

        // Extra foto's ophalen
        const extraFiles = form
            .getAll("extra_images")
            .filter((file) => file.size > 0);

        // Bestaande foto's behouden
        const extraImages = [...(sneaker.extra_images || [])];

        if (extraImages.length + extraFiles.length > 5) {
            setMessage("Je mag maximaal 5 extra foto's hebben.");
            setSaving(false);
            return;
        }

        // Nieuwe foto's uploaden
        for (const file of extraFiles) {
            const path =
                `${user.id}/${crypto.randomUUID()}-${file.name}`;

            const { error } = await supabase.storage
                .from("sneakers")
                .upload(path, file);

            if (error) {
                setMessage(error.message);
                setSaving(false);
                return;
            }

            const { data } = supabase.storage
                .from("sneakers")
                .getPublicUrl(path);

            extraImages.push(data.publicUrl);
        }

        // Advertentie aanpassen
        const { data, error } = await supabase
            .from("Sneakers")
            .update({
                Name: sneaker.Name,
                brand: sneaker.brand,
                price: Number(sneaker.price),
                size: Number(sneaker.size),
                condition: sneaker.condition,
                description: sneaker.description,

                extra_images: extraImages,
                original_box: form.has("original_box"),
                proof_of_purchase: form.has("proof_of_purchase"),
                label_checked: form.has("label_checked"),
                stitching_checked: form.has("stitching_checked"),
                logo_checked: form.has("logo_checked"),
                sole_checked: form.has("sole_checked")
            })
            .eq("id", id)
            .eq("user_id", user.id)
            .select("id")
            .single();

        if (error || !data) {
            setMessage("Advertentie aanpassen mislukt.");
            setSaving(false);
            return;
        }

        navigate("/profile");
    }

    if (!sneaker) return <p>Laden...</p>;

    return (
        <section className="sellPage">
            <div className="sellContainer">

                <h1>ADVERTENTIE BEWERKEN</h1>

                <form onSubmit={handleSubmit}>

                    <label>Naam</label>
                    <input
                        name="Name"
                        value={sneaker.Name}
                        onChange={handleChange}
                        required
                    />

                    <label>Merk</label>
                    <input
                        name="brand"
                        value={sneaker.brand}
                        onChange={handleChange}
                        required
                    />

                    <label>Prijs (€)</label>
                    <input
                        name="price"
                        type="number"
                        min="1"
                        step="0.01"
                        value={sneaker.price}
                        onChange={handleChange}
                        required
                    />

                    <label>Maat</label>
                    <input
                        name="size"
                        type="number"
                        min="20"
                        max="55"
                        step="0.5"
                        value={sneaker.size}
                        onChange={handleChange}
                        required
                    />

                    <label>Conditie</label>
                    <select
                        name="condition"
                        value={sneaker.condition}
                        onChange={handleChange}
                        required
                    >
                        <option>Nieuw</option>
                        <option>Zo goed als nieuw</option>
                        <option>Goed</option>
                        <option>Gebruikt</option>
                    </select>

                    <label>Beschrijving</label>
                    <textarea
                        name="description"
                        value={sneaker.description}
                        onChange={handleChange}
                        required
                    />

                    <AuthenticityForm sneaker={sneaker} />

                    <p>
                        Aantal bestaande extra foto's:
                        {" "}{sneaker.extra_images?.length || 0}/5
                    </p>

                    <button type="submit" disabled={saving}>
                        {saving
                            ? "Bezig met opslaan..."
                            : "Wijzigingen opslaan"}
                    </button>

                    <p>{message}</p>

                </form>
            </div>
        </section>
    );
}

export default EditSneaker;