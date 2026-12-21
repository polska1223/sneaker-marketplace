import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Profile.css";

function PublicProfile() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [sneakers, setSneakers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getProfile() {
            const { data } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", id)
                .maybeSingle();

            setProfile(data);

            const { data: advertisements } = await supabase
                .from("Sneakers")
                .select("*")
                .eq("user_id", id);

            setSneakers(advertisements || []);
            setLoading(false);
        }

        getProfile();
    }, [id]);

    if (loading) return <p>Profiel laden...</p>;
    if (!profile) return <p>Profiel niet gevonden.</p>;

    return (
        <section className="profilePage">
            <div className="profileContainer">

                <div className="profileAvatar">
                    {profile.avatar_url ? (
                        <img src={profile.avatar_url} alt="Profielfoto" />
                    ) : (
                        profile.username.charAt(0).toUpperCase()
                    )}
                </div>

                <h1>{profile.username}</h1>
                <p>{profile.bio || "Geen biografie."}</p>

                <h2>Advertenties ({sneakers.length})</h2>

                {sneakers.length === 0 && (
                    <p>Geen advertenties gevonden.</p>
                )}

                {sneakers.map((sneaker) => (
                    <div key={sneaker.id}>
                        <Link to={`/sneakers/${sneaker.id}`}>
                            {sneaker.Name} - € {sneaker.price}
                        </Link>
                    </div>
                ))}

                <Link to="/">Terug naar home</Link>

            </div>
        </section>
    );
}

export default PublicProfile;