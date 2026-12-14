import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import '../Styling/Register.css'

function Register() {

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

     async function handleRegister(event) {

        event.preventDefault()

        setError('')
        setSuccess('')

        if (!username.trim() || !email.trim() || !password || !confirmPassword) {
            setError('Vul alle velden in.')
            return
        }

        if (username.trim().length < 3) {
            setError('Je gebruikersnaam moet minimaal 3 tekens bevatten.')
            return
        }

        if (password.length < 6) {
            setError('Je wachtwoord moet minimaal 6 tekens bevatten.')
            return
        }

        if (password !== confirmPassword) {
            setError('De wachtwoorden komen niet overeen.')
            return
        }

        setLoading(true)

        try {
            const { error } = await supabase.auth.signUp({
                email: email.trim(),
                password: password,
                options: {
                    data: {
                        username: username.trim()
                    }
                }
            })

            if (error) {
                setError('Registratie mislukt: ' + error.message)
                return
            }

            setSuccess('Controleer je e-mail om je registratie te bevestigen.')

            setUsername('')
            setEmail('')
            setPassword('')
            setConfirmPassword('')

        } catch {
            setError('Er is iets misgegaan. Probeer het opnieuw.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="registerPage">

            <div className="registerContainer">

                <h2>ACCOUNT AANMAKEN</h2>

                <p>
                    Word onderdeel van Sneaker Marketplace.
                </p>

                <form onSubmit={handleRegister}>

                    <label htmlFor="username">Gebruikersnaam</label>

                    <input
                        id="username"
                        type="text"
                        placeholder="Gebruikersnaam"
                        value={username}
                        onChange={event => setUsername(event.target.value)}
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="email">E-mailadres</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="E-mailadres"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Wachtwoord</label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Wachtwoord"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        autoComplete="new-password"
                        required
                    />

                    <label htmlFor="confirmPassword">
                        Herhaal wachtwoord
                    </label>

                    <input
                        id="confirmPassword"
                        type="password"
                        placeholder="Herhaal wachtwoord"
                        value={confirmPassword}
                        onChange={event => setConfirmPassword(event.target.value)}
                        autoComplete="new-password"
                        required
                    />

                    {error && (
                        <p className="registerError" role="alert">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="registerSuccess" role="status">
                            {success}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Account aanmaken...' : 'Registreren'}
                    </button>

                </form>

                <Link className="registerBack" to="/">
                Terug naar homepage
                </Link>

            </div>

        </section>
    )
}

export default Register