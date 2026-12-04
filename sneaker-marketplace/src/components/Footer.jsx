import '../Styling/footer.css'

function Footer() {

  return (
<footer className='Footer'>
<div className="FooterContainer">
 <div className="BedrijfsInformatie">
 <h3>SNEAKER MARKETPLACE</h3>
 <p>Koop en verkoop jouw favoriete sneakers. Geef sneakers een tweede leven.</p>
 </div>

 <div className="Navigatie-Footer">
 <h3>NAVIGATIE</h3>
 <ul>
    <li><a href="">Home</a></li>
    <li><a href="">Sneakers</a></li>
    <li><a href="">Verkopen</a></li>
    <li><a href="">Inloggen</a></li>
 </ul>
 </div>

 <div>
    <h3>INFORMATIE</h3>
    <ul>
        <li><a href="">Over ons</a></li>
        <li><a href="">Contact</a></li>
        <li><a href="">Privacybeleid</a></li>
        <li><a href="">Voorwaarden</a></li>
    </ul>
 </div>

</div>


<div className="Footer-Bottom">
    <p>© 2026 Sneaker Marketplace</p>
</div>

</footer>
  )
}

export default Footer
