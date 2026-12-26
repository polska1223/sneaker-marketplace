import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Favorites.css";

function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function getFavorites() {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                navigate("/login");
                return;
            }

            setUser(user);

            const { data, error } = await supabase
                .from("favorites")
                .select("sneaker_id, Sneakers(*)")
                .eq("user_id", user.id);

            if (error) alert(error.message);

            setFavorites(data || []);
            setLoading(false);
        }

        getFavorites();
    }, [navigate]);

    async function removeFavorite(id) {
        const { error } = await supabase
            .from("favorites")
            .delete()
            .eq("user_id", user.id)
            .eq("sneaker_id", id);

        if (error) {
            alert(error.message);
            return;
        }

        setFavorites(favorites.filter(
            (favorite) => favorite.sneaker_id !== id
        ));
    }

    if (loading) return <p>Favorieten laden...</p>;

    return (
        <section className="favoritesPage">

            <h1>MIJN FAVORIETEN</h1>
            <p>Bekijk jouw opgeslagen sneakers.</p>

            {favorites.length === 0 && (
                <p>Je hebt nog geen favorieten.</p>
            )}

            <div className="favoritesGrid">

                {favorites.map(({ Sneakers: sneaker, sneaker_id }) => (
                    <div className="favoriteCard" key={sneaker_id}>

                        <Link to={`/sneakers/${sneaker.id}`}>
                            <img
                                src={sneaker.image_url}
                                alt={sneaker.Name}
                            />

                            <h3>{sneaker.Name}</h3>
                            <p>{sneaker.brand}</p>
                            <p>€ {sneaker.price}</p>
                        </Link>

                        <button
                            onClick={() => removeFavorite(sneaker_id)}
                        >
                            Verwijderen
                        </button>

                    </div>
                ))}

            </div>
        </section>
    );
}

export default Favorites;