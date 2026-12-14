import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MReveal } from '@/components/mandelo/MReveal'
import type { PageSectionBlock } from '@/lib/strapi'

type RichTextBlock = Extract<PageSectionBlock, { __component: 'sections.rich-text' }>

export function MTechnology({
  studioPhoto,
  content,
}: {
  studioPhoto?: string
  content?: RichTextBlock
} = {}) {
  if (content?.enabled === false) return null

  const paragraphs = (content?.body || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <section className="mk-tech">
      <div className="mk-container">
        <div className="mk-tech-grid">
          <MReveal className="mk-tech-media">
            <Image
              src={content?.image || studioPhoto || '/images/hero-studio.jpg'}
              alt="KPI Kraft strategists at work in the studio"
              width={1376}
              height={768}
              sizes="(min-width: 960px) 52vw, 92vw"
            />
            <div className="mk-tech-badge">
              <strong>4.9/5</strong>
              <span>
                Google rating
                <br />
                120+ reviews
              </span>
            </div>
          </MReveal>

          <MReveal delay={120}>
            <span className="mk-eyebrow">{content?.eyebrow || 'Human-led, tech-enabled'}</span>
            {content?.heading ? (
              <h2 className="mk-display mt-6">{content.heading}</h2>
            ) : (
              <h2 className="mk-display mt-6">
                Technology changes. <span className="mk-serif">People</span> still matter.
              </h2>
            )}
            {paragraphs.length > 0 ? (
              paragraphs.map((text, idx) => <p key={idx}>{text}</p>)
            ) : (
              <>
                <p>
                  AI helps us research faster, test more and make smarter decisions. But the advantage
                  was never the tool — it is the strategy, creativity and accountability behind it.
                  That is why a senior KPI Kraft pod stays in the room from first audit to final
                  report.
                </p>
                <p>
                  Search is changing. Buyers are asking machines. We make sure your brand is the
                  answer, not a footnote.
                </p>
              </>
            )}

            <div className="mk-tech-actions">
              <Link href={content?.ctaUrl || '/contact'} className="btn btn-ink">
                {content?.ctaLabel || 'Schedule an introduction'}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href={content?.secondaryCtaUrl || '/services/seo'} className="mk-text-link">
                {content?.secondaryCtaLabel || 'Explore AI search'}
              </Link>
            </div>
          </MReveal>
        </div>
      </div>
    </section>
  )
}
