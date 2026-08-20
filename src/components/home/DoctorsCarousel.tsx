import { useMemo, useRef, useState } from 'react'
import type { Doctor } from '../../types/home'

function DoctorsCarousel() {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [query, setQuery] = useState('')

    const totalDoctorsCount = 100

    // Kam se kam 8 doctors rakho taake carousel actually overflow ho aur scroll kaam kare
    const doctors: Doctor[] = [
        {
            id: 1,
            name: 'Dr. Rohit Kumar',
            specialty: 'Medical Director and Specialist General Surgeon',
            photo: '/doctors/doctor_1766829684_242.jpg.webp',
            href: '/doctors/rohit-kumar',
        },
        {
            id: 2,
            name: 'Dr. Anwar Kamel Oraby',
            specialty: 'Consultant General Surgeon',
            photo: '/doctors/doctor_1768303844_195.jpg.webp',
            href: '/doctors/anwar-oraby',
        },
        {
            id: 3,
            name: 'Dr. Rahul Chaudhary',
            specialty: 'HOD Cardiology, Consultant Cardiologist, Specialist Interventional Cardiology',
            photo: '/doctors/doctor_1768311778_319.jpg.webp',
            href: '/doctors/rahul-chaudhary',
        },
        {
            id: 4,
            name: 'Dr. Deepak Gopal Dube',
            specialty: 'Specialist Internal Medicine',
            photo: '/doctors/doctor_1768367249_870.jpg.webp',
            href: '/doctors/deepak-dube',
        },
        {
            id: 5,
            name: 'Dr. Renuka Joshi',
            specialty: 'Specialist Pathologist',
            photo: '/doctors/doctor_1768400947_728.jpg.webp',
            href: '/doctors/renuka-joshi',
        },
        {
            id: 6,
            name: 'Dr. Kamran Afsharian',
            specialty: 'Specialist Pediatrician and Neonatologist',
            photo: '/doctors/doctor_1768466809_522.jpg.webp',
            href: '/doctors/kamran-afsharian',
        },
        {
            id: 7,
            name: 'Dr. Madhujith Padinharakara',
            specialty: 'Head of Radiology Department and Specialist Radiologist',
            photo: '/doctors/doctor_1768468588_463.jpg.webp',
            href: '/doctors/madhujith-padinharakara',
        },
        {
            id: 8,
            name: 'Dr. Pranjali Singh',
            specialty: 'Specialist Obstetrician & Gynecologist',
            photo: '/doctors/doctor_1768474941_440.jpg.webp',
            href: '/doctors/pranjali-singh',
        },
        {
            id: 9,
            name: 'Dr. Pranjali Singh',
            specialty: 'Specialist Obstetrician & Gynecologist',
            photo: '/doctors/doctor_1769433586_471.jpeg.webp',
            href: '/doctors/pranjali-singh',
        },
        {
            id: 10,
            name: 'Dr. Pranjali Singh',
            specialty: 'Specialist Obstetrician & Gynecologist',
            photo: '/doctors/doctor_1770721093_942.jpg.webp',
            href: '/doctors/pranjali-singh',
        },
    ]

    const filteredDoctors = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return doctors
        return doctors.filter(
            (doctor) =>
                doctor.name.toLowerCase().includes(q) ||
                doctor.specialty.toLowerCase().includes(q)
        )
    }, [query])

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return
        const cardWidth = 224 // card width (208px) + gap (16px)
        scrollRef.current.scrollBy({
            left: direction === 'left' ? -cardWidth : cardWidth,
            behavior: 'smooth',
        })
    }

    return (
        <section className="px-16 my-28 lg:px-18">
            <div className="mx-auto max-w-8xl">
                {/* Green header box — background image + stronger tint overlay */}
                <div
                    className="relative overflow-hidden rounded-sm bg-lime-700 bg-cover bg-center"
                    style={{ backgroundImage: `url(/bg-pic-transparent.png)` }}
                >
                    <div className="absolute inset-0 bg-lime-700/50" />

                    <div className="relative flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between lg:px-20">
                        {/* Search input */}
                        <div className="relative w-full lg:max-w-xs lg:ml-[30px]">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search by Name / Department"
                                className="w-full rounded-sm bg-white py-2.5 pl-4 pr-10 text-sm text-gray-800 border border-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                            />
                            <svg
                                className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
                            </svg>
                        </div>

                        {/* Arrows */}
                        <div className="flex gap-3 lg:order-2">
                            <button
                                onClick={() => scroll('left')}
                                aria-label="Previous doctor"
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
                            >
                                <img src="/svg/round-prev.svg" alt="Previous" className="h-10 w-10" />
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                aria-label="Next doctor"
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
                            >
                                <img src="/svg/round-next.svg" alt="Next" className="h-10 w-10" />
                            </button>
                        </div>

                        {/* Heading + count */}
                        <div className="text-right lg:order-3">
                            <h2 className="text-2xl font-bold leading-tight text-white lg:text-3xl">
                                Our Doctors &amp; Specialists
                            </h2>
                            <p className="mt-1 text-[96px] font-bold leading-none text-white/40 lg:text-[112px]">
                                {totalDoctorsCount}
                            </p>
                        </div>
                    </div>

                    <div className="h-24 lg:h-28" />
                </div>

                {/* Doctor cards — overlap upward into the green box */}
                {/* Doctor cards — overlap upward into the green box */}
                <div className="relative z-10 -mt-40 flex   lg:-mt-36 lg:px-20">
                    {filteredDoctors.length > 0 ? (
                        <div className="w-[880px] max-w-full overflow-hidden">
                            <div
                                ref={scrollRef}
                                className="flex gap-4 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
                                style={{ scrollbarWidth: 'none' }}
                            >
                                {filteredDoctors.map((doctor) => (
                                    <a
                                        key={doctor.id}
                                        href={doctor.href}
                                        className="group w-52 flex-shrink-0 overflow-hidden rounded-lg bg-white shadow-lg"
                                    >
                                        <div className="h-52 w-full overflow-hidden">
                                            <img
                                                src={doctor.photo}
                                                alt={doctor.name}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="p-4 pb-6">
                                            <p className="text-base font-bold text-gray-900">{doctor.name}</p>
                                            <p className="mt-1 text-sm text-teal-700">{doctor.specialty}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="w-[880px] max-w-full rounded-lg bg-white p-8 text-center text-sm text-gray-500 shadow-lg">
                            No doctors found matching "{query}"
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default DoctorsCarousel