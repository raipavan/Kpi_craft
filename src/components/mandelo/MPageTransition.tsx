'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

const COLORS = ['#feda15', '#263b5e', '#171a21']

type Phase = 'idle' | 'cover' | 'reveal'

/**
 * Colored curved curtain between routes, mirroring the Mandelo page-to-page
 * wipe. Internal link clicks are intercepted, covered, then revealed once the
 * new route has committed.
 */
export function MPageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const [phase, setPhase] = useState<Phase>('idle')
  const [color, setColor] = useState(0)
  const pending = useRef(false)
  const pushTimer = useRef<number | null>(null)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as HTMLElement | null)?.closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//')) return
      if (href.startsWith('#') || href.includes('#')) return
      if (anchor.getAttribute('target') || anchor.hasAttribute('download')) return
      if (anchor.dataset.noTransition === 'true') return

      const url = new URL(href, window.location.href)
      if (url.pathname === window.location.pathname) return
      if (pending.current) return

      event.preventDefault()
      pending.current = true
      setColor((value) => (value + 1) % COLORS.length)
      setPhase('cover')

      pushTimer.current = window.setTimeout(() => {
        router.push(`${url.pathname}${url.search}`)
      }, 620)
    }

    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      if (pushTimer.current) window.clearTimeout(pushTimer.current)
    }
  }, [router])

  useEffect(() => {
    if (!pending.current) return

    if (pushTimer.current) window.clearTimeout(pushTimer.current)
    setPhase('reveal')

    const timer = window.setTimeout(() => {
      setPhase('idle')
      pending.current = false
    }, 820)

    return () => window.clearTimeout(timer)
  }, [pathname])

  // Safety valve: never leave the curtain stuck if navigation is cancelled.
  useEffect(() => {
    if (phase !== 'cover') return
    const timer = window.setTimeout(() => {
      if (pending.current) {
        setPhase('reveal')
        window.setTimeout(() => {
          setPhase('idle')
          pending.current = false
        }, 820)
      }
    }, 3200)
    return () => window.clearTimeout(timer)
  }, [phase])

  return (
    <div
      className={`mk-transition is-${phase}`}
      style={{ '--mk-tc': COLORS[color] } as React.CSSProperties}
      aria-hidden
    >
      <span className="mk-transition-band b1" />
      <span className="mk-transition-band b2" />
      <span className="mk-transition-band b3" />
    </div>
  )
}
