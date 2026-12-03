'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react'
import { fetchTestimonials, FALLBACK_TESTIMONIALS } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { SectionShell } from '@/components/ui/SectionShell'

const ROTATE_MS = 4500
const MAX_RATING = 5

const iconButton =
  'focus-ring flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong text-ink-900 transition-colors duration-300 ease-editorial hover:border-ink-900 disabled:cursor-not-allowed disabled:border-line disabled:text-ink-400'

const controlButton =
  'focus-ring flex h-11 items-center gap-2 border border-line-strong px-3.5 text-ink-900 transition-colors duration-300 ease-editorial hover:border-ink-900 disabled:cursor-not-allowed disabled:border-line disabled:text-ink-400'

const pad = (value: number) => String(value).padStart(2, '0')

export function TestimonialsSection() {
  const testimonials = useStrapiData(fetchTestimonials, FALLBACK_TESTIMONIALS)
  const [index, setIndex] = useState(0)
  const [manuallyPaused, setManuallyPaused] = useState(false)
  const [pointerInside, setPointerInside] = useState(false)
  const [focusInside, setFocusInside] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  const total = testimonials.length

  // A visitor who has asked their system for reduced motion never gets a
  // carousel that moves on its own — the timer is simply never armed.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const rotating =
    total > 1 && !reduceMotion && !manuallyPaused && !pointerInside && !focusInside

  // Auto-advance every 4500ms — only while nothing asks it to hold still.
  useEffect(() => {
    if (!rotating) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total)
    }, ROTATE_MS)
    return () => clearInterval(timer)
  }, [rotating, total])

  const goTo = (target: number) => {
    if (total === 0) return
    setIndex(((target % total) + total) % total)
  }

  const safeIndex = total > 0 ? ((index % total) + total) % total : 0
  const active = testimonials[safeIndex] ?? FALLBACK_TESTIMONIALS[0]
  const shownRating = Math.min(Math.max(Math.round(active.rating), 0), MAX_RATING)

  const averageRating = useMemo(() => {
    if (total === 0) return 0
    return testimonials.reduce((sum, item) => sum + item.rating, 0) / total
  }, [testimonials, total])

  return (
    <SectionShell
      index="08"
      label="Client voices"
      tone="tint"
      title={
        <>
          Trusted by <span className="t-editorial">growth leaders</span>
        </>
      }
      lede="Named clients, the seat they hold and the outcome they signed off on. Let it rotate, or take the wheel from the roster."
      aside={
        <div className="inline-flex border border-line-strong">
          <div className="px-4 py-3">
            <p className="t-label">Average rating</p>
            <p className="t-num mt-1 font-display text-lg font-extrabold text-ink-900">
              {averageRating.toFixed(1)}
              <span className="text-xs font-bold text-ink-500"> / {MAX_RATING.toFixed(1)}</span>
            </p>
          </div>
          <div className="border-l border-line-strong px-4 py-3">
            <p className="t-label">Reviews on file</p>
            <p className="t-num mt-1 font-display text-lg font-extrabold text-ink-900">
              {pad(total)}
            </p>
          </div>
        </div>
      }
    >
      <div
        onMouseEnter={() => setPointerInside(true)}
        onMouseLeave={() => setPointerInside(false)}
        onFocus={() => setFocusInside(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocusInside(false)
          }
        }}
        className="grid gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Roster — the same actions as the dots, with the client name on them. */}
        <div className="lg:col-span-4">
          <p className="t-label mb-4">The roster</p>
          <ul className="border-t border-line">
            {testimonials.map((item, i) => {
              const isCurrent = i === safeIndex
              return (
                <li key={`${item.client}-${i}`} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={isCurrent ? 'true' : undefined}
                    aria-label={`Show testimonial ${i + 1} of ${total}: ${item.client}`}
                    className={`focus-ring flex w-full items-baseline gap-3 border-l-2 py-3.5 pl-4 pr-2 text-left transition-colors duration-300 ease-editorial ${
                      isCurrent
                        ? 'border-signal-deep text-ink-900'
                        : 'border-transparent text-ink-500 hover:border-line-strong hover:text-ink-900'
                    }`}
                  >
                    <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400">
                      {pad(i + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-sm font-bold">
                        {item.client}
                      </span>
                      <span className="mt-0.5 block truncate text-xs leading-relaxed">
                        {item.role}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Quote stage — the live region stays mounted so swaps are announced. */}
        <div className="lg:col-span-8">
          <div
            aria-live="polite"
            aria-atomic="true"
            className="border-l-2 border-signal-deep pl-5 sm:pl-8"
          >
            <div
              key={safeIndex}
              role="group"
              aria-roledescription="Testimonial"
              aria-label={`${safeIndex + 1} of ${total}`}
              className="animate-fade-up"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  role="img"
                  aria-label={`${shownRating} out of ${MAX_RATING} stars`}
                  className="flex items-center gap-1"
                >
                  {Array.from({ length: MAX_RATING }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={`h-4 w-4 ${
                        i < shownRating ? 'fill-ink-900 text-ink-900' : 'fill-none text-line-strong'
                      }`}
                    />
                  ))}
                </span>
                <span className="t-num text-xs font-bold text-ink-500">
                  {shownRating.toFixed(1)} / {MAX_RATING.toFixed(1)}
                </span>
              </div>

              <blockquote className="mt-6">
                <p className="t-editorial text-[1.5rem] leading-[1.22] text-ink-900 sm:text-[1.9rem] lg:text-[2.2rem]">
                  &ldquo;{active.quote}&rdquo;
                </p>

                <footer className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
                  <div>
                    <span className="block font-display text-sm font-extrabold uppercase tracking-[0.08em] text-ink-900">
                      {active.client}
                    </span>
                    <span className="mt-1 block text-xs text-ink-500">{active.role}</span>
                  </div>
                  <span className="t-num text-xs font-bold text-ink-500">
                    {pad(safeIndex + 1)} / {pad(total)}
                  </span>
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Controls: step, play/pause, position markers, state read-out. */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(safeIndex - 1)}
                disabled={total < 2}
                aria-label="Previous testimonial"
                className={iconButton}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(safeIndex + 1)}
                disabled={total < 2}
                aria-label="Next testimonial"
                className={iconButton}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setManuallyPaused((prev) => !prev)}
                disabled={total < 2 || reduceMotion}
                aria-label={
                  rotating
                    ? 'Pause automatic rotation of testimonials'
                    : 'Resume automatic rotation of testimonials'
                }
                className={controlButton}
              >
                {rotating ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em]">
                  {rotating ? 'Pause' : 'Play'}
                </span>
              </button>
            </div>

            <div className="flex items-center" role="group" aria-label="Jump to a testimonial">
              {testimonials.map((item, i) => {
                const isCurrent = i === safeIndex
                return (
                  <button
                    key={`${item.client}-dot-${i}`}
                    type="button"
                    onClick={() => goTo(i)}
                    disabled={total < 2}
                    aria-current={isCurrent ? 'true' : undefined}
                    aria-label={`Testimonial ${i + 1} of ${total}: ${item.client}`}
                    className="focus-ring flex h-8 w-6 items-center justify-center disabled:cursor-not-allowed"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 transition-transform duration-300 ease-editorial ${
                        isCurrent ? 'scale-125 bg-signal-deep' : 'bg-line-strong'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <p className="t-label flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 ${rotating ? 'bg-signal' : 'bg-line-strong'}`}
              />
              {reduceMotion
                ? 'Auto-rotation off · reduced motion'
                : rotating
                  ? 'Auto-rotating'
                  : 'Rotation paused'}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
