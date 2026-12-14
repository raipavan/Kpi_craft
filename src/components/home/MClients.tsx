'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MReveal } from '@/components/mandelo/MReveal'
import { MCountUp } from '@/components/mandelo/MCountUp'
import type { PageSectionBlock } from '@/lib/strapi'

type StatsBarBlock = Extract<PageSectionBlock, { __component: 'sections.stats-bar' }>

interface Study {
  slug: string
  clientName: string
  title: string
  category: string
  resultsJson: string
  coverImage?: string
}

const CLIENTS = [
  { name: 'Goldman Sachs', sector: 'Global finance' },
  { name: 'Titan World', sector: 'Retail enterprise' },
  { name: 'Kangaroo Care', sector: 'Healthcare' },
  { name: 'Wave AI', sector: 'Generative AI' },
  { name: 'Helios Luxe', sector: 'D2C commerce' },
  { name: 'FinFlow', sector: 'B2B fintech' },
  { name: 'Mapei Global', sector: 'Industrial tech' },
  { name: 'Ovum Hospitals', sector: 'Medical network' },
  { name: 'Lancer', sector: 'Marketplace' },
  { name: 'Nexus Cloud', sector: 'Infrastructure' },
  { name: 'Strata Health', sector: 'Health systems' },
  { name: 'Apex Labs', sector: 'Consumer goods' },
]

const IMAGES = [
  '/images/services/ai-seo.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/seo.jpg',
  '/images/services/cro.jpg',
  '/images/services/ads.jpg',
  '/images/services/social.jpg',
]

const STATS = [
  { value: 120, suffix: '+', label: 'Verified reviews', decimals: 0 },
  { value: 4.9, suffix: '/5', label: 'Average client rating', decimals: 1 },
  { value: 48, suffix: '', label: 'Growth capabilities', decimals: 0 },
  { value: 8, suffix: '', label: 'Sectors engineered', decimals: 0 },
]

function firstMetric(resultsJson: string): { value: string; label: string } {
  try {
    const results = JSON.parse(resultsJson) as { label: string; value: string }[]
    if (!results.length) return { value: '—', label: 'Verified result' }
    return results[0]
  } catch {
    return { value: '—', label: 'Verified result' }
  }
}

function LogoCard({ name, sector }: { name: string; sector: string }) {
  return (
    <div className="mk-logo-card">
      <div>
        <span>{name}</span>
        <small>{sector}</small>
      </div>
    </div>
  )
}

function parseStatValue(raw: string): { numeric: number | null; suffix: string; decimals: number } {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return { numeric: null, suffix: raw, decimals: 0 }
  const numeric = Number(match[1])
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0
  return { numeric, suffix: match[2], decimals }
}

export function MClients({
  studies = [],
  content,
}: {
  studies?: Study[]
  content?: StatsBarBlock
}) {
  if (content?.enabled === false) return null

  const rowOne = CLIENTS.slice(0, 6)
  const rowTwo = CLIENTS.slice(6)
  const featured = studies.slice(0, 4)

  const statsToRender = content?.stats?.length
    ? content.stats.map((s) => {
        const parsed = parseStatValue(s.tag || s.title)
        return {
          raw: s.tag || s.title,
          label: s.tag ? s.title : s.description || '',
          ...parsed,
        }
      })
    : STATS.map((s) => ({
        raw: `${s.value}${s.suffix}`,
        label: s.label,
        numeric: s.value,
        suffix: s.suffix,
        decimals: s.decimals,
      }))

  return (
    <section className="mk-clients" aria-label="Selected clients and outcomes">
      <div className="mk-container">
        <MReveal className="mk-clients-head">
          <span className="mk-eyebrow">{content?.eyebrow || 'Clients & outcomes'}</span>
          {content?.heading ? (
            <h2 className="mk-display mt-5">{content.heading}</h2>
          ) : (
            <h2 className="mk-display mt-5">
              A selection of our <span className="mk-serif">clients.</span>
            </h2>
          )}
          <p>
            {content?.subheading ||
              'Founders, CMOs and growth teams who trusted one accountable pod with search, brand, product and paid media.'}
          </p>
        </MReveal>

        <MReveal delay={80}>
          <dl className="mk-client-stats">
            {statsToRender.map((stat, idx) => (
              <div key={`${stat.label}-${idx}`}>
                <dd className="mk-display">
                  {stat.numeric !== null ? (
                    <MCountUp
                      value={stat.numeric}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      duration={1500}
                    />
                  ) : (
                    stat.raw
                  )}
                </dd>
                <dt>{stat.label}</dt>
              </div>
            ))}
          </dl>
        </MReveal>
      </div>

      <div className="mk-clients-marquee">
        <div className="mk-clients-track">
          {[...rowOne, ...rowOne, ...rowOne].map((client, index) => (
            <LogoCard key={`a-${client.name}-${index}`} {...client} />
          ))}
        </div>
      </div>

      <div className="mk-clients-marquee is-reverse">
        <div className="mk-clients-track reverse">
          {[...rowTwo, ...rowTwo, ...rowTwo].map((client, index) => (
            <LogoCard key={`b-${client.name}-${index}`} {...client} />
          ))}
        </div>
      </div>

      {featured.length > 0 && (
        <div className="mk-container">
          <MReveal className="mk-outcomes-head">
            <span className="mk-eyebrow">Recent engagements</span>
            <h3 className="mk-display mt-4">
              Work we can <span className="mk-serif">put a number on.</span>
            </h3>
            <Link href="/case-studies" className="mk-text-link">
              All case studies
              <span aria-hidden>↗</span>
            </Link>
          </MReveal>

          <div className="mk-outcome-grid">
            {featured.map((study, index) => {
              const metric = firstMetric(study.resultsJson)
              const image = study.coverImage || IMAGES[index % IMAGES.length]

              return (
                <MReveal key={study.slug} delay={index * 70}>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="mk-outcome"
                    data-mk-cursor="view"
                    aria-label={`View ${study.clientName} case study`}
                  >
                    <div className="mk-outcome-media">
                      <Image
                        src={image}
                        alt=""
                        width={900}
                        height={640}
                        sizes="(min-width: 1024px) 46vw, 92vw"
                      />
                      <span className="mk-outcome-tag">{study.category}</span>
                    </div>
                    <div className="mk-outcome-body">
                      <div>
                        <span className="mk-outcome-metric">{metric.value}</span>
                        <span className="mk-outcome-label">{metric.label}</span>
                      </div>
                      <div className="mk-outcome-client">
                        <h4>{study.clientName}</h4>
                        <p>{study.title}</p>
                      </div>
                      <span className="mk-outcome-arrow" aria-hidden>
                        ↗
                      </span>
                    </div>
                  </Link>
                </MReveal>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
