'use client'

import { useRef } from 'react'

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
  onMouseEnter?: () => void
  onClick?: () => void
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(254, 218, 21, 0.14)',
  onMouseEnter,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      className={`spotlight-card group relative transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glowColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  )
}
