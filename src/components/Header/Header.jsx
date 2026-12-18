import React from "react";
import { Link, NavLink } from "react-router";


export default function Header() {
    return (
        <>
            <header className="bg-gray-800 text-white p-4">
                <NavLink to="/" className="text-white text-sm font-bold">Home</NavLink>
                <NavLink to="/currency-convertor" className="text-white text-sm font-bold ml-4">Currency Convertor</NavLink>
                <NavLink to="/password-generator" className="text-white text-sm font-bold ml-4">Password Generator</NavLink>
                <NavLink to="/card-component" className="text-white text-sm font-bold ml-4">Card Component</NavLink>
                <NavLink to="/todo" className="text-white text-sm font-bold ml-4">Todo</NavLink>
            </header>
        </>
    )
}