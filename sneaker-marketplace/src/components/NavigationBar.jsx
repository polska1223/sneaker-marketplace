import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Navigation() {
    const [user, setUser] = useState(null);
    const [logoutError, setLogoutError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((event, session) => {
                setUser(session?.user ?? null);
            });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    async function handleLogout() {
        setLogoutError("");

        const { error } = await supabase.auth.signOut();

        if (error) {
            setLogoutError("Uitloggen mislukt.");
            return;
        }

        navigate("/");
    }

    return (
        <nav className="Nav">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/">Sneakers</Link></li>
                <Link to="/favorites">Favorieten</Link>
                <Link to="/reservations">Reserveringen</Link>
                <Link to="/sell">Verkopen</Link>

                {user ? (
                    <>
                        <li>
                            <Link to="/profile" className="navUsername">
                                   {user.user_metadata?.username || user.email}
                            </Link>
                        </li>

                        <li>
                            <button
                                className="logoutButton"
                                onClick={handleLogout}
                            >
                                Uitloggen
                            </button>

                            {logoutError && (
                                <span role="alert">{logoutError}</span>
                            )}
                        </li>
                    </>
                ) : (
                    <>
                        <li>
                            <Link to="/login">Inloggen</Link>
                        </li>

                        <li>
                            <Link to="/register">Registreren</Link>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navigation;