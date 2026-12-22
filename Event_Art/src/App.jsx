
import './App.css'
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Hero from "./components/Hero.jsx"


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
