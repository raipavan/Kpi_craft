'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowLeftRight, X, Sparkles } from 'lucide-react'

export function FloatingBookingBar() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 360) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Hide inside CMS admin or Sanity Studio
  if (
    dismissed ||
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/studio')
  ) {
    return null
  }

  return (
    <div
      className={`fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-[96%] sm:w-[94%] max-w-3xl transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      <div className="rounded-full bg-[#334155]/95 backdrop-blur-md border border-[#FEDA15]/80 px-3 sm:px-6 py-2 sm:py-2.5 shadow-[0_20px_50px_rgba(23,26,33,0.65)] flex items-center justify-between gap-2 sm:gap-3 text-white">
        
        {/* Left: Official Logo + Live Pod Availability */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#334155] border border-[#FEDA15]/40 flex items-center justify-center shrink-0 p-1">
            <Image
              src="/images/logo.png"
              alt="KPI Kraft"
              width={18}
              height={18}
              className="object-contain"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FEDA15] animate-ping shrink-0"></span>
              <span className="text-[11px] sm:text-xs font-display font-extrabold text-white truncate">
                2 Senior Pod Spots Open
              </span>
            </div>
            <p className="hidden sm:block text-[11px] text-slate-300 truncate">
              Free 48h Google AI Overview &amp; Bento CRO Teardown included
            </p>
          </div>
        </div>

        {/* Center Quick Jump Links */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/#before-after"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#334155]/60 hover:bg-[#334155] text-slate-200 hover:text-[#FEDA15] text-[11px] font-display font-bold transition-colors border border-slate-700"
          >
            <ArrowLeftRight className="w-3 h-3 text-[#FEDA15]" />
            <span>Before / After</span>
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 text-[11px] font-display font-bold transition-colors"
          >
            <Sparkles className="w-3 h-3 text-[#FEDA15]" />
            <span>Retainers</span>
          </Link>
        </div>

        {/* Right: Primary Logo Yellow CTA + Dismiss */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-black text-[11px] sm:text-xs shadow-lg transition-transform active:scale-95"
          >
            <span>Free Audit</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
          </Link>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close floating booking bar"
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>

      </div>
    </div>
  )
}
