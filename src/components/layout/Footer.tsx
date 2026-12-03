'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowUp, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'

export function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    consent: true,
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email || `${formData.phone.replace(/\D/g, '') || 'lead'}@workshop.kpicraft.agency`,
          company: formData.phone ? `Phone: ${formData.phone}` : 'Why? Workshop Inquiry',
          websiteUrl: 'https://kpicraft.agency/workshop',
          service: 'Why? Workshop & 4D Pitch',
          budget: '$5,000 - $10,000/mo',
          message: formData.message || 'Requested Why? Workshop collaboration from footer.',
        }),
      })
      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', phone: '', message: '', consent: true })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative w-full bg-[#334155] text-white pt-16 pb-10 border-t border-white/10">
      <div className="w-[95%] max-w-[1360px] mx-auto space-y-12">
        
        {/* Top Row: "LET'S COLLABORATE" + Oversized Yellow Pill Arrow Button */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
          <h2 className="font-display text-2xl sm:text-5xl font-black uppercase tracking-[0.16em] text-white">
            LET&apos;S COLLABORATE
          </h2>
          <Link
            href="/contact"
            aria-label="Collaborate with KPI Kraft"
            className="px-7 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#FEDA15] hover:bg-white text-[#334155] flex items-center justify-center transition-colors shadow-lg"
          >
            <ArrowUpRight className="w-6 h-6 stroke-[3]" />
          </Link>
        </div>

        {/* ====================================================================
            DIGIKIT SIGNATURE 70% / 30% SPLIT CONTACT CARD ("Why? Workshop" + Form)
           ==================================================================== */}
        <div
          id="form"
          className="grid grid-cols-1 lg:grid-cols-[65%_35%] rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#334155] via-[#334155]/70 to-[#334155] shadow-2xl"
        >
          {/* Left 65%: Centered Workshop Prompt */}
          <div className="relative p-8 sm:p-14 flex flex-col justify-between overflow-hidden">
            <div className="absolute -left-16 -bottom-16 w-72 h-72 rounded-full bg-[#FEDA15]/10 blur-3xl pointer-events-none"></div>

            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
              <span>// 4D Strategy Session</span>
            </div>

            <div className="my-auto py-8 space-y-4 max-w-xl">
              <h3 className="font-display text-2xl sm:text-4xl font-black text-white leading-tight">
                Not sure what you need?{' '}
                <span className="text-[#FEDA15]">Start with our Why? Workshop.</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                In one 45-minute diagnostic session, our principal SEO and conversion architects audit your live search footprint, ad account waste, and UI bottlenecks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FEDA15]" />
                growth@kpicraft.agency
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FEDA15]" />
                +1 (555) 382-9012
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FEDA15]" />
                San Francisco • Bengaluru • London
              </span>
            </div>
          </div>

          {/* Right 35%: Embedded Lead Form */}
          <div className="bg-[#334155]/95 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-white/15">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#FEDA15] text-[#334155] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg font-black text-white uppercase">
                  Workshop Request Logged!
                </h4>
                <p className="text-xs text-slate-300">
                  Synced directly to the KPI Kraft CMS Leads Inbox. Our team will reach out within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="px-5 py-2 rounded-full bg-[#FEDA15] text-[#334155] font-display font-black text-xs uppercase cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="text-xs font-display font-black uppercase tracking-wider text-[#FEDA15] mb-1">
                  Book Your Why? Workshop
                </div>

                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Name *"
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#FEDA15]"
                />

                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Business Email *"
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#FEDA15]"
                />

                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Phone No"
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#FEDA15]"
                />

                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Got something to say?"
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#FEDA15]"
                />

                <label className="flex items-start gap-2 text-[10px] text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-0.5 accent-[#FEDA15]"
                  />
                  <span>
                    I authorize KPI Kraft to contact me via email, phone, or WhatsApp regarding my growth audit.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 rounded-2xl bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-black text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Info & 2-Column Sitemap matching digikit.in */}
        <div className="flex flex-col md:flex-row justify-between gap-10 pt-6 text-xs text-slate-400">
          <div className="space-y-3 max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="KPI Kraft Logo"
                width={28}
                height={28}
                className="object-contain"
              />
              <span className="font-display font-black text-base tracking-[0.14em] text-white uppercase">
                KPI KRAFT
              </span>
            </Link>
            <address className="not-italic text-slate-400 leading-relaxed">
              KPI Kraft Digital Growth Studio • San Francisco, CA • London HQ • Bengaluru Tech Hub
            </address>
            <div className="text-white font-semibold">
              +1 (555) 382-9012 • growth@kpicraft.agency
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-2 text-xs font-medium"
          >
            <Link href="/services" className="hover:text-[#FEDA15] transition-colors">Technical &amp; AI SEO</Link>
            <Link href="/services" className="hover:text-[#FEDA15] transition-colors">Performance Marketing</Link>
            <Link href="/#about" className="hover:text-[#FEDA15] transition-colors">About Us</Link>
            <Link href="/services" className="hover:text-[#FEDA15] transition-colors">Bento Web Development</Link>
            <Link href="/services" className="hover:text-[#FEDA15] transition-colors">Conversion Rate (CRO)</Link>
            <Link href="/case-studies" className="hover:text-[#FEDA15] transition-colors">Case Studies</Link>
            <Link href="/services" className="hover:text-[#FEDA15] transition-colors">Social &amp; Authority PR</Link>
            <Link href="/pricing" className="hover:text-[#FEDA15] transition-colors">Retainer Pricing</Link>
            <Link href="/blog" className="hover:text-[#FEDA15] transition-colors">Blog &amp; Playbooks</Link>
            <Link href="/studio" target="_blank" className="text-[#FEDA15] font-bold hover:underline">Sanity Studio CMS</Link>
            <Link href="/admin" className="text-white font-bold hover:text-[#FEDA15]">SEO Plugin Hub</Link>
            <Link href="/contact" className="hover:text-[#FEDA15] transition-colors">Contact</Link>
          </nav>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>©2026 KPI KRAFT Strategic Digital Marketing Agency. All Rights Reserved.</p>
          <p className="font-mono text-[10px] text-slate-500">
            Deep Charcoal #334155 • Logo Yellow #FEDA15 • Slate Grey #334155
          </p>
        </div>

      </div>
    </footer>
  )
}
