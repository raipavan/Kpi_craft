'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly')

  const plans = [
    {
      name: 'Growth Starter',
      monthlyPrice: 1950,
      description: 'Ideal for early-stage companies seeking rapid market traction and organic visibility.',
      badge: 'Fast Traction',
      highlighted: false,
      features: [
        'Full Technical & On-Page SEO Architecture',
        '2 High-Impact Bento Landing Pages / Quarter',
        'Google Ads & Paid Search Management ($10k Ad Spend)',
        'Bi-Weekly Strategy & KPI Velocity Calls',
        'Connected GA4 & Search Console Custom Dashboards',
        '4 Technical Editorial Authority Articles / Month',
      ],
      ctaText: 'Start Growth Engine',
    },
    {
      name: 'Scale Engine',
      monthlyPrice: 3900,
      description: 'Our flagship full-funnel growth partnership engineered for high-growth tech and service leaders.',
      badge: 'Most Popular',
      highlighted: true,
      features: [
        'Comprehensive Multi-Channel Growth (SEO + Paid + CRO)',
        'Continuous Multivariate A/B Testing & Micro-Funnels',
        'Omnichannel Paid Scaling (Google Ads, Meta CAPI, LinkedIn)',
        'Dedicated Senior Growth Pod (Strategist, Designer, Engineer)',
        'Weekly Performance & Pipeline Attribution Reviews',
        '8 Authority Content Pieces + AI Overview Optimization',
        'Dynamic Email Signature Marketing Automation',
        'Priority Slack Channel & 2-Hour Response SLA',
      ],
      ctaText: 'Claim Scale Engine',
    },
    {
      name: 'Enterprise Dedicated',
      monthlyPrice: 7500,
      description: 'Dedicated bespoke marketing and engineering pod with custom attribution modeling.',
      badge: 'Enterprise Dominance',
      highlighted: false,
      features: [
        'Full-Stack Growth Engineering & Design Team',
        'Custom Server-Side Attribution & First-Party Data Pipeline',
        'Unlimited Landing Page & Conversion Design Sprints',
        'Enterprise Knowledge Graph & LLM Citation Dominance',
        'High-Velocity Paid Creative Testing (20+ Creatives / Month)',
        'Custom Executive Ghostwriting & Thought Leadership',
        'Quarterly On-Site Growth Sprints & Board Reporting',
        'Dedicated VP-Level Growth Lead & Guaranteed SLAs',
      ],
      ctaText: 'Schedule Enterprise Review',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155]">
              Predictable Retainers
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#334155] tracking-tight">
              Transparent Investment for Predictable Revenue
            </h1>
            <p className="text-[#374151] text-base sm:text-lg font-medium">
              No hidden hourly fees. Partner with a dedicated senior growth pod driving continuous measurable pipeline.
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center gap-3 pt-4">
              <span className={`text-xs font-display font-bold ${billingCycle === 'monthly' ? 'text-[#334155]' : 'text-[#374151]'}`}>
                Monthly Retainer
              </span>
              <button
                type="button"
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'quarterly' : 'monthly')}
                className="w-14 h-7 rounded-full bg-[#334155] p-1 flex items-center transition-colors cursor-pointer"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-[#FEDA15] shadow-md transform transition-transform ${
                    billingCycle === 'quarterly' ? 'translate-x-7' : 'translate-x-0'
                  }`}
                ></div>
              </button>
              <span className={`text-xs font-display font-bold flex items-center gap-1.5 ${billingCycle === 'quarterly' ? 'text-[#334155]' : 'text-[#374151]'}`}>
                <span>Quarterly Growth</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#FEDA15] text-[#334155] font-bold">
                  Save 15%
                </span>
              </span>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((p) => {
              const price = billingCycle === 'quarterly'
                ? Math.round(p.monthlyPrice * 0.85)
                : p.monthlyPrice

              return (
                <div
                  key={p.name}
                  className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                    p.highlighted
                      ? 'bg-[#334155] text-white shadow-2xl shadow-black/20 lg:-translate-y-4 border-2 border-[#FEDA15]'
                      : 'bg-white text-[#334155] border border-slate-200 shadow-md hover:shadow-xl hover:border-[#FEDA15]'
                  }`}
                >
                  {p.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-display font-extrabold uppercase tracking-wider bg-[#FEDA15] text-[#334155] shadow-md">
                      {p.badge}
                    </div>
                  )}

                  <div>
                    <h3 className="font-display text-xl font-bold">{p.name}</h3>
                    <p className={`mt-2 text-xs leading-relaxed min-h-[36px] font-medium ${p.highlighted ? 'text-slate-300' : 'text-[#374151]'}`}>
                      {p.description}
                    </p>

                    <div className={`my-8 pb-6 border-b ${p.highlighted ? 'border-slate-800' : 'border-slate-100'}`}>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-4xl sm:text-5xl font-black tracking-tight">
                          ${price.toLocaleString()}
                        </span>
                        <span className={`text-xs font-semibold ${p.highlighted ? 'text-slate-300' : 'text-[#374151]'}`}>/ month</span>
                      </div>
                      <div className={`text-[11px] mt-1 ${p.highlighted ? 'text-slate-400' : 'text-[#374151]'}`}>
                        {billingCycle === 'quarterly' ? 'Billed quarterly ($' + (price * 3).toLocaleString() + ')' : 'Pause or cancel anytime with 30-day notice'}
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {p.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#FEDA15] fill-[#334155] shrink-0 mt-0.5" />
                          <span className={p.highlighted ? 'text-slate-200' : 'text-[#374151]'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Link
                      href="/contact"
                      className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-display font-bold text-xs tracking-wide transition-all shadow-md ${
                        p.highlighted
                          ? 'bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] shadow-[#FEDA15]/30 hover:scale-105'
                          : 'bg-[#334155] hover:bg-[#334155] text-white'
                      }`}
                    >
                      <span>{p.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
