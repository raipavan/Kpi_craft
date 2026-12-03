'use client'

import { useEffect, useRef, useState } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  delayMs?: number
  className?: string
  yOffset?: number
  direction?: 'up' | 'left' | 'right' | 'scale'
}

export function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
  yOffset = 28,
  direction = 'up',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hiddenTransform =
    direction === 'left'
      ? `translateX(-${yOffset}px)`
      : direction === 'right'
        ? `translateX(${yOffset}px)`
        : direction === 'scale'
          ? 'scale(0.95)'
          : `translateY(${yOffset}px)`

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transform: inView ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        opacity: inView ? 1 : 0,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-700 will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
