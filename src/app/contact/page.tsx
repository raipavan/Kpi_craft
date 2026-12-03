'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CheckCircle2, Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    websiteUrl: '',
    service: 'Technical & Generative AI SEO',
    budget: '$5,000 - $10,000/mo',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          company: '',
          websiteUrl: '',
          service: 'Technical & Generative AI SEO',
          budget: '$5,000 - $10,000/mo',
          message: '',
        })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Value Pitch */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155]">
                Direct Growth Engineering
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#334155] tracking-tight">
                Claim Your Free KPI &amp; SEO Audit
              </h1>
              <p className="text-[#374151] text-sm sm:text-base leading-relaxed font-medium">
                Receive a bespoke video teardown of your Google AI Overview rankings, paid search acquisition gaps, and conversion friction points within 48 hours.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-[#334155] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FEDA15] fill-[#334155] shrink-0" />
                <span>Zero sales fluff — audited by a Principal Growth Engineer</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#334155] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FEDA15] fill-[#334155] shrink-0" />
                <span>Includes Core Web Vitals &amp; LLM Citation Benchmark</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#334155] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FEDA15] fill-[#334155] shrink-0" />
                <span>Verified lead submissions sync immediately to the CMS Inbox</span>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#F3F4F6] border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-display font-bold text-[#334155]">
                <Mail className="w-4 h-4 text-[#334155]" />
                <span>growth@kpicraft.agency</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-display font-bold text-[#334155]">
                <Phone className="w-4 h-4 text-[#334155]" />
                <span>+1 (555) 382-9012</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-display font-bold text-[#334155]">
                <MapPin className="w-4 h-4 text-[#334155]" />
                <span>San Francisco, CA • London HQ</span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-8 sm:p-10 border border-slate-200 shadow-xl">
            {status === 'success' ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FEDA15] text-[#334155] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#334155]">Audit Request Received!</h3>
                <p className="text-sm text-[#374151] max-w-md mx-auto">
                  Your request has been delivered directly to our senior squad and logged into the CMS Leads Inbox. We will review your search footprint and reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2.5 rounded-full bg-[#334155] text-white text-xs font-display font-bold hover:bg-[#334155] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold text-[#334155]">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold text-[#334155]">Business Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold text-[#334155]">Company Name</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Technologies"
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold text-[#334155]">Website URL (For SEO Audit) *</label>
                    <input
                      type="url"
                      required
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                      placeholder="https://company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold text-[#334155]">Primary Objective</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                    >
                      <option>Technical &amp; Generative AI SEO</option>
                      <option>Performance Paid Media &amp; ROAS</option>
                      <option>Conversion Rate Optimization (CRO)</option>
                      <option>Email Signature &amp; Lifecycle Marketing</option>
                      <option>Brand Identity &amp; Positioning</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-display font-bold text-[#334155]">Monthly Marketing Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                    >
                      <option>$2,000 - $5,000/mo</option>
                      <option>$5,000 - $10,000/mo</option>
                      <option>$10,000 - $25,000/mo</option>
                      <option>$25,000+/mo</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-display font-bold text-[#334155]">Growth Objectives &amp; Current Friction</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your organic search goals, current ad spend, or conversion bottlenecks..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F4F6] border border-slate-200 text-[#334155] text-xs focus:outline-none focus:border-[#FEDA15] font-medium"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs">
                    Failed to submit audit inquiry. Please check details or email us directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-4 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-black text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-xl cursor-pointer disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Submitting Audit Request...' : 'Request Free KPI & SEO Audit →'}
                </button>
              </form>
            )}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
