import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Comments.css";

function Comments({ sneakerId }) {
    const [comments, setComments] = useState([]);
    const [message, setMessage] = useState("");
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function getUser() {
            const { data } = await supabase.auth.getUser();
            setUser(data.user);
        }

        getUser();
        getComments();
    }, [sneakerId]);

    async function getComments() {
        const { data, error } = await supabase
            .from("comments")
            .select("*")
            .eq("sneaker_id", sneakerId)
            .order("created_at", { ascending: true });

        if (error) {
            alert(error.message);
            return;
        }

        const { data: profiles, error: profileError } = await supabase
            .from("profiles")
            .select("id, username");

        if (profileError) {
            alert(profileError.message);
            return;
        }

        const results = data.map((comment) => ({
            ...comment,
            username: profiles.find(
                (profile) => profile.id === comment.user_id
            )?.username || "Gebruiker"
        }));

        setComments(results);
    }

    async function addComment(e) {
        e.preventDefault();

        if (!user || !message.trim()) return;

        const { error } = await supabase
            .from("comments")
            .insert({
                sneaker_id: sneakerId,
                user_id: user.id,
                message: message.trim()
            });

        if (error) {
            alert(error.message);
            return;
        }

        setMessage("");
        getComments();
    }

    return (
        <section className="commentsSection">
            <h2>Reacties ({comments.length})</h2>

            {comments.length === 0 && (
                <p>Er zijn nog geen reacties.</p>
            )}

            {comments.map((comment) => (
                <div className="comment" key={comment.id}>
                    <strong>{comment.username}</strong>
                    <p>{comment.message}</p>
                </div>
            ))}

            {user ? (
                <form onSubmit={addComment}>
                    <textarea
                        placeholder="Stel een vraag aan de verkoper..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        maxLength={500}
                        required
                    />

                    <button type="submit">
                        Reactie plaatsen
                    </button>
                </form>
            ) : (
                <p>
                    <Link to="/login">Log in</Link> om te reageren.
                </p>
            )}
        </section>
    );
}

export default Comments;