'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { serviceHref, servicesByCategory } from '@/lib/services'
import { fetchGlobalSettings, FALLBACK_GLOBAL_SETTINGS } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

const PRACTICE_AREAS = [
  { num: '01', label: 'Digital Marketing', href: '/services/digital-marketing' },
  { num: '02', label: 'Brand Performance', href: '/services/brand-performance' },
  { num: '03', label: 'Social Media Marketing', href: '/services/social-media-marketing' },
  { num: '04', label: 'Consulting', href: '/services/consulting' },
  { num: '05', label: 'SEO', href: '/services/seo' },
].map((area) => ({ ...area, services: servicesByCategory(area.label) }))

export function Navbar({ logoUrl }: { logoUrl?: string } = {}) {
  const pathname = usePathname() || '/'
  const liveSettings = useStrapiData(fetchGlobalSettings, FALLBACK_GLOBAL_SETTINGS)
  const resolvedLogo = logoUrl || liveSettings.brandLogo || '/images/logo.png'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false)
  const [openPractice, setOpenPractice] = useState<string | null>(null)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const expertiseRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let frame = 0
    const handleScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 16)
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0)
      })
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMegaMenuOpen(false)
    setMobileOpen(false)
  }, [pathname])

  // Escape or outside click closes whichever layer is open.
  useEffect(() => {
    if (!megaMenuOpen && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (megaMenuOpen) {
        setMegaMenuOpen(false)
        expertiseRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
      } else {
        setMobileOpen(false)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (megaMenuOpen && expertiseRef.current && !expertiseRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [megaMenuOpen, mobileOpen])

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setMegaMenuOpen(true)
  }

  const scheduleCloseMegaMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    closeTimeoutRef.current = setTimeout(() => setMegaMenuOpen(false), 150)
  }

  const isExpertiseActive = pathname.startsWith('/services')
  const navLinks = [
    { label: 'Work', href: '/case-studies', active: pathname.startsWith('/case-studies') },
    { label: 'Pricing', href: '/pricing', active: pathname.startsWith('/pricing') },
    { label: 'Journal', href: '/blog', active: pathname.startsWith('/blog') },
  ]

  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[2px]">
        <div
          className="h-full origin-left bg-signal-deep"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header
        className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ease-editorial ${
          scrolled
            ? 'border-line bg-paper/92 backdrop-blur-md'
            : 'border-transparent bg-paper'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="relative mx-auto flex max-w-measure items-center justify-between gap-6 px-5 py-4 sm:px-8"
        >
          <Link href="/" className="focus-ring group flex shrink-0 items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-line bg-paper-2 p-1.5 transition-colors group-hover:border-signal-deep">
              <Image
                src={resolvedLogo}
                alt="KPI Kraft logo"
                width={22}
                height={22}
                className="object-contain"
                priority
              />
            </span>
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-ink-900">
              KPI Kraft
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            <div
              ref={expertiseRef}
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
            >
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                aria-haspopup="true"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className={`focus-ring group relative inline-flex items-center gap-1.5 py-2 font-display text-[0.8125rem] font-bold uppercase tracking-[0.08em] transition-colors ${
                  isExpertiseActive || megaMenuOpen
                    ? 'text-ink-900'
                    : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                <span>Expertise</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-center bg-signal-deep transition-transform duration-200 ${
                    isExpertiseActive || megaMenuOpen
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              {megaMenuOpen && (
                <div
                  onMouseEnter={openMegaMenu}
                  onMouseLeave={scheduleCloseMegaMenu}
                  className="absolute left-1/2 top-full z-50 w-[min(1024px,calc(100vw-2.5rem))] -translate-x-1/2 pt-3"
                >
                  <div className="max-h-[calc(100vh-7rem)] animate-fade-up overflow-y-auto border border-line bg-paper p-6 shadow-[0_28px_60px_-16px_rgba(30,39,51,0.25)]">
                    <div className="mb-4 flex items-baseline justify-between border-b border-line pb-4">
                      <span className="t-label">Capabilities by practice</span>
                      <Link
                        href="/services"
                        onClick={() => setMegaMenuOpen(false)}
                        className="focus-ring inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink-900 hover:text-ink-500"
                      >
                        <span>All services</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {/* Only reachable at lg+, where the desktop nav is visible. */}
                    <div className="grid grid-cols-5 gap-x-5">
                      {PRACTICE_AREAS.map((area) => {
                        const isCurrent = pathname.startsWith(area.href)
                        return (
                          <div key={area.href} className="min-w-0">
                            <Link
                              href={area.href}
                              onClick={() => setMegaMenuOpen(false)}
                              className="focus-ring group flex min-h-[2.75rem] items-baseline gap-2 border-b border-line-strong pb-2.5 transition-colors hover:border-ink-900"
                            >
                              <span className="t-num font-display text-[0.625rem] font-bold text-ink-400 group-hover:text-ink-900">
                                {area.num}
                              </span>
                              <span
                                className={`flex-1 font-display text-xs font-extrabold uppercase tracking-[0.06em] ${
                                  isCurrent ? 'text-ink-900' : 'text-ink-700 group-hover:text-ink-900'
                                }`}
                              >
                                {area.label}
                              </span>
                            </Link>

                            <ul>
                              {area.services.map((service) => {
                                const href = serviceHref(service)
                                const isServiceCurrent = pathname === href
                                return (
                                  <li key={service.slug} className="border-b border-line">
                                    <Link
                                      href={href}
                                      onClick={() => setMegaMenuOpen(false)}
                                      aria-current={isServiceCurrent ? 'page' : undefined}
                                      className={`focus-ring block py-2 text-xs leading-snug transition-colors ${
                                        isServiceCurrent
                                          ? 'font-bold text-ink-900'
                                          : 'text-ink-500 hover:text-ink-900'
                                      }`}
                                    >
                                      {service.title}
                                    </Link>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        )
                      })}
                    </div>

                    <Link
                      href="/contact"
                      onClick={() => setMegaMenuOpen(false)}
                      className="focus-ring mt-5 flex items-center justify-between gap-4 border border-line-strong px-4 py-3 transition-colors hover:border-ink-900"
                    >
                      <span>
                        <span className="t-label block">Not sure where to start</span>
                        <span className="font-display text-sm font-bold text-ink-900">
                          Book a free 4D growth audit
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-900" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`focus-ring group relative py-2 font-display text-[0.8125rem] font-bold uppercase tracking-[0.08em] transition-colors ${
                  item.active ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-center bg-signal-deep transition-transform duration-200 ${
                    item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="hidden shrink-0 lg:flex">
            <Link href="/contact" className="btn btn-ink">
              <span>Start a project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/contact" className="btn btn-signal px-4 text-[0.6875rem]">
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="focus-ring flex h-11 w-11 items-center justify-center border border-line-strong text-ink-900 transition-colors hover:border-ink-900"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile sheet */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            className="max-h-[calc(100dvh-5rem)] animate-fade-up overflow-y-auto border-t border-line bg-paper px-5 pb-6 lg:hidden"
          >
            <button
              type="button"
              onClick={() => setMobileExpertiseOpen((prev) => !prev)}
              aria-expanded={mobileExpertiseOpen}
              aria-controls="mobile-expertise"
              className="focus-ring flex w-full items-center justify-between border-b border-line py-4 font-display text-sm font-bold uppercase tracking-[0.08em] text-ink-900"
            >
              <span>Expertise</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileExpertiseOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileExpertiseOpen && (
              <div id="mobile-expertise" className="border-b border-line pb-2">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className="focus-ring flex items-center gap-2 py-3 font-display text-sm font-bold text-ink-900"
                >
                  <span>All services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {PRACTICE_AREAS.map((area) => {
                  const isCurrent = pathname.startsWith(area.href)
                  const isOpen = openPractice === area.label
                  return (
                    <div key={area.href} className="border-t border-line">
                      <div className="flex items-stretch">
                        <Link
                          href={area.href}
                          onClick={() => setMobileOpen(false)}
                          className={`focus-ring flex flex-1 items-baseline gap-3 py-4 text-sm transition-colors ${
                            isCurrent ? 'font-bold text-ink-900' : 'text-ink-500 hover:text-ink-900'
                          }`}
                        >
                          <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400">
                            {area.num}
                          </span>
                          {area.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setOpenPractice(isOpen ? null : area.label)}
                          aria-expanded={isOpen}
                          aria-controls={`mobile-practice-${area.num}`}
                          aria-label={`${isOpen ? 'Hide' : 'Show'} the ${area.label} capabilities`}
                          className="focus-ring flex w-11 shrink-0 items-center justify-center text-ink-500 transition-colors hover:text-ink-900"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {isOpen && (
                        <ul id={`mobile-practice-${area.num}`} className="pb-2">
                          {area.services.map((service) => (
                            <li key={service.slug} className="border-t border-line/70">
                              <Link
                                href={serviceHref(service)}
                                onClick={() => setMobileOpen(false)}
                                className="focus-ring block py-3 pl-9 pr-2 text-sm text-ink-500 transition-colors hover:text-ink-900"
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`focus-ring block border-b border-line py-4 font-display text-sm font-bold uppercase tracking-[0.08em] ${
                  item.active ? 'text-ink-900' : 'text-ink-500'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn btn-ink mt-5 w-full"
            >
              <span>Start a project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
