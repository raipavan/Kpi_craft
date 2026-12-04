import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MReveal } from '@/components/mandelo/MReveal'
import { MCountUp } from '@/components/mandelo/MCountUp'

const VALUES = [
  {
    tag: 'Listening',
    title: 'We listen & understand',
    body: 'We diagnose your business model, sales cycle and margin constraints in detail before outlining a single channel recommendation.',
  },
  {
    tag: 'Honesty',
    title: 'We stand by our word',
    body: 'Zero over-promising or vanity metrics. You receive realistic revenue forecasts, clear ownership and transparent KPI governance.',
  },
  {
    tag: 'Ethics',
    title: 'White-hat authority only',
    body: 'No brittle hacks or risky shortcuts. We deploy durable technical SEO, clean first-party tracking and brand equity that compounds.',
  },
  {
    tag: 'Teamwork',
    title: 'Senior integrated pod',
    body: 'Strategists, UI engineers and paid media buyers in one Slack channel with rapid weekly execution cycles.',
  },
]

export function MWhyKpi() {
  return (
    <section className="mk-why" id="why">
      <div className="mk-container">
        <div className="mk-why-head">
          <MReveal>
            <span className="mk-eyebrow">Why KPI Kraft</span>
            <h2 className="mk-display mt-6">
              Most agencies hand you a template. We engineer a <span className="mk-serif">system.</span>
            </h2>
          </MReveal>

          <MReveal delay={120} className="mk-why-head-side">
            <p>
              A B2B SaaS platform cannot be scaled like a D2C beauty brand. We tailor the
              architecture around how your buyers actually discover and purchase — then hold
              ourselves to the number.
            </p>
            <div className="mk-why-retention">
              <strong>
                <MCountUp value={98} suffix="%" duration={1600} />
              </strong>
              <span>Client retention · rolling monthly mandate, no long lock-in</span>
            </div>
          </MReveal>
        </div>

        <div className="mk-why-grid">
          {VALUES.map((value, index) => (
            <MReveal key={value.tag} delay={index * 70} className="mk-why-card">
              <span className="mk-why-tag">{value.tag}</span>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
              <span className="mk-why-index" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
            </MReveal>
          ))}
        </div>

        <MReveal delay={120} className="mk-why-cta">
          <p>Ready to see what a tailored growth system looks like on your numbers?</p>
          <Link href="/contact" className="btn btn-ink">
            Talk to a growth strategist
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </MReveal>
      </div>
    </section>
  )
}
