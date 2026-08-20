// import { useRef } from 'react'
import { useState } from 'react'
import type { Testimonial } from '../../types/home'

const TestimonialsCarousel = () => {
    // const scrollRef = useRef<HTMLDivElement>(null)
    const [currentIndex, setCurrentIndex] = useState(0)


    const testimonials: Testimonial[] = [
        {
            id: 1,
            patientName: 'Fatima Al Zahra',
            thumbnail: '/video/01.jpg',
            videoUrl: 'https://www.youtube.com/watch?v=example1',
        },
        {
            id: 2,
            patientName: 'Ahmed Khan',
            thumbnail: '/video/02.jpg',
            videoUrl: 'https://www.youtube.com/watch?v=example2',
        },
        {
            id: 3,
            patientName: 'Sara Ibrahim',
            thumbnail: '/video/03.jpg',
            videoUrl: 'https://www.youtube.com/watch?v=example3',
        },
        {
            id: 4,
            patientName: 'Rashid Al Maktoum',
            thumbnail: '/video/04.jpg',
            videoUrl: 'https://www.youtube.com/watch?v=example4',
        },
        {
            id: 5,
            patientName: 'Rashid Al Maktoum',
            thumbnail: '/video/05.jpg',
            videoUrl: 'https://www.youtube.com/watch?v=example5',
        },
    ]

    // const scroll = (direction: 'left' | 'right') => {
    //     if (!scrollRef.current) return
    //     const cardWidth = 220 // approx card width + gap
    //     scrollRef.current.scrollBy({
    //         left: direction === 'left' ? -cardWidth : cardWidth,
    //         behavior: 'smooth',
    //     })
    // }
    const scroll = (direction: 'left' | 'right') => {
        if (direction === 'left') {
            setCurrentIndex((prev) => Math.max(prev - 1, 0))
        } else {
            setCurrentIndex((prev) =>
                Math.min(prev + 1, testimonials.length - 4)
            )
        }
    }
    return (
        <section className="px-16 my-28 lg:px-18">
            <div className="mx-auto max-w-8xl">
                {/* Gray box with heading */}
                {/* Gray box with background image */}
                <div
                    className="relative overflow-visible rounded-t-sm bg-cover bg-center"
                    style={{ backgroundImage: `url(/bg-pic-transparent.png)` }}
                >
                    {/* Dark overlay on top of image, for text readability */}
                    <div className="absolute inset-0 rounded-t-sm bg-[#2c2c2c]/70" />

                    <div className="relative px-8 py-16 lg:px-12 lg:py-24">
                        <h2 className="max-w-xs text-3xl pt-6 font-bold leading-tight text-white lg:text-4xl">
                            Patient Testimonials
                        </h2>

                    </div>

                    {/* Video cards div ko bhi "relative" class do taake overlay ke upar aaye */}
                    <div className="absolute -bottom-50 right-0 z-10 w-full overflow-hidden px-8 lg:w-3/4 lg:px-20">
                        <div
                            className="flex gap-4 transition-transform duration-500 ease-in-out"
                            style={{
                                transform: `translateX(-${currentIndex * 25}%)`,
                            }}
                        >
                            {testimonials.map((testimonial) => (
                                <a
                                    key={testimonial.id}
                                    href={testimonial.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    // className="group relative h-96 w-52 flex-shrink-0 overflow-hidden rounded-sm shadow-lg"
                                    className="group relative h-96 w-[calc((100%-48px)/4)] flex-shrink-0 overflow-hidden rounded-sm shadow-lg"
                                >
                                    {/* Image — only this scales on hover */}
                                    <img
                                        src={testimonial.thumbnail}
                                        alt={testimonial.patientName}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />

                                    {/* Light blue overlay — fades out on hover */}
                                    <div className="absolute inset-0 bg-sky-400/40 transition-opacity duration-300 group-hover:opacity-0" />

                                    {/* Play button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="flex h-28 w-28  items-center justify-center ">
                                            <img src="/svg/play-btn.svg" alt="Play" className="" />
                                        </div>
                                    </div>

                                    {/* Doctor info overlay */}
                                    {/* <div className="absolute bottom-8 left-0 flex w-full items-center gap-2 px-3">
                  <img
                    src={testimonial.thumbnail}
                    alt=""
                    className="h-8 w-8 rounded-full border-2 border-white object-cover"
                  />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-white">{testimonial.patientName}</p>
                  </div>
                </div> */}

                                    {/* Video player control bar — your SVG asset */}
                                    <img
                                        src="/svg/video-controls-2.svg"
                                        alt=""
                                        className="absolute bottom-0 left-0 h-6 w-full"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Prev/Next arrows — sit below the overlapping cards */}
                <div className="mt-24 flex gap-3 px-8 lg:mt-20 lg:px-12">
                    <button
                        onClick={() => scroll('left')}
                        aria-label="Previous testimonial"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-white hover:bg-gray-700"
                    >
                        <img src="/svg/round-prev.svg" alt="Left Arrow" className="h-5 w-5" />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        aria-label="Next testimonial"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-white hover:bg-gray-700"
                    >
                        <img src="/svg/round-next.svg" alt="Right Arrow" className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </section>
    )
}

export default TestimonialsCarousel