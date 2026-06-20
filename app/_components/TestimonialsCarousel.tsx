"use client"

import { useEffect, useState, useCallback } from "react"
import { testimonials } from "../../content/testimonials"

const INTERVAL_MS = 8000

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused, next])

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Fletxa esquerra */}
      <button
        onClick={() => { prev(); setPaused(true) }}
        aria-label="Testimoni anterior"
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-beix border border-sage/30 text-brun-clar hover:bg-sage hover:text-white transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Fletxa dreta */}
      <button
        onClick={() => { next(); setPaused(true) }}
        aria-label="Testimoni següent"
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-beix border border-sage/30 text-brun-clar hover:bg-sage hover:text-white transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slides */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {testimonials.map((t) => (
            <div key={t.author} className="w-full flex-shrink-0 px-14 md:px-24">
              <div className="bg-beix-fosc rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-center">
                <p className="text-brun-clar leading-relaxed mb-8 text-base md:text-lg">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="font-serif text-brun text-lg font-medium">{t.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); setPaused(true) }}
            aria-label={`Testimoni ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-sage w-6" : "bg-sage/30 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
