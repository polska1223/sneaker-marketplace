import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import SneakerCard from './SneakerCard'
import SearchBar from './SearchBar'
import '../Styling/SneakerList.css'

function SneakerList() {

    const [sneakers, setSneakers] = useState([])
    const [search, setSearch] = useState('')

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

    const searchTerm = search.trim().toLowerCase()

    const filteredSneakers = sneakers.filter(sneaker =>
        (sneaker.Name || '').toLowerCase().includes(searchTerm) || (sneaker.brand || '').toLowerCase().includes(searchTerm)
    )

    return (
        <section className="sneakerlist">

            <h2>Ontdek sneakers</h2>

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <p className="searchResults">
                {filteredSneakers.length} advertenties gevonden
            </p>

            {filteredSneakers.length === 0 ? (

                <p className="noResults">
                    Geen sneakers gevonden.
                </p>

            ) : (

                <div className="sneakerGrid">

                    {filteredSneakers.map(sneaker => (
                        <SneakerCard
                            key={sneaker.id}
                            sneaker={sneaker}
                        />
                    ))}

                </div>

            )}

        </section>
    )
}

export default SneakerList