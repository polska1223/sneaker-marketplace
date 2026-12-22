import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Sell.css";

function Sell() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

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

    function handleSubmit(e) {
        e.preventDefault();
        alert("Formulier ingevuld!");
    }

    if (!user) return <p>Laden...</p>;

    return (
        <section className="sellPage">
            <div className="sellContainer">

                <h1>VERKOOP JOUW SNEAKERS</h1>
                <p>Geef jouw sneakers een tweede leven.</p>

                <form onSubmit={handleSubmit}>

                    <label>Naam</label>
                    <input type="text" required />

                    <label>Merk</label>
                    <input type="text" required />

                    <label>Prijs (€)</label>
                    <input type="number" min="1" step="0.01" required />

                    <label>Maat</label>
                    <input type="number" min="20" max="55" step="0.5" required />

                    <label>Conditie</label>
                    <select required>
                        <option value="">Kies een conditie</option>
                        <option>Nieuw</option>
                        <option>Zo goed als nieuw</option>
                        <option>Goed</option>
                        <option>Gebruikt</option>
                    </select>

                    <label>Beschrijving</label>
                    <textarea required />

                    <label>Afbeelding</label>
                    <input type="file" accept="image/*" required />

                    <button type="submit">
                        Advertentie plaatsen
                    </button>

                </form>
            </div>
        </section>
    );
}

export default Sell;