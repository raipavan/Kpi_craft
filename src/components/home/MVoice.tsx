import { MReveal } from '@/components/mandelo/MReveal'

const VOICES = [
  {
    quote:
      'KPI Kraft rebuilt our entire digital presence around one growth plan. Within 90 days we captured Google AI Overview citations and scaled qualified demo bookings by 308%.',
    client: 'Wave AI Corporation',
    role: 'VP of Growth & Revenue',
  },
  {
    quote:
      'Their mix of high-craft creative and algorithmic paid search cut our patient acquisition cost by 42% while doubling monthly appointments across four cities.',
    client: 'Kangaroo Care Hospitals',
    role: 'Chief Marketing Officer',
  },
  {
    quote:
      'Most agencies deliver templates. KPI Kraft engineered a programmatic SEO engine that now drives 420,000+ high-intent visits every month.',
    client: 'FinFlow Treasury',
    role: 'Co-Founder & CEO',
  },
]

export function MVoice() {
  return (
    <section className="mk-tech" aria-label="Client voices">
      <div className="mk-container">
        <MReveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mk-eyebrow">Client voices</span>
            <h2 className="mk-display mt-6 max-w-[14ch] text-[clamp(2.4rem,5vw,4.6rem)]">
              Trusted by growth <span className="mk-serif">leaders</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-500">
            Named clients, the seat they hold and the outcome they signed off on.
          </p>
        </MReveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {VOICES.map((voice, index) => (
            <MReveal
              key={voice.client}
              delay={index * 90}
              className="flex flex-col justify-between rounded-mk border border-line bg-mandelo-white p-7"
            >
              <div>
                <div className="flex gap-0.5 text-signal-deep" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <span key={star} aria-hidden>
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="mt-5 font-serif text-[1.45rem] leading-[1.18] tracking-[-0.01em] text-ink-900">
                  “{voice.quote}”
                </blockquote>
              </div>
              <div className="mt-8 border-t border-line pt-5">
                <p className="font-display text-sm font-bold text-ink-900">{voice.client}</p>
                <p className="mt-1 text-xs text-ink-500">{voice.role}</p>
              </div>
            </MReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
