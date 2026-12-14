'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowLink, Rule, SectionShell, Tag } from '@/components/ui/SectionShell'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import {
  fetchPricingPlans,
  FALLBACK_PRICING_PLANS,
  findPageSection,
  getCustomPageSections,
  type PageSeoData,
} from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

const RESERVED_KEYS = ['tiers']

type BillingCycle = 'monthly' | 'quarterly'

const QUARTERLY_MULTIPLIER = 0.85

const BILLING_OPTIONS: { value: BillingCycle; label: string }[] = [
  { value: 'monthly', label: 'Monthly retainer' },
  { value: 'quarterly', label: 'Quarterly growth' },
]

const RETAINER_NOTES = [
  'No hidden hourly fees — every figure above is a flat monthly retainer.',
  'Pause or cancel any tier with 30-day written notice.',
  'Quarterly growth bills three months at 15% off the monthly rate.',
]

const reveal = (ms: number) => ({
  style: { '--d': `${ms}ms` } as React.CSSProperties,
})

export function PricingPageView({
  h1Override,
  pageContent,
}: {
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly')
  const plans = useStrapiData(fetchPricingPlans, FALLBACK_PRICING_PLANS)
  const hero = pageContent?.hero
  const tiersSection = findPageSection(pageContent?.sections, 'tiers', 'sections.rich-text')
  const extraSections = getCustomPageSections(pageContent?.sections, RESERVED_KEYS)

  return (
    <div className="flex min-h-screen flex-col surface-paper text-ink-700">
      <Navbar />

      <main id="main" className="flex-1">
        <section className="surface-paper">
          <div className="mx-auto w-full max-w-measure px-5 pb-16 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
            <Rule className="rule-draw mb-10" />

            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div {...reveal(0)} className="reveal flex items-baseline gap-4 lg:col-span-3">
                <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">01</span>
                <span className="t-label pt-1">{hero?.eyebrow || 'Engagement models'}</span>
              </div>

              <div {...reveal(120)} className="reveal lg:col-span-9">
                <Tag>{hero?.badgeText || 'Predictable retainers'}</Tag>
                <h1 className="t-display mt-6 text-[2.125rem] sm:text-[3rem] lg:text-[3.75rem]">
                  {h1Override || hero?.headline || (
                    <>
                      Transparent investment for{' '}
                      <span className="mark-signal">predictable revenue</span>
                    </>
                  )}
                </h1>
                <p className="t-body mt-6 max-w-2xl">
                  {hero?.subheadline ||
                    'No hidden hourly fees. Partner with a dedicated senior growth pod driving continuous measurable pipeline.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        <SectionShell
          index="02"
          label={tiersSection?.eyebrow || 'Retainer tiers'}
          tone="tint"
          title={tiersSection?.heading || 'Choose your growth pod'}
          lede={
            tiersSection?.body ||
            'All figures in USD, per month, per engagement. Every tier is delivered by senior practitioners — the difference is scope, velocity and depth of accountability.'
          }
          aside={
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <div
                role="group"
                aria-label="Billing cycle"
                className="inline-flex border border-line-strong bg-paper"
              >
                {BILLING_OPTIONS.map((option) => {
                  const active = billingCycle === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBillingCycle(option.value)}
                      className={`focus-ring relative px-4 py-3 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ease-editorial ${
                        active ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-900'
                      } ${option.value === 'quarterly' ? 'border-l border-line-strong' : ''}`}
                    >
                      <span className="flex items-center gap-2">
                        {option.label}
                        {option.value === 'quarterly' && (
                          <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-signal" />
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>

              <span className="inline-flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500">
                <span aria-hidden className="h-px w-5 bg-signal-deep" />
                <span className="t-num">Save 15%</span> on quarterly
              </span>
            </div>
          }
        >
          <div className="border border-line bg-paper">
            <div className="grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {plans.map((plan, index) => {
                const price =
                  billingCycle === 'quarterly'
                    ? Math.round(plan.monthlyPrice * QUARTERLY_MULTIPLIER)
                    : plan.monthlyPrice
                const headingId = `tier-${index}-name`

                return (
                  <article
                    key={`${plan.name}-${index}`}
                    aria-labelledby={headingId}
                    className={`relative flex flex-col p-6 sm:p-8 ${
                      plan.highlighted ? 'surface-tint' : 'surface-paper'
                    }`}
                  >
                    {plan.highlighted && (
                      <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-signal" />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="t-num t-label">{String(index + 1).padStart(2, '0')}</span>

                      {plan.highlighted ? (
                        <span className="inline-flex items-center gap-2 border-2 border-ink-900 px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                          <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                          {plan.badge || 'Most popular'}
                        </span>
                      ) : plan.badge ? (
                        <Tag>{plan.badge}</Tag>
                      ) : null}
                    </div>

                    <h3 id={headingId} className="t-display mt-6 text-[1.375rem]">
                      {plan.name}
                    </h3>
                    <p className="t-num mt-3 text-sm leading-relaxed text-ink-500">
                      {plan.description}
                    </p>

                    <div className="mt-8 border-t border-line pt-6">
                      <p className="flex items-baseline gap-1.5">
                        <span className="t-num t-display text-[2.25rem] leading-none sm:text-[2.75rem]">
                          ${price.toLocaleString('en-US')}
                        </span>
                        <span className="t-label">/ month</span>
                      </p>
                      <p className="t-num mt-2 text-xs text-ink-500">
                        {billingCycle === 'quarterly'
                          ? `Billed quarterly ($${(price * 3).toLocaleString('en-US')})`
                          : 'Pause or cancel anytime with 30-day notice'}
                      </p>
                    </div>

                    <div className="mt-8">
                      <span className="t-label">Included</span>
                      <ul className="mt-4 divide-y divide-line border-y border-line">
                        {plan.features.map((feature, featureIndex) => (
                          <li
                            key={`${plan.name}-feat-${featureIndex}`}
                            className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-ink-700"
                          >
                            <Check
                              aria-hidden
                              className="mt-0.5 h-4 w-4 shrink-0 text-ink-900"
                              strokeWidth={2.5}
                            />
                            <span className="t-num">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-8">
                      <Link
                        href={`/contact?plan=${encodeURIComponent(plan.name)}&billing=${billingCycle}&price=${price}`}
                        aria-label={`${plan.ctaText} — ${plan.name}`}
                        className={`focus-ring btn w-full ${
                          plan.highlighted ? 'btn-signal' : 'btn-ghost'
                        }`}
                      >
                        <span>{plan.ctaText}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          <ul className="mt-8 grid divide-y divide-line border border-line bg-paper sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {RETAINER_NOTES.map((note, noteIndex) => (
              <li key={note} className="p-5">
                <span className="t-num t-label">{String(noteIndex + 1).padStart(2, '0')}</span>
                <p className="t-num mt-3 text-xs leading-relaxed text-ink-500">{note}</p>
              </li>
            ))}
          </ul>
        </SectionShell>

        <SectionShell
          index="03"
          label="Next step"
          tone="paper"
          title="Not sure which retainer fits?"
          lede="Book the free 4D growth audit — we review your live search footprint, ad account waste and conversion friction, then recommend the tier that fits."
          aside={<ArrowLink href="/contact">Start a project</ArrowLink>}
        >
          <dl className="divide-y divide-line border-y border-line">
            {[
              ['Response time', 'Audit teardown delivered within 48 hours'],
              ['Commitment', 'Pause or cancel anytime — 30-day notice'],
              ['Currency', 'All retainers quoted in USD per month'],
            ].map(([term, value]) => (
              <div
                key={term}
                className="grid gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <dt className="t-label sm:col-span-4">{term}</dt>
                <dd className="t-num text-sm text-ink-700 sm:col-span-8">{value}</dd>
              </div>
            ))}
          </dl>
        </SectionShell>
        <PageCustomSections blocks={extraSections} />
      </main>

      <Footer />
    </div>
  )
}
