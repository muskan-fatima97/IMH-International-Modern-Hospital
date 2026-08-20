import { useEffect, useRef, useState } from 'react'

const StickyContactBar = () => {
  const [isVisible, setIsVisible] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkVisibility = () => {
      // Find the first hero section on the current page
      const hero = document.querySelector('[data-hero-section]')

      if (!hero) {
        return
      }

      const heroRect = hero.getBoundingClientRect()

      // Get the actual height of the contact bar
      const barHeight = barRef.current?.offsetHeight ?? 70

      // The bar should appear when there is enough space
      // between the bottom of the hero and the bottom of viewport.
      const availableSpace = window.innerHeight - heroRect.bottom

      setIsVisible(availableSpace >= barHeight)
    }

    checkVisibility()

    window.addEventListener('scroll', checkVisibility)
    window.addEventListener('resize', checkVisibility)

    return () => {
      window.removeEventListener('scroll', checkVisibility)
      window.removeEventListener('resize', checkVisibility)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <>
      {/* Bottom contact bar */}
      <div
        ref={barRef}
        className={`fixed bottom-0 left-0 z-50 flex w-full flex-col items-center justify-between gap-3 bg-sky-50 px-6 py-4 transition-transform duration-300 sm:flex-row lg:px-16 ${
          isVisible
            ? 'translate-y-0'
            : 'translate-y-full'
        }`}
      >
        <p className="text-sm text-gray-700">
          Book Appointments, Inquire, or Manage Your Care Easily – Get in Touch via
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://wa.me/97144063000"
            className="flex items-center gap-2 text-sm font-semibold text-green-600"
          >
            <img
              src="/svg/whatsapp.svg"
              alt="WhatsApp"
              className="h-5 w-5"
            />
            04 406 3000
          </a>

          <a
            href="tel:+97144063000"
            className="flex items-center gap-2 text-sm font-semibold text-sky-600"
          >
            <img
              src="/svg/call.svg"
              alt="Call"
              className="h-5 w-5"
            />
            04 406 3000
          </a>

          <a
            href="/brochure.pdf"
            className="flex items-center gap-2 rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600"
          >
            Get the Brochure

            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll-to-top button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg transition-all duration-300 hover:bg-sky-600 ${
          isVisible
            ? 'bottom-24 opacity-100'
            : 'bottom-6 pointer-events-none opacity-0'
        }`}
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>
    </>
  )
}

export default StickyContactBar