'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react'

export function OfficeLocation() {
  const quickLinks = [
    { label: 'About Us', href: '/#about' },
    { label: 'Our Team', href: '/#about' },
    { label: 'Our Clients', href: '/case-studies' },
    { label: 'Success Stories', href: '/case-studies' },
    { label: 'Blog', href: '/blog' },
  ]

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] text-[#334155] border-b border-slate-200/80 overflow-hidden">
      <div className="w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column (5 Cols): Address & Quick Links */}
        <div className="lg:col-span-5 space-y-6">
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
              <MapPin className="w-5 h-5 text-[#334155] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#334155] block">KPI Kraft Digital Growth Studio</strong>
                <span>Service Rd, 1st Block Koramangala, Bengaluru, Karnataka 560034</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#334155] shrink-0" />
              <span>+91 (80) 4920-3810 • +1 (555) 382-9012</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#334155] shrink-0" />
              <span>growth@kpicraft.agency</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#334155] shrink-0" />
              <span>Mon – Fri: 9:00 AM – 7:00 PM IST</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
            Explore our SEO agency in Bangalore and AI SEO services, or meet our senior growth team for a coffee and in-depth strategy session.
          </p>

          {/* Quick Links Row */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3 text-xs font-display font-bold uppercase tracking-wider text-[#334155]">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-[#334155] hover:underline transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column (7 Cols): Styled Map Embed Frame */}
        <div className="lg:col-span-7">
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] bg-slate-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.583597813589!2d77.62534567584168!3d12.934484915694297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae144365313a77%3A0x6b8030cfd6871032!2sKoramangala%201st%20Block%2C%20Koramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              title="KPI Kraft Bangalore Office Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter grayscale contrast-125"
            />
            
            {/* Map Overlay Badge */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl px-4 py-2.5 shadow-lg text-xs font-display font-bold text-[#334155] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Bengaluru Tech Hub • Visitors Welcome</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
