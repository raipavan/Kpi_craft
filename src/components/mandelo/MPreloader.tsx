'use client'

import { useEffect, useState } from 'react'

/**
 * First-visit intro: the studio name animates in, a counter fills, then the
 * curtain lifts to reveal the site. Shown once per browser session.
 */
export function MPreloader() {
  const [phase, setPhase] = useState<'loading' | 'leaving' | 'done'>('loading')
  const [count, setCount] = useState(0)

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('kpi-intro') === '1'
    } catch {
      seen = false
    }

    if (seen) {
      setPhase('done')
      ;(window as Window & { __kpiIntroDone?: boolean }).__kpiIntroDone = true
      window.dispatchEvent(new Event('kpi:intro-done'))
      return
    }

    const root = document.documentElement
    root.style.overflow = 'hidden'

    let value = 0
    const timer = window.setInterval(() => {
      value = Math.min(100, value + Math.round(4 + Math.random() * 9))
      setCount(value)
      if (value >= 100) window.clearInterval(timer)
    }, 70)

    const leaving = window.setTimeout(() => setPhase('leaving'), 1950)
    const finished = window.setTimeout(() => {
      setPhase('done')
      root.style.overflow = ''
      ;(window as Window & { __kpiIntroDone?: boolean }).__kpiIntroDone = true
      window.dispatchEvent(new Event('kpi:intro-done'))
      try {
        sessionStorage.setItem('kpi-intro', '1')
      } catch {
        /* ignore */
      }
    }, 2850)

    return () => {
      window.clearInterval(timer)
      window.clearTimeout(leaving)
      window.clearTimeout(finished)
      root.style.overflow = ''
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`mk-pre ${phase === 'leaving' ? 'is-leaving' : ''}`} aria-hidden>
      <div className="mk-pre-inner">
        <span className="mk-pre-hey">Hey, we&apos;re</span>
        <span className="mk-pre-name">
          kpi kraft<span className="mk-pre-dot">.</span>
        </span>
      </div>

      <div className="mk-pre-foot">
        <span className="mk-pre-tag">Digital growth studio · Bengaluru</span>
        <span className="mk-pre-count">{String(count).padStart(3, '0')}</span>
      </div>

      <div className="mk-pre-bar" aria-hidden>
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  )
}
