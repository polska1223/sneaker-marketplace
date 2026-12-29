import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../Styling/Reservations.css";

function Reservations() {
    const [reservations, setReservations] = useState([]);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function getUser() {
            const { data } = await supabase.auth.getUser();

            if (!data.user) {
                navigate("/login");
                return;
            }

            setUser(data.user);
            getReservations();
        }

        getUser();
    }, [navigate]);

    async function getReservations() {
        const { data, error } = await supabase
            .from("reservations")
            .select("*, Sneakers(*)");

        if (error) {
            alert(error.message);
            return;
        }

        setReservations(data || []);
    }

    async function acceptReservation(id) {
        const { error } = await supabase.rpc(
            "accept_reservation",
            { reservation_id: id }
        );

        if (error) {
            alert(error.message);
            return;
        }

        getReservations();
    }

    if (!user) return <p>Laden...</p>;

    return (
        <section className="reservationsPage">
            <h1>MIJN RESERVERINGEN</h1>

            {reservations.length === 0 && (
                <p>Je hebt nog geen reserveringen.</p>
            )}

            {reservations.map((reservation) => (
                <div className="reservationCard" key={reservation.id}>

                    <img
                        src={reservation.Sneakers.image_url}
                        alt={reservation.Sneakers.Name}
                    />

                    <div>
                        <Link to={`/sneakers/${reservation.sneaker_id}`}>
                            <h2>{reservation.Sneakers.Name}</h2>
                        </Link>

                        <p>€ {reservation.Sneakers.price}</p>

                        <p>
                            Status: {reservation.status}
                        </p>

                        <p>
                            {reservation.buyer_id === user.id
                                ? "Mijn aanvraag"
                                : "Ontvangen aanvraag"}
                        </p>

                        {reservation.Sneakers.user_id === user.id &&
                            reservation.status === "pending" && (
                                <button
                                    className="reserveButton"
                                    onClick={() =>
                                        acceptReservation(reservation.id)
                                    }
                                >
                                    Accepteren
                                </button>
                            )}
                    </div>

                </div>
            ))}
        </section>
    );
}

export default Reservations;