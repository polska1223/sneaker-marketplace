import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Reservations.css";

function ReserveButton({ sneaker }) {
    const [message, setMessage] = useState("");
    const [requested, setRequested] = useState(false);
    const navigate = useNavigate();

    async function reserveSneaker() {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            navigate("/login");
            return;
        }

        if (user.id === sneaker.user_id) {
            setMessage("Je kunt je eigen sneaker niet reserveren.");
            return;
        }

        const { error } = await supabase
            .from("reservations")
            .insert({
                sneaker_id: sneaker.id,
                buyer_id: user.id
            });

        if (error) {
            setMessage(
                error.code === "23505"
                    ? "Je hebt al een reservering aangevraagd."
                    : error.message
            );
            return;
        }

        setRequested(true);
        setMessage("Reservering aangevraagd!");
    }

    return (
        <div>
            <button
                className="reserveButton"
                onClick={reserveSneaker}
                disabled={sneaker.status !== "available" || requested}
            >
                {sneaker.status === "reserved"
                    ? "Gereserveerd"
                    : requested
                        ? "Aangevraagd"
                        : "Reserveren"}
            </button>

            <p>{message}</p>
        </div>
    );
}

export default ReserveButton;