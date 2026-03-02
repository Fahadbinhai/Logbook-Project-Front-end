import React from 'react';

const MonthViewCards = () => {
    return (
        <section className="p-4 md:p-8">

            {/* Top Create Block */}
            <div className="fixed bottom-6 right-6 lg:bottom-20 lg:right-20">
                <button className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transition duration-300 text-3xl">
                    +
                </button>
            </div>

            {/* card section */}

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-left">
                    All Logbooks
                </h2>

                <input
                    type="text"
                    placeholder="Search month..."
                    className="border rounded-lg px-4 py-2 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

                {/* March Card */}
                <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg rounded-xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
                    <h3 className="text-xl font-semibold mb-2">March</h3>
                    <p className="text-sm opacity-90">
                        Created on: 01 March 2026
                    </p>
                </div>

                {/* April Card */}
                <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg rounded-xl p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
                    <h3 className="text-xl font-semibold mb-2">April</h3>
                    <p className="text-sm opacity-90">
                        Created on: 01 April 2026
                    </p>
                </div>

            </div>

        </section>
    );
};

export default MonthViewCards;