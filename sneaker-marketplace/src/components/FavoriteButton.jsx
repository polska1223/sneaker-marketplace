import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Favorites.css";

function FavoriteButton({ sneakerId }) {
    const [favorite, setFavorite] = useState(false);
    const [user, setUser] = useState(null);
    const [busy, setBusy] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function checkFavorite() {
            const { data: { user } } = await supabase.auth.getUser();

            setUser(user);

            if (user) {
                const { data } = await supabase
                    .from("favorites")
                    .select("*")
                    .eq("user_id", user.id)
                    .eq("sneaker_id", sneakerId)
                    .maybeSingle();

                setFavorite(!!data);
            } else {
                setFavorite(false);
            }

            setBusy(false);
        }

        checkFavorite();
    }, [sneakerId]);

    async function toggleFavorite() {
        if (!user) {
            navigate("/login");
            return;
        }

        setBusy(true);

        if (favorite) {
            const { error } = await supabase
                .from("favorites")
                .delete()
                .eq("user_id", user.id)
                .eq("sneaker_id", sneakerId);

            if (!error) setFavorite(false);
            else alert(error.message);

        } else {
            const { error } = await supabase
                .from("favorites")
                .insert({
                    user_id: user.id,
                    sneaker_id: sneakerId
                });

            if (!error) setFavorite(true);
            else alert(error.message);
        }

        setBusy(false);
    }

    return (
        <button
            type="button"
            className="favoriteButton"
            onClick={toggleFavorite}
            disabled={busy}
            aria-label={favorite ? "Favoriet verwijderen" : "Favoriet toevoegen"}
            aria-pressed={favorite}
        >
            {favorite ? "♥" : "♡"}
        </button>
    );
}

export default FavoriteButton;