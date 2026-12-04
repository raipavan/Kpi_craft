'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const PRIMARY = [
  { label: 'Services', href: '/services', num: '01' },
  { label: 'Work', href: '/case-studies', num: '02' },
  { label: 'About us', href: '/#about', num: '03' },
]

const SECONDARY = [
  { label: 'Journal', href: '/blog' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/kpikraft' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kpikraft' },
  { label: 'X / Twitter', href: 'https://x.com/kpikraft' },
]

export function MHeader() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="mk-nav-shell">
      <nav
        aria-label="Main navigation"
        className={`mk-nav ${open ? 'is-open' : ''}`}
      >
        <div className="mk-nav-bar">
          <Link href="/" className="mk-logo" aria-label="KPI Kraft home">
            <span className="mk-logo-mark">
              <Image src="/images/logo.png" alt="" width={22} height={22} priority />
            </span>
            <span className="mk-logo-word">kpi kraft</span>
          </Link>

          <button
            type="button"
            className="mk-menu-btn"
            aria-expanded={open}
            aria-controls="mk-menu-panel"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <span className="mk-dots" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>

        <div id="mk-menu-panel" className="mk-nav-panel" aria-hidden={!open}>
          <div className="mk-nav-primary">
            {PRIMARY.map((item) => (
              <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1}>
                <span>{item.num}</span>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mk-nav-lower">
            <div>
              <div className="mk-nav-secondary">
                {SECONDARY.map((item) => (
                  <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mk-nav-socials">
              {SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={open ? 0 : -1}
                >
                  {item.label}
                  <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mk-nav-meta">
            <a href="mailto:growth@kpicraft.agency">growth@kpicraft.agency</a>
            <a href="tel:+918049203810">+91 (80) 4920-3810</a>
            <span>Bengaluru · San Francisco</span>
          </div>
        </div>
      </nav>
    </div>
  )
}
