'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { fetchTestimonials, FALLBACK_TESTIMONIALS } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function TestimonialsSection() {
  const testimonials = useStrapiData(fetchTestimonials, FALLBACK_TESTIMONIALS)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  // Auto-advance testimonials every 4500ms
  useEffect(() => {
    if (paused || testimonials.length === 0) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused, testimonials.length])

  const safeIndex = index % testimonials.length
  const active = testimonials[safeIndex] || FALLBACK_TESTIMONIALS[0]

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] text-[#334155] border-b border-slate-200 overflow-hidden"
    >
      <div className="w-[95%] max-w-5xl mx-auto space-y-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#334155]">
                // CLIENT STORIES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-[#334155]">
                Trusted by Growth Leaders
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
        </ScrollReveal>

        {/* Editorial Quote Stage */}
        <div className="relative rounded-3xl bg-[#F3F4F6] border border-slate-200 overflow-hidden shadow-sm">
          {/* Smooth Auto-Advance Linear Progress Bar */}
          {!paused && (
            <div className="h-[3px] w-full bg-slate-200/70">
              <div
                key={safeIndex}
                className="h-full bg-[#FEDA15] animate-progress-fill"
              />
            </div>
          )}

          {/* Oversized Decorative Quotation Watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-4 right-8 font-serif text-[120px] leading-none text-[#FEDA15]/40"
          >
            &ldquo;
          </span>

          <div
            key={safeIndex}
            className="relative p-8 sm:p-14 space-y-8 animate-fade-up"
          >
            <div className="flex items-center gap-1 text-[#FFB800]">
              {[...Array(active.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            <p className="font-display text-xl sm:text-3xl font-medium text-[#334155] leading-relaxed max-w-4xl">
              &ldquo;{active.quote}&rdquo;
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-300/80">
              <div>
                <div className="font-display font-bold text-base text-[#334155]">
                  {active.client}
                </div>
                <div className="text-xs font-mono text-slate-500 mt-0.5">
                  {active.role}
                </div>
              </div>

              <span className="text-xs font-mono font-bold text-[#334155]">
                0{safeIndex + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>
        </div>

        {/* Clickable Client Switcher Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {testimonials.map((t, tIdx) => {
            const isCurrent = tIdx === safeIndex
            return (
              <button
                key={`${t.client}-${tIdx}`}
                type="button"
                onClick={() => setIndex(tIdx)}
                className={`p-3.5 rounded-2xl text-left border transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#334155] text-white border-[#334155] shadow-md'
                    : 'bg-white text-[#374151] border-slate-200 hover:border-slate-300'
                }`}
              >
                <div
                  className={`text-xs font-display font-bold truncate ${
                    isCurrent ? 'text-[#FEDA15]' : 'text-[#334155]'
                  }`}
                >
                  {t.client}
                </div>
                <div
                  className={`text-[10px] font-mono truncate mt-0.5 ${
                    isCurrent ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {t.role}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
