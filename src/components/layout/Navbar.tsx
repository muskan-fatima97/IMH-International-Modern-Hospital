import { useState } from 'react'
import BookAppointmentModal from './BookAppointmentModal';

const navLinks = [
    { label: 'Find a Doctor', href: '/doctors' },
    { label: 'Departments', href: '/departments' },
    { label: 'Packages', href: '/packages' },
    { label: 'Health Library', href: '/health-library' },
]

const menuItems = [
    { label: 'About IMH', href: '/about-us' },
    {
        label: "Patient's Center",
        submenu: [
            { label: 'Appointments', href: '/appointments' },
            { label: 'Insurance', href: '/insurance' },
        ],
    },
    {
        label: 'Media',
        submenu: [
            { label: 'Blogs', href: '/blogs' },
            { label: 'Events', href: '/events' },
            { label: 'Gallery', href: '/gallery' },
            { label: 'Videos', href: '/videos' },
        ],
    },
    { label: 'Contact', href: '/contact' },
    { label: 'Accreditation', href: '/accreditation' },
]

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

    const toggleSubmenu = (label: string) => {
        setOpenSubmenu(openSubmenu === label ? null : label)
    }

    return (
        <>
        <header className="sticky top-0 z-30 w-full  bg-white">
            <div className="grid grid-cols-2 items-center px-4 py-3 lg:grid-cols-[auto_1fr_auto] lg:px-8">
                {/* Logo — far left */}
                <a href="/" className="flex items-center gap-2 justify-self-start">
                    <img src="/Logo.png" alt="International Modern Hospital" className="h-10 w-auto" />
                </a>

                {/* Nav links — center, hidden below lg */}
                <nav className="hidden items-center justify-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-md font-semibold text-gray-900 hover:text-sky-600"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Right side: accreditation + CTA + hamburger — far right */}
                <div className="flex items-center justify-self-end gap-4">
                    <img
                        src="/top-google-pic-2.png"
                        alt="Accreditation"
                        className="hidden h-10 w-10 lg:block"
                    />

                    <a
                    type="button"
                        // href="/book-appointment"
                            onClick={() => setIsAppointmentOpen(true)}
                        className="cursor-pointer hidden rounded-md bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-600 lg:block"
                    >
                        Book an Appointment
                    </a>

                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="flex h-10 w-10 items-center justify-center cursor-pointer"
                        aria-label="Open menu"
                        aria-expanded={isMenuOpen}
                    >
                        <img src="/svg/nav-icon.svg" alt="Menu" className="h-6 w-6" />
                    </button>
                </div>
            </div>

            {/* Dark backdrop — fades in/out */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Sidebar panel — slides in/out from right */}
            <div
                className={`fixed right-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto bg-white shadow-xl transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                    <img src="/Logo.png" alt="International Modern Hospital" className="h-10 w-auto" />
                    <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-7 w-7 text-gray-800 cursor-pointer"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav className="px-6 py-2">
                    {menuItems.map((item) => (
                        <div key={item.label} className="border-b border-gray-100">
                            {item.submenu ? (
                                <>
                                    <button
                                        onClick={() => toggleSubmenu(item.label)}
                                        className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-gray-900"
                                    >
                                        {item.label}
                                        <svg
                                            className={`h-4 w-4 transition-transform ${openSubmenu === item.label ? 'rotate-180' : ''
                                                }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    {openSubmenu === item.label && (
                                        <div className="flex flex-col gap-3 pb-4 pl-4">
                                            {item.submenu.map((sub) => (
                                                <a
                                                    key={sub.label}
                                                    href={sub.href}
                                                    className="text-sm font-medium text-gray-600"
                                                    onClick={() => setIsMenuOpen(false)}
                                                >
                                                    {sub.label}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <a
                                    href={item.href}
                                    className="block py-4 text-lg font-semibold text-gray-900"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </header>
         <BookAppointmentModal
            isOpen={isAppointmentOpen}
            onClose={() => setIsAppointmentOpen(false)}
        />
        </>
    )
}

export default Navbar