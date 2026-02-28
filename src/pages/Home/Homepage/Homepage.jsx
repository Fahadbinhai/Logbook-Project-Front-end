import React from 'react';

const Homepage = () => {
    return (
            <section className='h-dvh my-60 md:my-76'>
                <div >
                    <h2 className='text-[var(--color-primary)] text-center'>Welcome to FourPlay</h2>
                    <h1 className="text-[var(--color-primary)] text-4xl md:text-7xl text-center">Let's get Started</h1>

                    <span className='flex justify-center my-6 md:my-12'>
                        <button className='btn-primary bg-[var(--color-primary)] px-4 lg:px-7 py-2 lg:py-3 text-center hover:bg-[#D3D3D3] hover:text-black rounded-md'>Login</button>
                    </span>
                </div>
            </section>
    );
};

export default Homepage;