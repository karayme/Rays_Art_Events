import React from "react";

import { NavLink } from "react-router";

export default function Header(){
    return(
        <div className="m-5 p-5 border-b-2 flex sm:justify-between justify-center  mx-auto px-5 py-3 flex-wrap">
            <h1 className="text-center text-4xl font-bold ml-4 sm:me-auto">Rays Art Exhibition</h1>
            
            <ul className="flex uppercase tracking-wider gap-x-4 gap-y-1 text-sm ">
                <NavLink to="/Home"  className="m-4 hover:bg-fuchsia-700 transition-colors p-1 rounded-sm">Home</NavLink>
                <NavLink to="/About" className="m-4 hover:bg-fuchsia-700 transition-colors p-1 rounded-sm">About </NavLink>
                <NavLink to="/Products" className="m-4 hover:bg-fuchsia-700 transition-colors p-1 rounded-sm">Products</NavLink>
                <NavLink to="/Events" className="m-4 hover:bg-fuchsia-700 transition-colors p-1 rounded-sm">Events</NavLink>
                <NavLink to="/Tickets" className="m-4 hover:bg-fuchsia-700 transition-colors p-1 rounded-sm">Tickets</NavLink>
                <NavLink to="/Feedback" className="m-4 hover:bg-fuchsia-700 transition-colors p-1 rounded-sm">Feedback</NavLink>
            </ul>
            
        </div>
    )
}