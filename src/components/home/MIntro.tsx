import Link from 'next/link'
import { MReveal } from '@/components/mandelo/MReveal'
import type { PageSectionBlock } from '@/lib/strapi'

const DEFAULT_PROOF = [
  { value: '120+', label: 'Brands grown' },
  { value: '4.9/5', label: 'Google rating' },
  { value: '9', label: 'Sectors engineered' },
  { value: '98%', label: 'Retention' },
]

type RichTextBlock = Extract<PageSectionBlock, { __component: 'sections.rich-text' }>
type StatsBarBlock = Extract<PageSectionBlock, { __component: 'sections.stats-bar' }>

export function MIntro({
  content,
  proofContent,
}: {
  content?: RichTextBlock
  proofContent?: StatsBarBlock
}) {
  if (content?.enabled === false) return null

  const proofItems =
    proofContent?.enabled === false
      ? []
      : proofContent?.stats?.length
        ? proofContent.stats.map((s) => ({
            value: s.tag || s.title,
            label: s.tag ? s.title : s.description || '',
          }))
        : DEFAULT_PROOF

  return (
    <section className="mk-intro" id="about">
      <div className="mk-container">
        <div className="mk-intro-grid">
          <MReveal>
            <span className="mk-eyebrow">{content?.eyebrow || 'Who we are'}</span>
            {content?.heading ? (
              <h2 className="mk-display mt-6">{content.heading}</h2>
            ) : (
              <h2 className="mk-display mt-6">
                Every brand deserves the <span className="mk-serif">best</span> growth experience.
              </h2>
            )}
          </MReveal>

          <MReveal delay={120} className="mk-intro-right">
            {content?.body ? (
              <p className="mk-intro-copy">{content.body}</p>
            ) : (
              <p className="mk-intro-copy">
                We are KPI Kraft — a Bengaluru-born digital growth studio. We connect{' '}
                <strong>search, paid media, social, conversion and brand</strong> into one accountable
                system, so every click has a job and every rupee has a return. Strategy first, vanity
                metrics never.
              </p>
            )}

            <Link href={content?.ctaUrl || '/services'} className="mk-intro-cta">
              {content?.ctaLabel || 'Explore our services'}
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

        {proofItems.length > 0 && (
          <MReveal delay={160}>
            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4 lg:mt-24">
              {proofItems.map((item, idx) => (
                <div key={`${item.label}-${idx}`}>
                  <dd className="mk-display text-[clamp(2rem,3.4vw,3.4rem)] leading-none">
                    {item.value}
                  </dd>
                  <dt className="t-label mt-2">{item.label}</dt>
                </div>
              ))}
            </dl>
          </MReveal>
        )}
      </div>
    </section>
  )
}
