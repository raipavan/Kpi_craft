'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    client: 'Wave AI Corporation',
    role: 'VP of Growth & Revenue',
    quote:
      'KPI Kraft rebuilt our entire digital presence around their 4D formula. Within 90 days we captured #1 Google AI Overview citations and scaled qualified demo bookings by 308%.',
    rating: 5,
  },
  {
    client: 'Kangaroo Care Hospitals',
    role: 'Chief Marketing Officer',
    quote:
      'Their combination of high-craft creative design and algorithmic paid search cut our patient acquisition cost by 42% while doubling monthly appointments across 4 cities.',
    rating: 5,
  },
  {
    client: 'FinFlow Treasury',
    role: 'Co-Founder & CEO',
    quote:
      'Most agencies deliver generic templates. KPI Kraft engineered a programmatic SEO engine and interactive bento architecture that now drives 420,000+ high-intent visits every month.',
    rating: 5,
  },
  {
    client: 'Lancer Marketplace',
    role: 'Head of Performance',
    quote:
      'From server-side GA4/CAPI attribution to sub-second landing pages, their senior growth pod operates like an elite in-house engineering and media buying team.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  const prev = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  // Auto-advance testimonials every 4500ms
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  const active = TESTIMONIALS[index]

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] text-[#334155] border-b border-slate-200 overflow-hidden"
    >
      <div className="w-[95%] max-w-5xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#334155]">
              // CLIENT STORIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#334155]">
              Testimonials
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#334155] hover:bg-[#F3F4F6] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#334155] hover:bg-[#F3F4F6] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Testimonial Card */}
        <div className="relative rounded-3xl bg-[#F3F4F6] border border-slate-200 p-8 sm:p-14 space-y-8 shadow-sm">
          <div className="flex items-center gap-1 text-[#FFB800]">
            {[...Array(active.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <p className="font-display text-xl sm:text-3xl font-medium text-[#334155] leading-relaxed">
            &ldquo;{active.quote}&rdquo;
          </p>

          <div className="flex items-center justify-between pt-6 border-t border-slate-300">
            <div>
              <div className="font-display font-bold text-base text-[#334155]">
                {active.client}
              </div>
              <div className="text-xs font-mono text-slate-500 mt-0.5">
                {active.role}
              </div>
            </div>

            <span className="text-xs font-mono text-slate-400">
              0{index + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
