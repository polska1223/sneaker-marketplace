import './App.css'
import Navigation from './components/NavigationBar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import SneakerDetail from './pages/SneakerDetail.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <BrowserRouter>
<h1>Sneaker Marketplace</h1>
<Navigation/>
 <Routes>
  
  <Route path="/" element={<Home />} />
  <Route path="/sneakers/:id" element={<SneakerDetail />} />
 </Routes>
  
  <Footer/>
    </BrowserRouter>      
  
)


}

export default App
