import { useMemo, useRef, useState } from 'react'
import type { Department } from '../../types/home'

const CARDS_PER_PAGE = 4
const CARD_WIDTH = 208
const CARD_GAP = 16
const CARD_HEIGHT = 220
const WINDOW_WIDTH = CARDS_PER_PAGE * CARD_WIDTH + (CARDS_PER_PAGE - 1) * CARD_GAP // 880

function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = []
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result
}

// Icon per department slug — distinct shapes matching the reference design.
// Unmapped departments fall back to the generic stethoscope icon.
function DepartmentIcon({ slug }: { slug: string }) {
  const common = { className: 'h-12 w-12 text-sky-500', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', strokeWidth: 1.5 }

  switch (slug) {
    case 'anesthesia':
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12a3 3 0 106 0 3 3 0 00-6 0zM7 8c0-2 1-4 5-4s5 2 5 4M4 17h2M18 17h2M2 20l3-3M22 20l-3-3" />
        </svg>
      )
    case 'weight-loss-bariatric-surgery':
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3c0 2-2 3-2 6s2 3 2 6-2 3-2 6M15 3c0 2 2 3 2 6s-2 3-2 6 2 3 2 6" />
        </svg>
      )
    case 'cardiology-department':
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h3l2-4 2 6 2-4 2 2h3" />
        </svg>
      )
    case 'critical-care-department':
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M7 10V6a2 2 0 012-2h6a2 2 0 012 2v4" />
        </svg>
      )
    case 'healthy-heart':
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v5M4 5h4" />
        </svg>
      )
    case 'dermatology-clinic-dubai':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 10h.01M15 10h.01M9 15c1 1 5 1 6 0" />
        </svg>
      )
    case 'dental':
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-2.5 0-4 1.5-5 1.5S5 3 4 3C2.5 3 2 5 2 7c0 4 2 6 2.5 9 .3 2 1 3 2 3s1.5-2 1.5-4.5S9 12 9 12s1 2.5 1 4.5S10.5 20 11 20c1 0 1.7-1 2-3 .5-3 2.5-5 2.5-9 0-2-.5-4-2-4-1 0-2 1.5-3 1.5S14.5 3 12 3z" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.5-3-8-6.5-8-10.5A5.5 5.5 0 0112 5.5 5.5 5.5 0 0120 10.5c0 4-3.5 7.5-8 10.5z" />
        </svg>
      )
  }
}

