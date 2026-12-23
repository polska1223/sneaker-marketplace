import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Sell.css";

function EditSneaker() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [sneaker, setSneaker] = useState(null);
    const [message, setMessage] = useState("");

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

        const { data, error } = await supabase
            .from("Sneakers")
            .update({
                Name: sneaker.Name,
                brand: sneaker.brand,
                price: Number(sneaker.price),
                size: Number(sneaker.size),
                condition: sneaker.condition,
                description: sneaker.description
            })
            .eq("id", id)
            .select("id")
            .single();

        if (error || !data) {
            setMessage("Advertentie aanpassen mislukt.");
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

                    <button type="submit">
                        Wijzigingen opslaan
                    </button>

                    <p>{message}</p>

                </form>
            </div>
        </section>
    );
}

export default EditSneaker;