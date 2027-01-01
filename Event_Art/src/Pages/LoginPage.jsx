import Login from "../components/Login.jsx"
import Signup from "../components/Signup.jsx"

import { NavLink } from "react-router";

const LoginPage = () =>{
    return(
        <section className="h-screen p-5 m-5">
            <div>
             <h1 className="text-center text-2xl"> Rays Art Exhibition </h1>
             <nav>
                <ul>
                    <NavLink to ="/Login" className="m-4">Login</NavLink>
                    <NavLink to ="/Signup" className="m-4">Signup</NavLink>
                </ul>
             </nav>
            </div>
            <div>
               <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors">Login</button>
             <button type="submit" className="bg-fuchsia-700 py-3 px-5 inline-block rounded-full hover:bg-fuchsia-500 transition-colors"> Signup</button> 
            </div>
           

        </section>
    )
}

export default LoginPage