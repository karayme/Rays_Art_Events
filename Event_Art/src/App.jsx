
import './App.css'
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Hero from "./components/Hero.jsx"
import Login from "./components/Login.jsx"
import Signup from './components/Signup.jsx'
import About from "./Pages/About.jsx"
import Products from "./Pages/Products.jsx"
import Events from './Pages/Events.jsx'
import Tickets from './Pages/Tickets.jsx'
import Feedback from './Pages/Feedback.jsx'



import {BrowserRouter, Routes, Route} from "react-router"

function App() {
  

  return (
    <BrowserRouter>
    <Header/>
    <Routes>
     <Route path="/" element = {<Hero />}/>
     <Route path="/Login" element = {<Login />}/>
     <Route path="/Signup" element = {<Signup />}/>
     <Route path="/About" element = {<About />}/>
     <Route path="/Products" element = {<Products />}/>
     <Route path="/Events" element = {<Events />}/>
     <Route path="/Tickets" element = {<Tickets />}/>
     <Route path="/Feedback" element = {<Feedback />}/>
    </Routes>

    <Footer/>
  
    </BrowserRouter>
  )
}

export default App
