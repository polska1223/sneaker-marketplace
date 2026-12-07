import { useParams } from "react-router-dom"
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'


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
         <h2>Sneaker details</h2>
         <img src={sneaker.image_url} alt={sneaker.Name} />
         <h2>{sneaker.Name}</h2>
         <p>{sneaker.brand}</p>
         <p>{sneaker.size}</p>
         <p>{sneaker.condition}</p>
         <strong>{sneaker.description}</strong>
         <strong>€ {sneaker.price}</strong>
        
        </section>
    

)

}

export default SneakerDetail