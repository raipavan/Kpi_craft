'use client'

import { useEffect, useRef, useState } from 'react'

interface MRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'header' | 'article' | 'li'
}

/** Scroll-in reveal used across every page. */
export function MReveal({ children, className = '', delay = 0, as = 'div' }: MRevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const Tag = as as React.ElementType
  return (
    <Tag
      ref={ref}
      className={`mk-reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ '--mk-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}
