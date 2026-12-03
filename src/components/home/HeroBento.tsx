'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Play, Sparkles, X } from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { PixelChevronAccent } from '@/components/ui/PixelChevronAccent'

export function HeroBento() {
  const [showVideoModal, setShowVideoModal] = useState(false)

  return (
    <section className="relative w-full pt-8 sm:pt-10 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-brand-canvas overflow-hidden">
      {/* Subtle concentric architectural rings on left edge matching reference */}
      <div className="absolute top-8 left-[-180px] w-[500px] h-[500px] rounded-full border border-slate-300/60 pointer-events-none"></div>
      <div className="absolute top-[-40px] left-[-260px] w-[660px] h-[660px] rounded-full border border-slate-200/50 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        
        {/* Editorial Headline Lockup */}
        <div className="relative text-center max-w-4xl mx-auto pt-2 sm:pt-4 space-y-6">
          
          {/* True SVG Circular textPath Rotating Stamp with Logo Yellow Center */}
          <div className="hidden lg:block absolute -left-16 -top-4">
            <Link
              href="/contact"
              className="relative w-28 h-28 flex items-center justify-center group cursor-pointer"
              title="Get Free Consultation"
            >
              {/* Rotating Curved Text */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-spin-stamp"
                style={{ overflow: 'visible' }}
              >
                <path
                  id="textCircle"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="text-[10.5px] font-display font-black tracking-[0.22em] fill-[#334155] uppercase">
                  <textPath href="#textCircle" startOffset="0%">
                    • FREE CONSULTATION •
                  </textPath>
                </text>
              </svg>

              {/* Center Deep Charcoal Disc with Official Brand Logo (Growing Animation) */}
              <div className="absolute w-14 h-14 rounded-full bg-[#334155] flex items-center justify-center shadow-xl shadow-black/20 group-hover:scale-110 transition-all p-3">
                <Image
                  src="/images/logo.png"
                  alt="KPI Kraft Emblem"
                  width={28}
                  height={28}
                  className="object-contain animate-logo-grow"
                />
              </div>
            </Link>
          </div>

          {/* Right Wing: Animated Pixel-Chevron Brand Motion Accent with Growing Breath */}
          <div className="hidden lg:block absolute -right-16 top-2 animate-logo-grow">
            <PixelChevronAccent variant="mixed" size="md" />
          </div>

          {/* Staggered 3-Line Display Title with Slate Grey & Logo Yellow */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#334155] leading-[1.12]">
            <span className="text-[#334155]">Design.</span> Develop.{' '}
            <br className="hidden sm:inline" />
            Dominate the{' '}
            <span className="yellow-highlight-pill inline-flex items-center gap-1.5 mx-1 font-black">
              <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 fill-[#334155] text-[#334155]" />
              <span>Digital</span>
              <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 fill-[#334155] text-[#334155]" />
            </span>{' '}
            <span className="text-[#334155]">Space.</span>
          </h1>

          {/* Subtitle with Slate Grey Rocket Vector */}
          <div className="max-w-2xl mx-auto flex items-start gap-3 sm:gap-4 pt-1 text-left sm:text-center justify-center">
            {/* Custom SVG Rocket in Slate Grey background */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#334155]/10 text-[#334155] flex items-center justify-center shrink-0 border border-[#334155]/20 shadow-sm mt-0.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
              </svg>
            </div>
            <p className="text-xs sm:text-base text-[#374151] leading-relaxed max-w-xl text-left font-medium">
              We are committed to designing, building, and promoting exceptional web applications to increase the visibility of your business with high-ranking AI SEO and conversion design.
            </p>
          </div>

          {/* Action Buttons: Logo Yellow #FEDA15 + Hover Golden Yellow #FFB800 */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs sm:text-sm tracking-wide shadow-xl shadow-[#FEDA15]/25 hover:shadow-[#FEDA15]/40 hover:-translate-y-0.5 transition-all"
            >
              <span>Get Free Digital Consultation</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#334155] hover:bg-[#334155] text-white font-display font-bold text-xs sm:text-sm transition-all shadow-lg hover:shadow-xl"
            >
              <span>Explore Portfolio</span>
            </Link>
          </div>

        </div>

        {/* Video Showcase Frame matching laptop mockup with Deep Charcoal border */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-[#334155] bg-[#334155] max-w-5xl mx-auto">
          
          <div className="relative aspect-[16/9] sm:aspect-[21/9] flex items-center justify-center p-6 sm:p-8 overflow-hidden group">
            
            {/* Real Art-Directed Studio Workspace Photograph */}
            <Image
              src="/images/hero-studio.jpg"
              alt="Digital Craft Creative Studio Workspace"
              fill
              className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              priority
            />
            {/* Soft gradient wash */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#334155]/80 via-[#334155]/20 to-transparent"></div>

            {/* Central "Watch Video" Circular Trigger with Logo Yellow Border */}
            <div className="relative z-10 flex flex-col items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                aria-label="Watch agency introduction video"
                className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#334155]/90 backdrop-blur-md text-white flex flex-col items-center justify-center shadow-2xl shadow-black/60 border-2 border-[#FEDA15] hover:scale-110 transition-transform cursor-pointer group"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-[#FEDA15] text-[#FEDA15] ml-0.5 sm:ml-1 group-hover:scale-110 transition-transform" />
                <span className="text-[8px] sm:text-[10px] font-display font-extrabold uppercase tracking-wider text-white mt-0.5 sm:mt-1">
                  WATCH VIDEO
                </span>
              </button>
            </div>

            {/* Top Right Floating Badge */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 hidden sm:flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#334155]/80 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#FEDA15] animate-ping"></span>
              <span>AGENCY SHOWREEL 2026</span>
            </div>

            {/* Bottom Left Floating Studio Badge */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#334155]/80 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-display font-bold">
              <span>✦ KPI Kraft Growth Studio</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Animated Dynamic Counters matching Brand Guidelines */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-4 pb-2 border-t border-slate-300/80 max-w-4xl mx-auto text-center">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#334155]">
              <AnimatedCounter target={98} suffix="%" />
            </div>
            <p className="text-xs font-semibold text-[#374151]">Client Retention Rate</p>
          </div>
          <div className="space-y-1 sm:border-x sm:border-slate-300/80 sm:px-6">
            <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#334155]">
              <AnimatedCounter target={230} prefix="+" suffix=" Brands" />
            </div>
            <p className="text-xs font-semibold text-[#374151]">High-Impact Growth Transformations</p>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#334155]">
              <AnimatedCounter target={4.8} decimals={1} suffix="x ROAS" />
            </div>
            <p className="text-xs font-semibold text-[#374151]">Average Return on Ad Spend</p>
          </div>
        </div>

      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#334155]/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#334155] border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#334155]">
              <span className="font-display font-bold text-sm text-white">KPI Kraft Digital Studio Reel</span>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="KPI Kraft Studio Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
