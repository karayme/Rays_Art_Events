

import { NavLink } from "react-router";

export default function Header(){
    return(
        <header>
            <h1>Rays Art Exhibition</h1>
            <nav>
                <ul>
                    <NavLink to ="/">Home</NavLink>
                    <NavLink to="/About">About </NavLink>
                    <NavLink to="/Products">Products</NavLink>
                    <NavLink to="/Events">Events</NavLink>
                    <NavLink to="/Tickets">Tickets</NavLink>
                    <NavLink to="/Feedback">Feedback</NavLink>
                </ul>
            </nav>
        </header>
    )
}