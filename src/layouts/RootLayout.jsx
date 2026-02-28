import React from 'react';
import Homepage from '../pages/Home/Homepage/Homepage';
import { Outlet, useLocation } from 'react-router';
import Navbar from '../Component/Navbar/Navbar';
import "./rootlayout.css";


const RootLayout = () => {

    const location = useLocation();

    return (
        <div className='h-screen'>

            {location.pathname === "/" && (
                <video
                    className="bg-video"
                    src="/background.mov"
                    autoPlay
                    loop
                    muted
                />
            )}


            <div className="content">
                <Navbar />
                <Outlet />
            </div>
        </div>
    );
};

export default RootLayout;