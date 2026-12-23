import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [username, setUsername] = useState("");
    const [bio, setBio] = useState("");
    const [avatar, setAvatar] = useState("");
    const [file, setFile] = useState(null);
    const [sneakers, setSneakers] = useState([]);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getProfile();
    }, []);

    async function getProfile() {
        const { data: { user } } = await supabase.auth.getUser();
async function deleteSneaker(id) {
    if (!window.confirm("Weet je zeker dat je deze advertentie wilt verwijderen?")) {
        return;
    }

    const { data, error } = await supabase
        .from("Sneakers")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)
        .select("id")
        .single();

    if (error || !data) {
        alert("Verwijderen mislukt.");
        return;
    }

    setSneakers(sneakers.filter((sneaker) => sneaker.id !== id));
}


        if (!user) {
            navigate("/login");
            return;
        }

        setUser(user);

        const { data: profile, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();

        if (error) {
            setMessage(error.message);
            return;
        }

        setUsername(profile?.username || user.user_metadata?.username || "");
        setBio(profile?.bio || "");
        setAvatar(profile?.avatar_url || "");

        const { data, error: sneakerError } = await supabase
            .from("Sneakers")
            .select("*")
            .eq("user_id", user.id);

        if (sneakerError) {
            setMessage(sneakerError.message);
        }

        setSneakers(data || []);
    }

    async function saveProfile(e) {
        e.preventDefault();
        setMessage("");

        let imageUrl = avatar;

        if (file) {
            const path = `${user.id}/${crypto.randomUUID()}-${file.name}`;

            const { error } = await supabase.storage
                .from("Avatars")
                .upload(path, file);

            if (error) {
                setMessage(error.message);
                return;
            }

            const { data } = supabase.storage
                .from("Avatars")
                .getPublicUrl(path);

            imageUrl = data.publicUrl;
        }

        const { error } = await supabase.from("profiles").upsert({
            id: user.id,
            username: username.trim(),
            bio: bio,
            avatar_url: imageUrl
        });

        if (error) {
            setMessage(error.message);
            return;
        }

        setAvatar(imageUrl);
        setFile(null);

        const { error: authError } = await supabase.auth.updateUser({
            data: { username: username.trim() }
        });

        setMessage(authError
            ? "Profiel opgeslagen, maar navigatienaam niet bijgewerkt."
            : "Profiel opgeslagen!");
    }

    if (!user) return <p>Profiel laden...</p>;

    return (
        <section className="profilePage">
            <div className="profileContainer">
                <h1>MIJN PROFIEL</h1>

                <div className="profileAvatar">
                    {avatar ? (
                        <img src={avatar} alt="Profielfoto" />
                    ) : (
                        username.charAt(0).toUpperCase()
                    )}
                </div>

                <form onSubmit={saveProfile}>
                    <label>Profielfoto</label>
                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setFile(e.target.files[0] || null)}
                    />

                    <label>Gebruikersnaam</label>
                    <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        minLength={3}
                        maxLength={50}
                        required
                    />

                    <label>E-mailadres</label>
                    <input value={user.email} disabled />

                    <label>Biografie</label>
                    <textarea
                        value={bio}
                        maxLength={250}
                        onChange={(e) => setBio(e.target.value)}
                    />

                    <button className="profileButton" type="submit">
                        Opslaan
                    </button>

                    <p>{message}</p>
                </form>

                <Link to={`/profile/${user.id}`}>
                    Bekijk openbaar profiel
                </Link>

                <h2>Mijn advertenties</h2>

                {sneakers.length === 0 && (
                    <p>Je hebt nog geen advertenties.</p>
                )}

                {sneakers.map((sneaker) => (
    <div className="myAdvertisement" key={sneaker.id}>

        <Link to={`/sneakers/${sneaker.id}`}>
            {sneaker.Name} - € {sneaker.price}
        </Link>

        <div className="advertisementActions">

            <Link
                className="editButton"
                to={`/edit-sneaker/${sneaker.id}`}
            >
                Bewerken
            </Link>

            <button
                className="deleteButton"
                onClick={() => deleteSneaker(sneaker.id)}
            >
                Verwijderen
            </button>

        </div>

    </div>
))}
            </div>
        </section>
    );
}

export default Profile;