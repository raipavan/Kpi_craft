import { Headphones, ShieldCheck, HeartHandshake, Users, Star } from 'lucide-react'
import { ArrowLink, SectionShell } from '@/components/ui/SectionShell'

const PILLARS = [
  {
    num: '01',
    tag: 'LISTENING',
    title: 'We listen & understand',
    icon: Headphones,
    desc: 'We diagnose your business model, sales cycle, and margin constraints in detail before outlining a single channel recommendation.',
  },
  {
    num: '02',
    tag: 'HONESTY',
    title: 'We stand by our word',
    icon: ShieldCheck,
    desc: 'Zero over-promising or vanity metrics. You receive realistic revenue forecasts, clear ownership, and transparent KPI governance.',
  },
  {
    num: '03',
    tag: 'ETHICS',
    title: 'White-hat authority only',
    icon: HeartHandshake,
    desc: 'No brittle hacks or risky shortcuts. We deploy durable technical SEO, clean first-party tracking, and brand equity that compounds.',
  },
  {
    num: '04',
    tag: 'TEAMWORK',
    title: 'Senior integrated pod',
    icon: Users,
    desc: 'Operate with strategists, UI engineers, and paid media buyers in one Slack channel with rapid weekly execution cycles.',
  },
]

/**
 * Section 02 — the "About / Why us" dossier block.
 * `id="about"` is deep-linked from OfficeLocation's footer nav (/#about).
 */
export function WhyChooseUs() {
  return (
    <SectionShell
      id="about"
      index="07"
      label="Why KPI Kraft"
      tone="paper"
      title={
        <>
          Why choose us over the other digital marketing companies{' '}
          <span className="t-editorial">in Bangalore?</span>
        </>
      }
      lede="Most online marketing agencies hand every client the same rigid template. A B2B SaaS platform cannot be scaled like a D2C beauty brand — we tailor the architecture around how your buyers actually discover and purchase."
      aside={<ArrowLink href="/contact">Talk to a growth strategist</ArrowLink>}
    >
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon
          return (
            <li
              key={pillar.num}
              className="group relative overflow-hidden bg-paper px-5 py-8 sm:px-8"
            >
              {/* Signal rule draws across the top on hover — transform only. */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-300 ease-editorial group-hover:scale-x-100"
              />

              <div className="flex items-start justify-between gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong text-ink-900 transition-colors duration-300 ease-editorial group-hover:border-ink-900">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="flex items-baseline gap-2.5 pt-1">
                  <span className="t-num font-display text-xs font-bold text-ink-400">
                    {pillar.num}
                  </span>
                  <span className="t-label">{pillar.tag}</span>
                </span>
              </div>

              <h3 className="mt-8 font-display text-lg font-extrabold leading-snug text-ink-900">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{pillar.desc}</p>
            </li>
          )
        })}
      </ul>

      {/* Retention stamp, carried on hairlines instead of a glass card */}
      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6">
        <span className="inline-flex items-center gap-2.5 font-display text-sm font-bold text-ink-900">
          <Star className="h-4 w-4 fill-signal text-signal-deep" aria-hidden />
          <span className="t-num">98%</span> client retention
        </span>
        <span aria-hidden className="hidden h-4 w-px bg-line-strong sm:block" />
        <span className="text-sm text-ink-500">
          Zero long-term lock-in — every engagement runs on a rolling monthly mandate.
        </span>
      </div>
    </SectionShell>
  )
}
