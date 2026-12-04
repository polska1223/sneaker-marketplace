import './App.css'
import Navigation from './components/NavigationBar.jsx'
import Hero from './components/Hero.jsx'
import SneakerList from './components/SneakerList.jsx'
import Footer from './components/Footer.jsx'

function App() {

  return (
    <div>
<h1>Sneaker Marketplace</h1>
<Navigation/>

<Hero/>
<SneakerList/>
  
  <Footer/>
    </div>      
  
)


}

export default App
