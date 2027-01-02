import './App.css'

import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Hero from "./components/Hero.jsx"
import Login from "./components/Login.jsx"
import Signup from "./components/Signup.jsx"
import LoginPage from "./Pages/LoginPage.jsx"

import About from "./Pages/About.jsx"
import Products from "./Pages/Products.jsx"
import Events from "./Pages/Events.jsx"
import Tickets from "./Pages/Tickets.jsx"
import Feedback from "./Pages/Feedback.jsx"

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router"

function AppContent() {

  const location = useLocation()

  const isLoginPage = ["/", "/Login", "/Signup"].includes(location.pathname)

  return (
    <>
      {!isLoginPage && <Header />}

      <Routes>

        {/* Login and Signup pages */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />

        {/* Main website pages */}
        <Route path="/Home" element={<Hero />} />
        <Route path="/About" element={<About />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Events" element={<Events />} />
        <Route path="/Tickets" element={<Tickets />} />
        <Route path="/Feedback" element={<Feedback />} />

      </Routes>

      {!isLoginPage && <Footer />}
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App