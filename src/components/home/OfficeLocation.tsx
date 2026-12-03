'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function OfficeLocation() {
  const quickLinks = [
    { label: 'About Us', href: '/#about' },
    { label: 'Expertise', href: '/services' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
  ]

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#F3F4F6] text-[#334155] border-t border-slate-200 overflow-hidden">
      <div className="w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column (5 Cols): Address & Quick Links */}
        <ScrollReveal direction="left" className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#334155]">
            <span className="w-5 h-[2px] bg-[#FEDA15]" />
            <span>OFFICE ADDRESS</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#334155] leading-tight">
            Visit our digital marketing agency{' '}
            <span className="text-[#334155] underline decoration-[#FEDA15] decoration-4 underline-offset-4">
              in Bangalore
            </span>
          </h2>

          <div className="space-y-3 pt-2 text-sm text-[#374151]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-[#334155]" />
              </div>
              <div>
                <strong className="text-[#334155] block">
                  KPI Kraft Digital Growth Studio
                </strong>
                <span>
                  Service Rd, 1st Block Koramangala, Bengaluru, Karnataka 560034
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#334155]" />
              </div>
              <span>+91 (80) 4920-3810 • +1 (555) 382-9012</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#334155]" />
              </div>
              <span>growth@kpicraft.agency</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#334155]" />
              </div>
              <span>Mon – Fri: 9:00 AM – 7:00 PM IST</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
            Meet our principal SEO and CRO architects for coffee and a hands-on
            growth diagnostic session.
          </p>

          {/* Quick Links Pills */}
          <div className="pt-4 border-t border-slate-300/70 flex flex-wrap items-center gap-2">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#FEDA15] text-[11px] font-display font-bold text-[#334155] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#FFB800]" />
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Right Column (7 Cols): Interactive Koramangala Bengaluru Map Frame */}
        <ScrollReveal direction="right" delayMs={100} className="lg:col-span-7">
          <div className="group relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] bg-slate-100">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.6100%2C12.9220%2C77.6420%2C12.9460&layer=mapnik&marker=12.9345%2C77.6260"
              title="KPI Kraft Bangalore Office Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              className="w-full h-full filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
            />

            {/* Map Overlay Badge + Direct Maps Link */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl px-4 py-2.5 shadow-lg text-xs font-display font-bold text-[#334155] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Koramangala 1st Block, Bengaluru • Visitors Welcome</span>
              </div>

              <a
                href="https://maps.google.com/?q=Koramangala+1st+Block+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-1.5 bg-[#334155] hover:bg-[#FEDA15] text-white hover:text-[#334155] rounded-xl px-3.5 py-2.5 shadow-lg text-xs font-display font-bold transition-colors"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
