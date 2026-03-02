import React from 'react';
import { Link } from 'react-router';

const UserDashboard = () => {
    return (
        <section className='w-full'>
            <div className='w-[95%] lg:max-w-[85%] mx-auto my-5 lg:my-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3'>
                <div className="card bg-[var(--card-color-1)] hover:bg-[var(--card-color-1-hover)] text-primary-content w-full">
                    <div className="card-body">
                        <h2 className="card-title">Start a New Logbook</h2>
                        <p>Create a new logbook to record mess expenses, meals, and member contributions.</p>
                        <div className="card-actions justify-end">
                            <Link to="/createlogbook" className="btn">+ New Logbook</Link>
                        </div>
                    </div>
                </div>
                {/* comment */}
                <div className="card bg-[var(--card-color-1)] hover:bg-[var(--card-color-1-hover)]  text-primary-content w-full">
                    <div className="card-body">
                        <h2 className="card-title">Existing Records</h2>
                        <p>View and manage all your mess account records.</p>
                        <div className="card-actions justify-end">
                            <Link to="/logbooks" className="btn">Buy Now</Link>
                        </div>
                    </div>
                </div>
                {/* comment */}
                <div className="card bg-[var(--card-color-1)] hover:bg-[var(--card-color-1-hover)]  text-primary-content w-full">
                    <div className="card-body">
                        <h2 className="card-title">Card title!</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="card-actions justify-end">
                            <button className="btn">Buy Now</button>
                        </div>
                    </div>
                </div>
                {/* comment */}
                <div className="card bg-[var(--card-color-1)] hover:bg-[var(--card-color-1-hover)]  text-primary-content w-full">
                    <div className="card-body">
                        <h2 className="card-title">Card title!</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="card-actions justify-end">
                            <button className="btn">Buy Now</button>
                        </div>
                    </div>
                </div>
                {/* comment */}
                <div className="card bg-[var(--card-color-1)] hover:bg-[var(--card-color-1-hover)]  text-primary-content w-full">
                    <div className="card-body">
                        <h2 className="card-title">Card title!</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="card-actions justify-end">
                            <button className="btn">Buy Now</button>
                        </div>
                    </div>
                </div>
                {/* comment */}
            </div>
        </section>
    );
};

export default UserDashboard;