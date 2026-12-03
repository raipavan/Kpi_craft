'use client'

import { Star } from 'lucide-react'
import { fetchGlobalSettings } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { store } from '@/lib/data'
import { ArrowLink, SectionShell } from '@/components/ui/SectionShell'

const CLIENT_LOGOS = [
  { name: 'GOLDMAN SACHS', sector: 'Global Finance' },
  { name: 'TITAN WORLD', sector: 'Retail Enterprise' },
  { name: 'KANGAROO CARE', sector: 'Healthcare' },
  { name: 'WAVE AI CORP', sector: 'Generative AI' },
  { name: 'HELIOS LUXE', sector: 'D2C Commerce' },
  { name: 'FINFLOW OS', sector: 'B2B Fintech' },
  { name: 'MAPEI GLOBAL', sector: 'Industrial Tech' },
  { name: 'OVUM HOSPITALS', sector: 'Medical Network' },
]

const MEDIA_MENTIONS = [
  'FORBES',
  'BLOOMBERG',
  'TECHCRUNCH',
  'ECONOMIC TIMES',
  'AHREFS RADAR',
]

const FALLBACK_GLOBAL = {
  agencyName: store.siteSettings.agencyName,
  tagline: store.siteSettings.tagline,
  contactEmail: store.siteSettings.contactEmail,
  contactPhone: store.siteSettings.contactPhone,
  address: store.siteSettings.address,
  whatsappNumber: '919876543210',
  googleRating: '4.9 / 5.0',
  mediaMentions: MEDIA_MENTIONS,
}

const cellLabel = 't-label block'
const cellFigure = 't-num mt-3 font-display text-[1.75rem] font-extrabold leading-none text-ink-900'

export function ClientTrustStrip() {
  const globalInfo = useStrapiData(fetchGlobalSettings, FALLBACK_GLOBAL)
  const sectors = new Set(CLIENT_LOGOS.map((client) => client.sector)).size

  return (
    <SectionShell
      index="01"
      label="Track record"
      tone="paper"
      title={
        <>
          Proof before <span className="t-editorial">promise</span>.
        </>
      }
      lede="Verified Google Business reviews from 120+ founders, the trade press that has covered our work, and the operators who renewed. Published first, pitched second."
      aside={
        <ArrowLink href="/case-studies">Read the documented builds</ArrowLink>
      }
    >
      <div className="space-y-12 lg:space-y-14">
        {/* Verified metrics — hairline grid, no shadowed cards */}
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-3">
          <div className="bg-paper px-5 py-6">
            <dt className={cellLabel}>Google Business</dt>
            <dd className="mt-4 flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-line-strong font-display text-base font-extrabold text-ink-900"
              >
                G
              </span>
              <span>
                <span className="t-num block font-display text-[1.75rem] font-extrabold leading-none text-ink-900">
                  {globalInfo.googleRating}
                </span>
                <span className="mt-2 flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-signal text-ink-900" aria-hidden />
                  ))}
                </span>
              </span>
            </dd>
          </div>

          <div className="bg-paper px-5 py-6">
            <dt className={cellLabel}>Verified reviews</dt>
            <dd className={cellFigure}>120+</dd>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Founder and revenue-lead reviews across three markets.
            </p>
          </div>

          <div className="bg-paper px-5 py-6">
            <dt className={cellLabel}>Sectors engineered</dt>
            <dd className={cellFigure}>{sectors}</dd>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Finance, healthcare, commerce, industrial and AI-native category.
            </p>
          </div>
        </dl>

        {/* Press ledger */}
        <div className="border-t border-line pt-7">
          <span className={cellLabel}>Published &amp; featured in</span>
          <ul className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
            {(globalInfo.mediaMentions.length ? globalInfo.mediaMentions : MEDIA_MENTIONS).map(
              (media) => (
                <li
                  key={media}
                  className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-ink-700 sm:text-sm"
                >
                  {media}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Client ledger — static hairline grid, so the page keeps one marquee only */}
        <div className="border-t border-line pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className={cellLabel}>Our clients &amp; transformations</span>
            <span className="t-num text-xs font-semibold text-ink-400">
              {String(CLIENT_LOGOS.length).padStart(2, '0')} engagements
            </span>
          </div>

          <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_LOGOS.map((client, idx) => (
              <li
                key={client.name}
                className="group relative bg-paper px-5 py-6 transition-colors duration-300 ease-editorial hover:bg-paper-2"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-[2px] w-0 bg-signal transition-all duration-300 ease-editorial group-hover:w-10"
                />
                <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-3 font-display text-sm font-extrabold uppercase leading-tight tracking-[0.04em] text-ink-900">
                  {client.name}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{client.sector}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  )
}
