import '../Styling/SneakerCard.css'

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
<button>bekijk advertentie</button>



</section>

)

}

export default SneakerCard