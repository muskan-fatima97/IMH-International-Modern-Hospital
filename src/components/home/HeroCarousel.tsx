import { useState, useEffect, useCallback } from 'react'
import type { CarouselSlide } from '../../types/carousel'


const AUTO_PLAY_INTERVAL = 4000

const HeroCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0)
    const heroSlides: CarouselSlide[] = [
        {
            id: 0,
            image: '/banner-1.jpg',
            caption: 'Health and care that go beyond treatment, guided by compassion, integrity, and excellence.',
        },
        {
            id: 1,
            image: '/2-v2.jpg',
            caption: 'Advanced medicine delivered by highly skilled doctors who care deeply about every patient.',
        },
        {
            id: 2,
            image: '/banner-3.jpg',
            caption: 'Minimally invasive solutions designed for faster recovery, safer outcomes, and greater comfort.',
        },
        {
            id: 3,
            image: '/5-v2.jpg',
            caption: 'Preventive healthcare that empowers you to live healthier, stronger, and longer.',
        },
        {
            id: 4,
            image: '/banner-6.jpg',
            caption: 'A collaborative care model where patients, families, and doctors work together for better health.',
        },
        {
            id: 5,
            image: '/banner-7.jpg',
            caption: 'Excellence in infrastructure, technology, and people — driven by trust and transparency.',
        },
        {
            id: 6,
            image: '/banner-8.jpg',
            caption: "The natural choice for your health. It's not just a hospital — it's My Hospital.",
        },
    ]

    const goToSlide = (index: number) => {
        setActiveIndex(index)
    }

    const goToPrev = useCallback(() => {
        setActiveIndex((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
    }, [])

    const goToNext = useCallback(() => {
        setActiveIndex((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))
    }, [])

    // Auto-play
    useEffect(() => {
        const timer = setInterval(goToNext, AUTO_PLAY_INTERVAL)
        return () => clearInterval(timer)
    }, [goToNext])

    return (
        <section 
        data-hero-section
        className="relative h-[650px] w-full overflow-hidden lg:h-[650px] ">
            {/* Sliding track — width = number of slides * 100% */}
            <div
                className="flex  h-full transition-transform duration-700 ease-in-out"
                style={{
                    width: `${heroSlides.length * 100}%`,
                    transform: `translateX(-${activeIndex * (100 / heroSlides.length)}%)`,
                }}
            >
                {heroSlides.map((slide) => (
                    <div
                        key={slide.id}
                        className="relative h-full bg-cover bg-center"
                        style={{
                            width: `${100 / heroSlides.length}%`,
                            backgroundImage: `url(${slide.image})`,
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        <div className="absolute bottom-16 left-0 w-full px-6 lg:bottom-20 lg:px-16">
                            <h2 className="max-w-3xl text-2xl font-bold leading-snug text-white lg:text-4xl">
                                {slide.caption}
                            </h2>
                        </div>
                    </div>
                ))}
            </div>

            {/* Prev button */}
            <button
                onClick={goToPrev}
                aria-label="Previous slide"
                className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 lg:left-8"
            >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            {/* Next button */}
            <button
                onClick={goToNext}
                aria-label="Next slide"
                className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 lg:right-8"
            >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-6 right-6 z-10 flex gap-2 lg:right-16">
                {heroSlides.map((slide, index) => (
                    <button
                        key={slide.id}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-1 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-white' : 'w-4 bg-white/50'
                            }`}
                    />
                ))}
            </div>
        </section>
    )
}

export default HeroCarousel