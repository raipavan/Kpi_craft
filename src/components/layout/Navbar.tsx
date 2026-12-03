'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Menu, X } from 'lucide-react'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Expertise', href: '/services' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'About Us', href: '/#about' },
    { label: 'Blogs', href: '/blog' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full pt-4 pb-2 px-4 sm:px-6 pointer-events-none transition-all duration-300">
      
      {/* Clean Minimalist Floating Capsule Dock */}
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto max-w-5xl mx-auto rounded-full transition-all duration-300 flex items-center justify-between px-5 sm:px-7 h-14 sm:h-16 ${
          scrolled
            ? 'bg-[#334155]/90 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.7)]'
            : 'bg-[#334155]/80 backdrop-blur-md border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
        }`}
      >
        
        {/* Brand: Clean Logo & Pure Typography */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-8 h-8 rounded-lg bg-[#334155]/30 border border-white/10 flex items-center justify-center p-1 group-hover:border-[#FEDA15]/50 transition-colors">
            <Image
              src="/images/logo.png"
              alt="KPI Kraft Logo"
              width={22}
              height={22}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-display font-bold text-sm tracking-[0.16em] text-white uppercase group-hover:text-[#FEDA15] transition-colors">
            KPI KRAFT
          </span>
        </Link>

        {/* Center: Clean Spaced Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-display font-medium text-white/70 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right: Refined Single CTA Button */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-bold text-xs transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation Menu"
            className="w-8 h-8 rounded-full border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </nav>

      {/* Clean Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="pointer-events-auto max-w-sm mx-auto mt-2 rounded-2xl bg-[#334155]/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl space-y-2 md:hidden">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-xs font-display font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 rounded-full bg-[#FEDA15] text-[#334155] font-display font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

    </header>
  )
}
