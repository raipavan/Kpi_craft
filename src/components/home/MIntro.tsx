import Link from 'next/link'
import { MReveal } from '@/components/mandelo/MReveal'

const PROOF = [
  { value: '120+', label: 'Brands grown' },
  { value: '4.9/5', label: 'Google rating' },
  { value: '9', label: 'Sectors engineered' },
  { value: '98%', label: 'Retention' },
]

export function MIntro() {
  return (
    <section className="mk-intro" id="about">
      <div className="mk-container">
        <div className="mk-intro-grid">
          <MReveal>
            <span className="mk-eyebrow">Who we are</span>
            <h2 className="mk-display mt-6">
              Every brand deserves the <span className="mk-serif">best</span> growth experience.
            </h2>
          </MReveal>

          <MReveal delay={120} className="mk-intro-right">
            <p className="mk-intro-copy">
              We are KPI Kraft — a Bengaluru-born digital growth studio. We connect{' '}
              <strong>search, paid media, social, conversion and brand</strong> into one accountable
              system, so every click has a job and every rupee has a return. Strategy first, vanity
              metrics never.
            </p>

            <Link href="/services" className="mk-intro-cta">
              Explore our services
              <span className="mk-arrow-circle" aria-hidden>
                ↗
              </span>
            </Link>

            <div className="mk-intro-meta" aria-label="Core capabilities">
              <span>SEO</span>
              <span>Paid media</span>
              <span>Social</span>
              <span>CRO</span>
              <span>Web</span>
              <span>AI search</span>
            </div>
          </MReveal>
        </div>

        <MReveal delay={160}>
          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4 lg:mt-24">
            {PROOF.map((item) => (
              <div key={item.label}>
                <dd className="mk-display text-[clamp(2rem,3.4vw,3.4rem)] leading-none">
                  {item.value}
                </dd>
                <dt className="t-label mt-2">{item.label}</dt>
              </div>
            ))}
          </dl>
        </MReveal>
      </div>
    </section>
  )
}
