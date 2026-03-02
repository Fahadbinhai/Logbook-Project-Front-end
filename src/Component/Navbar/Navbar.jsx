import React from 'react';
import { Link, NavLink, useLocation } from 'react-router';

const Navbar = () => {

    const location = useLocation();
    const isHome = location.pathname === "/";



    const links = <>

        {/* <NavLink to="/" className={`font-semibold ${isHome ? "text-white" : "text-black"}`}>Home</NavLink> */}
        <NavLink to="/" className={({ isActive }) => `font-semibold ${isActive ? "text-black lg:text-white" : "text-black"}`}>Home</NavLink>



    </>




    return (
        <div className="navbar shadow-sm bg-transparent">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-primary lg:btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black lg:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                {isHome ? <Link to='/' style={{ fontFamily: '"Playwright Österreich", sans-serif', fontStyle: 'italic' }} className="btn btn-ghost text-xl italic ml-12 md:ml-0 text-white">FourPlay</Link> :
                    <Link to='/' style={{ fontFamily: '"Playwright Österreich", sans-serif', fontStyle: 'italic' }} className="btn btn-ghost text-xl italic ml-12 md:ml-0 text-black">FourPlay</Link>
                }
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                {/* <Link className="btn w-28 px-0 md:px-5 md:w-auto text-sm md:text-xl">Login</Link> */}
                <Link className="btn w-18 px-0 md:px-5 md:w-auto text-sm md:text-xl">SignUp</Link>
            </div>
        </div>
    );
};

export default Navbar;