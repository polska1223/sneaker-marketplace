import './App.css'
import Navigation from './components/NavigationBar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import SneakerDetail from './pages/SneakerDetail.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/Register.jsx'
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import PublicProfile from "./pages/PublicProfile";
import Sell from "./pages/Sell";
import EditSneaker from "./pages/EditSneaker";
import Favorites from "./pages/Favorites";
import Reservations from "./pages/Reservations";

function App() {

  return (
    <BrowserRouter>
<h1>Sneaker Marketplace</h1>
<Navigation/>
 <Routes>
  
  <Route path="/" element={<Home />} />
  <Route path="/sneakers/:id" element={<SneakerDetail />} />
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/profile/:id" element={<PublicProfile />} />
  <Route path="/sell" element={<Sell />} />
  <Route path="/edit-sneaker/:id" element={<EditSneaker />} />
  <Route path="/favorites" element={<Favorites />} />
  <Route path="/reservations" element={<Reservations />} />
 </Routes>
  
  <Footer/>
    </BrowserRouter>      
  
)


}

export default App
