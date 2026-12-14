import { Link } from 'react-router-dom'

function Navigation() {

  return (
<nav className='Nav'>
  <ul>
        <li><a href=''>Home</a></li>
        <li><a href=''>Sneakers</a></li>
        <li><a href=''>Verkopen</a></li>
        <li><a href=''>Inloggen</a></li>
        <li><Link to="/register">Registreren</Link></li>
</ul>
    

 </nav>
  )
}

export default Navigation
