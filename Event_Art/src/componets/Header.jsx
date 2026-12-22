

import { NavLink } from "react-router";

export default function Header(){
    return(
        <div>
            <h1>Rays Art Exhibition</h1>
            <ul>
                <NavLink to ="/">Home</NavLink>
                <NavLink to="About">About </NavLink>
                <NavLink to="Products">Products</NavLink>
                <NavLink to="Tickets">Tickets</NavLink>
                <NavLink to="Feedback">Feedback</NavLink>
            </ul>
        </div>
    )
}