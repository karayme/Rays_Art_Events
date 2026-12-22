
import './App.css'
import Header from "./componets/Header.jsx"
import Footer from "./componets/Footer.jsx"
import Hero from "./componets/Hero.jsx"
import {BrowserRouter, Routes, Route} from "react-router"

function App() {
  

  return (
    <BrowserRouter>
    <Header/>
    <Routes>
     <Route path="/" element = {<Hero />}/>
    </Routes>

    <Footer/>
  
    </BrowserRouter>
  )
}

export default App