function DepartmentsCarousel() {
  const departments: Department[] = [
    { id: 1, name: 'Anesthesia', slug: 'anesthesia' },
    { id: 2, name: 'Bariatric Surgery and Weight loss Surgery', slug: 'weight-loss-bariatric-surgery' },
    { id: 3, name: 'Cardiology', slug: 'cardiology-department' },
    { id: 4, name: 'Critical Care and I.C.U', slug: 'critical-care-department' },
    { id: 5, name: 'Dietetics and Nutrition', slug: 'healthy-heart' },
    { id: 6, name: 'Dermatology', slug: 'dermatology-clinic-dubai' },
    { id: 7, name: 'Dental', slug: 'dental' },
    { id: 8, name: 'ENT', slug: 'ent-department' },
    { id: 9, name: 'Endocrinology', slug: 'department-endocrinology' },
    { id: 10, name: 'Emergency Medicine', slug: 'emergency-medicine' },
    { id: 11, name: 'Family Medicine', slug: 'family-medicine' },
    { id: 12, name: 'Gastrointestinal Surgery', slug: 'gastrointestinal-surgery' },
    { id: 13, name: 'General & Laparoscopic Surgery', slug: 'general-laparoscopic-surgery' },
    { id: 14, name: 'Gastroenterology', slug: 'gastroenterology' },
    { id: 15, name: 'Hematology', slug: 'hematology' },
    { id: 16, name: 'Internal Medicine', slug: 'internal-medicine' },
    { id: 17, name: 'Medical Oncology', slug: 'medical-oncology' },
    { id: 18, name: 'Nephrology', slug: 'nephrology' },
    { id: 19, name: 'Neurology', slug: 'neurology' },
    { id: 20, name: 'Neuro Surgery', slug: 'neuro-surgery' },
    { id: 21, name: 'Obstetrics and Gynecology', slug: 'obstetrics-gynecology' },
    { id: 22, name: 'Orthopedics and Sports Medicine', slug: 'orthopedics-sports-medicine' },
    { id: 23, name: 'Ophthalmology', slug: 'ophthalmology' },
    { id: 24, name: 'Pediatric Surgery', slug: 'pediatric-surgery' },
    { id: 25, name: 'Pulmonology', slug: 'pulmonology' },
    { id: 26, name: 'Psychiatry', slug: 'psychiatry' },
    { id: 27, name: 'Plastic Surgery', slug: 'plastic-surgery' },
    { id: 28, name: 'Physiotherapy', slug: 'physiotherapy' },
    { id: 29, name: 'Pathology', slug: 'pathology' },
    { id: 30, name: 'Pediatrics and Neonatology', slug: 'pediatrics-neonatology' },
    { id: 31, name: 'Radiology', slug: 'radiology' },
    { id: 32, name: 'Urology', slug: 'urology' },
    { id: 33, name: 'Vascular Surgery', slug: 'vascular-surgery-icon' },
  ]

  const pages = useMemo(() => {
    const totalPages = Math.ceil(departments.length / CARDS_PER_PAGE)
    const paddedLength = totalPages * CARDS_PER_PAGE
    const padded = Array.from(
      { length: paddedLength },
      (_, i) => departments[i % departments.length]
    )
    return chunk(padded, CARDS_PER_PAGE)
  }, [])

  const extendedPages = useMemo(() => [pages[pages.length - 1], ...pages, pages[0]], [pages])

  const [currentIndex, setCurrentIndex] = useState(1)
  const [withTransition, setWithTransition] = useState(true)
  const isAnimating = useRef(false)

  const goToNext = () => {
    if (isAnimating.current) return
    isAnimating.current = true
    setWithTransition(true)
    setCurrentIndex((prev) => prev + 1)
  }

  const goToPrev = () => {
    if (isAnimating.current) return
    isAnimating.current = true
    setWithTransition(true)
    setCurrentIndex((prev) => prev - 1)
  }

  const handleTransitionEnd = () => {
    isAnimating.current = false
    if (currentIndex === extendedPages.length - 1) {
      setWithTransition(false)
      setCurrentIndex(1)
    } else if (currentIndex === 0) {
      setWithTransition(false)
      setCurrentIndex(pages.length)
    }
  }

  return (
    <section className="px-16 my-28 lg:px-18">
      <div className="mx-auto max-w-8xl">
        <div
          className="relative overflow-hidden rounded-lg bg-sky-500 bg-cover bg-center"
          style={{ backgroundImage: `url(/bg-pic-transparent.png)` }}
        >
          <div className="absolute inset-0 bg-sky-500/70" />

          <div className="relative flex flex-col gap-8 p-8 lg:flex-row lg:items-start lg:justify-between lg:p-10">
            <div className="flex-shrink-0 lg:w-64">
              <h2 className="text-2xl font-bold leading-tight text-white lg:text-2xl">
                Our Departments &amp; Specialities
              </h2>
              <p className="mt-2 text-6xl font-bold text-sky-200 lg:text-7xl">
                {departments.length}
              </p>
            </div>

            <div className="flex flex-1 items-start justify-between gap-6">
              <p className="max-w-2xl text-sm leading-relaxed text-white/90 lg:text-base">
                Discover trusted healthcare services at International Modern Hospital, Dubai.
                With multispecialty departments such as Cardiology, Orthopedics, Oncology, and
                24/7 Pediatrics and Emergency Services, our team is dedicated to supporting your
                health and well-being.
              </p>

              <div className="flex flex-shrink-0 gap-3">
                <button
                  onClick={goToPrev}
                  aria-label="Previous departments"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-600 hover:bg-sky-50"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={goToNext}
                  aria-label="Next departments"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-600 hover:bg-sky-50"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="h-24 lg:h-28" />
        </div>

        {/* Fixed pixel-width window — guarantees exactly 4 cards, no exceptions */}
        <div className="relative z-10 -mt-40 flex justify-center px-4 lg:-mt-36 lg:px-6">
          <div style={{ width: WINDOW_WIDTH, maxWidth: '100%', overflow: 'hidden' }}>
            <div
              style={{
                display: 'flex',
                transition: withTransition ? 'transform 500ms ease-in-out' : 'none',
                transform: `translateX(-${currentIndex * WINDOW_WIDTH}px)`,
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {extendedPages.map((page, pageIndex) => (
                <div
                  key={pageIndex}
                  style={{ display: 'flex', flexShrink: 0, width: WINDOW_WIDTH, gap: CARD_GAP }}
                >
                  {page.map((dept, cardIndex) => (
                    <a
                      key={`${pageIndex}-${dept.id}-${cardIndex}`}
                      href={`/departments/${dept.slug}`}
                      className="group flex flex-shrink-0 flex-col justify-between rounded-lg bg-white p-6 shadow-lg"
                      style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                    >
                      <DepartmentIcon slug={dept.slug} />

                      <p className="mt-4 line-clamp-2 text-base font-semibold text-gray-900">
                        {dept.name}
                      </p>

                      <span className="mt-4 flex h-8 w-8 items-center justify-center text-gray-400 transition-transform group-hover:translate-x-1">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 text-right">
          <a href="/departments" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-sky-600">
            View all Department
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default DepartmentsCarousel