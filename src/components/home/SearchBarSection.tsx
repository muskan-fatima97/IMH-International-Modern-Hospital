import React from 'react'

const SearchBarSection = () => {

    const stats = [
        { value: '117+', label: 'Beds' },
        { value: '30+', label: 'Specialities' },
        { value: '100+', label: 'Doctors' },
        { value: '25+', label: 'Diverse Nationalities' },
    ]

    return (
        <>
            <div className="mx-auto  px-8 my-5 lg:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {/* Box 1 — dark, Search Disease and Conditions */}
                    <div className="rounded-md bg-gray-800 p-5">
                        <div className="mb-3 flex items-center gap-2 text-white">
                            <img src="/svg/user-health-search.svg" alt="" className="h-5 w-5" />
                            <h3 className="text-sm font-bold">Search Disease And Conditions</h3>
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Start typing, we will suggest you.."
                                className="w-full rounded-md border-0 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                            />
                            <button className="flex-shrink-0 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-gray-800 hover:bg-gray-100">
                                GO »
                            </button>
                        </div>
                    </div>

                    {/* Box 2 — green, Check Your Insurance */}
                    <div className="rounded-md bg-lime-600 p-5">
                        <div className="mb-3 flex items-center gap-2 text-white">
                            <img src="/svg/insurance.svg" alt="" className="h-5 w-5" />
                            <h3 className="text-sm font-bold">Check Your Insurance</h3>
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Start typing, we will suggest you.."
                                className="w-full rounded-md border-0 bg-white px-3 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-700"
                            />
                            <button className="flex-shrink-0 rounded-md bg-gray-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-gray-700">
                                GO »
                            </button>
                        </div>
                    </div>

                    {/* Box 3 — blue, Book An Appointment */}
                    <div className="rounded-md bg-sky-500 p-5">
                        <div className="mb-3 flex items-center gap-2 text-white">
                            <img src="/svg/date-time.svg" alt="" className="h-5 w-5" />
                            <h3 className="text-sm font-bold">Book An Appointment</h3>
                        </div>
                        <div className="flex gap-2">
                            <select className="w-full rounded-md border-0 bg-white px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-700">
                                <option>Select a Department</option>
                            </select>
                            <select className="w-full rounded-md border-0 bg-white px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-700">
                                <option>Select a Doctor</option>
                            </select>
                            <button className="flex-shrink-0 rounded-md bg-gray-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-gray-700">
                                GO »
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <section className="px-6 my-8 lg:px-16">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
                    {/* Left: heading + description */}
                    <div>
                        <div>
                            <h2 className="text-4xl font-bold leading-tight text-gray-900 lg:text-3xl">
                                Trusted Care. Advanced Medicine.
                            </h2>
                            <h2 className="text-4xl font-bold leading-tight text-gray-900 lg:text-3xl">
                                Community At Heart.
                            </h2>
                        </div>

                        <p className="mt-6 text-sm leading-relaxed text-gray-600">
                            International Modern Hospital (IMH) is a reputable private hospital in North Dubai,
                            established in 2005 and proudly inaugurated by His Highness Sheikh Mohammed Bin
                            Rashid Al Maktoum. A family-owned, community-focused tertiary multi-specialty
                            hospital, IMH delivers 24/7 emergency and specialist care, advanced diagnostics, and
                            comprehensive treatment across key medical disciplines. Fully renovated in 2023, IMH
                            combines modern facilities, internationally experienced doctors, and ACHS
                            International accreditation to provide trusted, high-quality healthcare—around the
                            clock.
                        </p>
                    </div>

                    {/* Right: stat cards */}
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="flex flex-col items-center justify-center gap-2 border-2 rounded-tl-lg rounded-br-lg border-black py-6 px-10 text-center"
                            >
                                <img src="/svg/icon-star-sheild.svg" alt="" className="h-5 w-5" />
                                <p className="text-3xl font-bold text-sky-600">{stat.value}</p>
                                <p className="text-sm text-gray-500">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}



export default SearchBarSection
