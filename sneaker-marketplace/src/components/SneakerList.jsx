import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import SneakerCard from './sneakercard.jsx'
import '../Styling/SneakerList.css'


function SneakerList(){
const [sneakers, setSneakers] = useState([])

useEffect(() => {
async function fetchsneakers() {
    const { data, error } = await supabase
    .from('Sneakers')
    .select('*')

    console.log(data)
    console.log(error)
if (!error) {
    setSneakers(data)
}

}
fetchsneakers()
}, [])


return (
    <section className="sneakerlist">
        <h2>Ontdek sneakers</h2>

        <div className="sneakerGrid">
            {sneakers.map(sneaker => (
                <SneakerCard
                    key={sneaker.id}
                    sneaker={sneaker}
                />
            ))}
        </div>
    </section>
)


}

export default SneakerList