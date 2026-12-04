import type { FaqItemData } from '@/lib/data'
import { MReveal } from '@/components/mandelo/MReveal'

export function MFaq({ faqs }: { faqs: FaqItemData[] }) {
  if (!faqs.length) return null

  return (
    <section className="mk-faq" id="faq">
      <div className="mk-container">
        <div className="mk-faq-grid">
          <MReveal>
            <span className="mk-eyebrow">Questions, answered</span>
            <h2 className="mk-display mt-6 text-[clamp(2.3rem,4.4vw,4.2rem)]">
              The things clients <span className="mk-serif">ask first.</span>
            </h2>
            <p className="t-body mt-6 max-w-sm">
              Still unsure? Send one line to{' '}
              <a href="mailto:growth@kpicraft.agency" className="underline decoration-signal decoration-2 underline-offset-4">
                growth@kpicraft.agency
              </a>{' '}
              and a strategist will reply.
            </p>
          </MReveal>

          <MReveal delay={100} className="mk-faq-list">
            {faqs.map((faq) => (
              <details key={faq.id}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </MReveal>
        </div>
      </div>
    </section>
  )
}
