'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Target,
  Share2,
  Briefcase,
  Search,
} from 'lucide-react'

const PRACTICE_AREAS = [
  {
    label: 'Digital Marketing',
    subtitle: 'Full-funnel growth, CRO & B2B acquisition',
    href: '/services/digital-marketing',
    icon: TrendingUp,
  },
  {
    label: 'Brand Performance',
    subtitle: 'Algorithmic PPC, ROAS scaling & media buying',
    href: '/services/brand-performance',
    icon: Target,
  },
  {
    label: 'Social Media Marketing',
    subtitle: 'Viral reels, LinkedIn, YouTube & paid social',
    href: '/services/social-media-marketing',
    icon: Share2,
  },
  {
    label: 'Consulting',
    subtitle: 'Fractional CMO, growth advisory & GTM systems',
    href: '/services/consulting',
    icon: Briefcase,
  },
  {
    label: 'SEO',
    subtitle: 'Technical SEO, AI Overviews (GEO) & local authority',
    href: '/services/seo',
    icon: Search,
  },
]

export function Navbar() {
  const pathname = usePathname() || '/'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMegaMenuOpen(false)
    setMobileOpen(false)
  }, [pathname])

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setMegaMenuOpen(true)
  }

  const scheduleCloseMegaMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false)
    }, 150)
  }

  const isExpertiseActive = pathname.startsWith('/services')
  const navLinks = [
    { label: 'Case Studies', href: '/case-studies', active: pathname.startsWith('/case-studies') },
    { label: 'About Us', href: '/#about', active: false },
    { label: 'Blogs', href: '/blog', active: pathname.startsWith('/blog') },
  ]

  return (
    <>
      {/* Top Hairline Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-[#FEDA15] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header className="sticky top-0 z-50 w-full pt-3.5 pb-2 px-3 sm:px-6 pointer-events-none transition-all duration-300">
        {/* Clean Minimalist Floating Capsule Dock */}
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto relative max-w-6xl mx-auto rounded-full transition-all duration-300 flex items-center justify-between gap-4 px-4 sm:px-6 h-16 ${
            scrolled
              ? 'bg-[#334155]/95 backdrop-blur-xl border border-white/20 shadow-[0_14px_42px_rgba(30,41,59,0.45)]'
              : 'bg-[#334155]/90 backdrop-blur-md border border-white/15 shadow-[0_8px_30px_rgba(30,41,59,0.3)]'
          }`}
        >
          {/* Left: Official Logo & Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0 whitespace-nowrap pl-1"
          >
            <div className="relative w-9 h-9 rounded-xl bg-[#283548] border border-white/15 flex items-center justify-center p-1.5 group-hover:border-[#FEDA15]/60 transition-colors">
              <Image
                src="/images/logo.png"
                alt="KPI Kraft Logo"
                width={22}
                height={22}
                className="object-contain group-hover:scale-110 transition-transform"
                priority
              />
            </div>
            <span className="font-display font-bold text-sm tracking-[0.16em] text-white uppercase flex items-center gap-1.5 group-hover:text-[#FEDA15] transition-colors">
              <span>KPI KRAFT</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FEDA15] opacity-80 group-hover:scale-125 transition-transform" />
            </span>
          </Link>

          {/* Center: Clean 4-Item Desktop Navigation (All whitespace-nowrap, Zero Overflow) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {/* 1. Expertise Dropdown Trigger */}
            <div
              className="relative flex items-center"
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
            >
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className={`relative py-2 inline-flex items-center gap-1.5 text-xs font-display font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer group ${
                  isExpertiseActive || megaMenuOpen
                    ? 'text-[#FEDA15]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span>Expertise</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    megaMenuOpen ? 'rotate-180 text-[#FEDA15]' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#FEDA15] transition-transform duration-200 origin-center ${
                    isExpertiseActive || megaMenuOpen
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              {/* Architectural Glass Mega-Menu */}
              {megaMenuOpen && (
                <div
                  onMouseEnter={openMegaMenu}
                  onMouseLeave={scheduleCloseMegaMenu}
                  className="absolute top-[calc(100%+18px)] left-1/2 -translate-x-1/2 w-[640px] max-w-[92vw] rounded-3xl bg-[#283548]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_70px_rgba(15,23,42,0.55)] p-5 animate-fade-up z-50"
                >
                  {/* Mega-Menu Header */}
                  <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FEDA15]">
                      // 5 Specialized Practice Areas
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setMegaMenuOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-display font-bold text-white/85 hover:text-[#FEDA15] transition-colors"
                    >
                      <span>View All Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* 2-Column Grid of 5 Practice Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {PRACTICE_AREAS.map((area) => {
                      const Icon = area.icon
                      const isCurrent = pathname.startsWith(area.href)
                      return (
                        <Link
                          key={area.href}
                          href={area.href}
                          onClick={() => setMegaMenuOpen(false)}
                          className={`group flex items-start gap-3 p-3 rounded-2xl border transition-all duration-200 ${
                            isCurrent
                              ? 'bg-[#334155] border-[#FEDA15]/70 shadow-lg'
                              : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08] hover:border-[#FEDA15]/45'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                              isCurrent
                                ? 'bg-[#FEDA15] text-[#334155] border-[#FEDA15]'
                                : 'bg-[#334155] text-[#FEDA15] border-white/10 group-hover:bg-[#FEDA15] group-hover:text-[#334155]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold text-xs text-white group-hover:text-[#FEDA15] transition-colors flex items-center gap-1.5 truncate">
                                {isCurrent && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#FEDA15] shrink-0" />
                                )}
                                <span className="truncate">{area.label}</span>
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#FEDA15] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all shrink-0" />
                            </div>
                            <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-1">
                              {area.subtitle}
                            </p>
                          </div>
                        </Link>
                      )
                    })}

                    {/* 6th Grid Slot: Quick Discovery Call Mini-Card */}
                    <Link
                      href="/contact"
                      onClick={() => setMegaMenuOpen(false)}
                      className="group flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FEDA15]/10 hover:bg-[#FEDA15]/20 border border-[#FEDA15]/35 transition-all"
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#FEDA15] block">
                          Not Sure Where to Start?
                        </span>
                        <span className="font-display font-bold text-xs text-white group-hover:text-[#FEDA15] transition-colors">
                          Book a Free 4D Growth Audit
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#FEDA15] group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Remaining Clean Top-Level Links */}
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-2 text-xs font-display font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 group ${
                  item.active ? 'text-[#FEDA15]' : 'text-white/80 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#FEDA15] transition-transform duration-200 origin-center ${
                    item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Right: Crisp Primary CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/contact"
              className="btn-sheen group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs whitespace-nowrap transition-all duration-200 shadow-md shadow-[#FEDA15]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Link
              href="/contact"
              className="px-3.5 py-1.5 rounded-full bg-[#FEDA15] text-[#334155] font-display font-bold text-[11px] whitespace-nowrap"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Navigation Menu"
              className="w-9 h-9 rounded-full border border-white/20 text-white/90 hover:text-[#FEDA15] hover:border-[#FEDA15]/60 flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Clean Mobile Glass Drawer with Expandable Expertise Accordion */}
        {mobileOpen && (
          <div className="pointer-events-auto max-w-md mx-auto mt-2.5 rounded-3xl bg-[#283548]/95 backdrop-blur-2xl border border-white/15 p-4 shadow-2xl space-y-2 md:hidden animate-fade-up">
            <div className="flex flex-col space-y-1">
              <button
                type="button"
                onClick={() => setMobileExpertiseOpen((prev) => !prev)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-display font-bold flex items-center justify-between transition-colors cursor-pointer ${
                  isExpertiseActive
                    ? 'bg-[#334155] text-[#FEDA15]'
                    : 'text-white/90 hover:bg-white/5'
                }`}
              >
                <span>Expertise</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileExpertiseOpen ? 'rotate-180 text-[#FEDA15]' : ''
                  }`}
                />
              </button>

              {mobileExpertiseOpen && (
                <div className="pl-3 pr-1 py-1.5 space-y-1 border-l border-[#FEDA15]/30 ml-3 animate-fade-up">
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-1.5 rounded-lg text-[11px] font-display font-bold text-[#FEDA15] hover:bg-white/5"
                  >
                    All Services Overview →
                  </Link>
                  {PRACTICE_AREAS.map((area) => {
                    const Icon = area.icon
                    const isCurrent = pathname.startsWith(area.href)
                    return (
                      <Link
                        key={area.href}
                        href={area.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-display font-medium transition-colors ${
                          isCurrent
                            ? 'bg-[#FEDA15] text-[#334155] font-bold'
                            : 'text-slate-200 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{area.label}</span>
                      </Link>
                    )
                  })}
                </div>
              )}

              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-display font-bold transition-colors ${
                    item.active
                      ? 'bg-[#334155] text-[#FEDA15]'
                      : 'text-white/85 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-sheen w-full py-3 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
