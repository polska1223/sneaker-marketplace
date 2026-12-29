import { useParams, Link } from "react-router-dom"
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import '../Styling/SneakerDetail.css'
import FavoriteButton from "../components/FavoriteButton";
import Comments from "../components/Comments";
import ReserveButton from "../components/ReserveButton";

function SneakerDetail() {
   const { id } = useParams()
   console.log(id)
   const [sneaker, setSneaker] = useState(null)

useEffect(() => {
    async function fetchSneaker() {
        const { data, error } = await supabase
            .from('Sneakers')
            .select('*')
            .eq('id', id)
            .single()

        console.log(data)
        console.log(error)

        if (!error) {
            setSneaker(data)
        }
    }

    fetchSneaker()
}, [id])


if (!sneaker) {
    return <p>Sneaker wordt geladen...</p>
}
    return (
    <section className="sneakerDetails">

        <Link className="backLink" to="/">
            ← Terug naar sneakers
        </Link>

        <div className="detailcontainer">

            <div className="detailimage">
                <img src={sneaker.image_url} alt={sneaker.Name} />
            </div>

            <div className="Detailinfo">
                <h2>{sneaker.Name}</h2>
                <strong>€ {sneaker.price}</strong>

                <p>Merk: {sneaker.brand}</p>
                <p>Maat: {sneaker.size}</p>
                <p>Conditie: {sneaker.condition}</p>

                <h3>Beschrijving</h3>
                <p>{sneaker.description}</p>

                <button>Reserveer sneaker</button>
                <FavoriteButton sneakerId={sneaker.id} />

                <Comments sneakerId={sneaker.id} />
                <ReserveButton sneaker={sneaker} />
            </div>

        </div>

    </section>
)

}

export default SneakerDetail