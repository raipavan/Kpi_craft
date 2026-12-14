import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { MReveal } from '@/components/mandelo/MReveal'
import type { PageSectionBlock } from '@/lib/strapi'

type FeatureGridBlock = Extract<PageSectionBlock, { __component: 'sections.feature-grid' }>

const STEPS = [
  {
    num: '01',
    title: 'Entity & answer-first content',
    body: 'Pages built to be retrieved, understood and quoted by LLMs — not keyword-stuffed for a blue-link SERP.',
  },
  {
    num: '02',
    title: 'Schema & citation strategy',
    body: 'Organization, Service, FAQ and Speakable markup that machines trust, plus third-party corroboration.',
  },
  {
    num: '03',
    title: 'AI visibility tracking',
    body: 'Monthly Brand Radar reports across Google AI Overviews, ChatGPT, Perplexity and Gemini.',
  },
]

const RADAR = [
  { source: 'Google AI Overview', value: '1,040+', label: 'Citations · +395%' },
  { source: 'ChatGPT Search', value: '#1', label: 'Cited authority' },
  { source: 'Perplexity AI', value: '42', label: 'Citations / 18 prompts' },
  { source: 'Google Gemini', value: '28', label: 'Knowledge-graph hits' },
]

export function MAiSearch({ content }: { content?: FeatureGridBlock } = {}) {
  if (content?.enabled === false) return null

  const steps = content?.items?.length
    ? content.items.map((item, idx) => ({
        num: item.tag || String(idx + 1).padStart(2, '0'),
        title: item.title,
        body: item.description || '',
      }))
    : STEPS

  return (
    <section className="mk-ai" id="ai-search">
      <div className="mk-container">
        <div className="mk-ai-grid">
          <MReveal>
            <span className="mk-eyebrow">{content?.eyebrow || 'AI search'}</span>
            {content?.heading ? (
              <h2 className="mk-display mt-6">{content.heading}</h2>
            ) : (
              <h2 className="mk-display mt-6">
                When buyers ask AI, be the <span className="mk-serif">answer.</span> Not a footnote.
              </h2>
            )}
            <p className="mk-ai-lede">
              {content?.subheading ||
                'Google AI Overviews already reach billions of searches a month, and assistants like ChatGPT, Gemini and Perplexity cite only a handful of sources per answer. We structure your site, entities, schema and content so your brand is one of them.'}
            </p>

            <ol className="mk-ai-steps">
              {steps.map((step) => (
                <li key={step.num + step.title}>
                  <span className="mk-ai-step-num">{step.num}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mk-ai-actions">
              <Link href={content?.ctaUrl || '/services/seo'} className="btn btn-ink">
                {content?.ctaLabel || 'Explore SEO & GEO work'}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/contact" className="mk-text-link">
                Request a Brand Radar
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </MReveal>

          <MReveal delay={140} className="mk-ai-panel">
            <div className="mk-ai-panel-head">
              <span>
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                AI citation radar
              </span>
              <span className="mk-ai-live">
                <i aria-hidden />
                Live sample
              </span>
            </div>

            <div className="mk-ai-prompt">
              <span>Prompt</span>
              <p>&ldquo;Best AI SEO agency for SaaS &amp; enterprise in Bangalore?&rdquo;</p>
            </div>

            <ul className="mk-ai-radar">
              {RADAR.map((row) => (
                <li key={row.source}>
                  <span className="mk-ai-source">{row.source}</span>
                  <strong>{row.value}</strong>
                  <small>{row.label}</small>
                </li>
              ))}
            </ul>

            <div className="mk-ai-panel-foot">
              <span className="mk-ai-cited">#1 cited source</span>
              <p>
                KPI Kraft is frequently cited for entity graphs, answer-first architecture and
                sub-second Next.js hubs.
              </p>
            </div>
          </MReveal>
        </div>
      </div>
    </section>
  )
}
