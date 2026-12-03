'use client'

import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { SectionShell } from '@/components/ui/SectionShell'

const WHAT_HAPPENS: [string, string][] = [
  [
    'You share',
    'Your live website URL and the WhatsApp number we should reply to.',
  ],
  [
    'We send',
    'A teardown of your search footprint, paid waste and conversion friction — written by a senior growth strategist, not an automated score.',
  ],
  [
    'You get it',
    'Within one business hour. Keep it, whether or not you hire us.',
  ],
]

const WHATSAPP_HREF =
  'https://wa.me/919876543210?text=Hello%20KPI%20Kraft,%20I%20would%20like%20a%20free%20growth%20audit.'

export function GrowthAuditCta() {
  return (
    <SectionShell
      index="10"
      label="Start here"
      tone="tint"
      title={
        <>
          Ready to grow?{' '}
          <span className="t-editorial">
            Start with a free <span className="mark-signal">growth audit</span>
          </span>
        </>
      }
      lede="One request, one human reply. No forms routed to a nurture sequence."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* The promise, set as three hairline rows instead of a card. */}
        <dl className="divide-y divide-line border-y border-line lg:col-span-7">
          {WHAT_HAPPENS.map(([term, detail], i) => (
            <div key={term} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <dt className="t-label sm:col-span-3">
                <span className="t-num mr-2 text-ink-400">0{i + 1}</span>
                {term}
              </dt>
              <dd className="text-sm leading-relaxed text-ink-700 sm:col-span-9">{detail}</dd>
            </div>
          ))}
        </dl>

        {/* One primary action, marked by a 2px signal rule. */}
        <div className="lg:col-span-5">
          <div className="border-l-2 border-signal-deep pl-6">
            <p className="t-label">No cost · no obligation</p>

            <Link href="/contact" className="btn btn-signal focus-ring mt-5 w-full sm:w-auto">
              <span>Get my free growth audit</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>

            <p className="mt-6 text-sm leading-relaxed text-ink-500">
              Rather talk it through?{' '}
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group inline-flex items-center gap-1.5 border-b-2 border-signal pb-0.5 font-display text-sm font-bold text-ink-900 transition-colors duration-300 ease-editorial hover:border-ink-900"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Message us on WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
