import React from 'react';

const CreateLogBook = () => {
    return (
        <section>
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">

                    <h2 className="text-2xl font-bold text-center mb-6">
                        📒 Create Logbook
                    </h2>

                    <form className="space-y-4">

                        <input
                            type="text"
                            placeholder="Logbook Name"
                            className="w-full border p-2 rounded-lg"
                        />

                        <input
                            type="number"
                            placeholder="Total Members"
                            className="w-full border p-2 rounded-lg"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full border p-2 rounded-lg"
                        />

                        <input
                            type="password"
                            placeholder="Confirm Password"
                            className="w-full border p-2 rounded-lg"
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white p-2 rounded-lg"
                        >
                            Create
                        </button>

                    </form>

                </div>
            </div>
        </section>
    );
};

export default CreateLogBook;