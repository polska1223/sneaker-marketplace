import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleLogin(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: password
            });

            if (error) {
                setError("Inloggen mislukt. Controleer je gegevens.");
                return;
            }

            navigate("/");
        } catch {
            setError("Er is iets misgegaan. Probeer het opnieuw.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="loginPage">
            <div className="loginContainer">
                <h1>INLOGGEN</h1>
                <p>Welkom terug bij Sneaker Marketplace.</p>

                <form onSubmit={handleLogin}>
                    <label htmlFor="email">E-mailadres</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Vul je e-mailadres in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Wachtwoord</label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Vul je wachtwoord in"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    {error && (
                        <p className="loginError" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        className="loginButton"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Bezig met inloggen..." : "Inloggen"}
                    </button>
                </form>

                <p className="registerLink">
                    Nog geen account?{" "}
                    <Link to="/register">Registreren</Link>
                </p>

                <Link className="loginBack" to="/">
                Terug naar home
                </Link>
            </div>
        </section>
    );
}

export default Login;