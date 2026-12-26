import '../Styling/SneakerCard.css'
import { Link } from 'react-router-dom'
import FavoriteButton from "./FavoriteButton";

function SneakerCard( { sneaker }){
return(
<section className='sneakerCard'> 
    <img src={sneaker.image_url} alt={sneaker.Name} />
<h2>{sneaker.Name}</h2>
<p>{sneaker.brand}</p>
<p>{sneaker.size}</p>
<p>{sneaker.condition}</p>
<strong>{sneaker.description}</strong>
<strong>€ {sneaker.price}</strong>
<Link to={`/sneakers/${sneaker.id}`}>
    Bekijk advertentie
</Link>
<FavoriteButton sneakerId={sneaker.id} />



</section>

)

}

export default SneakerCard