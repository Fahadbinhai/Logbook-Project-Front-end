import React from 'react';
import { Link } from 'react-router';

const MessList = () => {
    return (
        <section>
            <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-10">
                <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-4 sm:p-6">

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-black-700">
                        📒 My Logbooks
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border-separate border-spacing-y-3">

                            <thead className="hidden sm:table-header-group">
                                <tr className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                                    <th className="p-4 text-left rounded-l-xl">Name</th>
                                    <th className="p-4 text-left">Unique ID</th>
                                    <th className="p-4 text-center">Members</th>
                                    <th className="p-4 text-center">Created</th>
                                    <th className="p-4 text-center rounded-r-xl"></th>
                                </tr>
                            </thead>

                            <tbody>

                                {/* Row 1 */}
                                <tr className="bg-gray-50 sm:bg-white shadow-sm sm:shadow-none rounded-xl sm:rounded-none block sm:table-row mb-4 sm:mb-0 p-4 sm:p-0">

                                    <td className="p-2 sm:p-4 font-semibold text-gray-700 block sm:table-cell">
                                        <span className="sm:hidden font-bold">Name: </span>
                                        Mess January
                                    </td>

                                    <td className="p-2 sm:p-4 text-gray-600 block sm:table-cell">
                                        <span className="sm:hidden font-bold">ID: </span>
                                        AB12CD34
                                    </td>

                                    <td className="p-2 sm:p-4 text-center block sm:table-cell">
                                        <span className="sm:hidden font-bold">Members: </span>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                            4 / 6
                                        </span>
                                    </td>

                                    <td className="p-2 sm:p-4 text-gray-500 text-center block sm:table-cell">
                                        <span className="sm:hidden font-bold">Created: </span>
                                        02 Mar 2026
                                    </td>

                                    <td className="p-2 sm:p-4 text-center block sm:table-cell">
                                        <Link to='/months' className="px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition w-full sm:w-auto">
                                            View
                                        </Link>
                                    </td>

                                </tr>

                                {/* Row 2 */}
                                <tr className="bg-gray-50 sm:bg-white shadow-sm sm:shadow-none rounded-xl sm:rounded-none block sm:table-row mb-4 sm:mb-0 p-4 sm:p-0">

                                    <td className="p-2 sm:p-4 font-semibold text-gray-700 block sm:table-cell">
                                        <span className="sm:hidden font-bold">Name: </span>
                                        Mess February
                                    </td>

                                    <td className="p-2 sm:p-4 text-gray-600 block sm:table-cell">
                                        <span className="sm:hidden font-bold">ID: </span>
                                        XY98ZT21
                                    </td>

                                    <td className="p-2 sm:p-4 text-center block sm:table-cell">
                                        <span className="sm:hidden font-bold">Members: </span>
                                        <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm">
                                            6 / 6
                                        </span>
                                    </td>

                                    <td className="p-2 sm:p-4 text-gray-500 text-center block sm:table-cell">
                                        <span className="sm:hidden font-bold">Created: </span>
                                        10 Feb 2026
                                    </td>

                                    <td className="p-2 sm:p-4 text-center block sm:table-cell">
                                        <button className="px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition w-full sm:w-auto">
                                            View
                                        </button>
                                    </td>

                                </tr>

                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MessList;