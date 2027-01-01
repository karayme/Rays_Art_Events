import React from "react";

import { NavLink } from "react-router";

export default function Header(){
    return(
        <div className="m-5 p-5 border-b-2 flex justify-between">
            <h1 className="text-center text-4xl font-bold">Rays Art Exhibition</h1>
            
            <ul className="flex">
                <NavLink to ="/" className="m-4">Home</NavLink>
                <NavLink to="/About" className="m-4">About </NavLink>
                <NavLink to="/Products" className="m-4">Products</NavLink>
                <NavLink to="/Events" className="m-4">Events</NavLink>
                <NavLink to="/Tickets" className="m-4">Tickets</NavLink>
                <NavLink to="/Feedback" className="m-4">Feedback</NavLink>
            </ul>
            
        </div>
    )
}