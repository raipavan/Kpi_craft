'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MReveal } from '@/components/mandelo/MReveal'
import { fetchCaseStudyBySlug } from '@/lib/strapi'
import { store, type CaseStudyData } from '@/lib/data'

type Result = { label: string; value: string }

const IMAGES = [
  '/images/services/ai-seo.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/seo.jpg',
  '/images/services/cro.jpg',
  '/images/services/ads.jpg',
  '/images/services/social.jpg',
]

const PALETTES = [
  ['#171a21', '#feda15', '#f3f4f6', '#263b5e', '#ffffff'],
  ['#263b5e', '#feda15', '#ffffff', '#ffb800', '#f3f4f6'],
  ['#171a21', '#ffb800', '#f3f4f6', '#feda15', '#263b5e'],
  ['#263b5e', '#ffffff', '#feda15', '#171a21', '#f3f4f6'],
  ['#171a21', '#feda15', '#ffffff', '#263b5e', '#e8eaf0'],
  ['#263b5e', '#ffb800', '#f3f4f6', '#feda15', '#171a21'],
]

function readResults(resultsJson: string): Result[] {
  try {
    const parsed = JSON.parse(resultsJson)
    return Array.isArray(parsed) ? (parsed as Result[]) : []
  } catch {
    return []
  }
}

function CaseShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mandelo-cream text-ink-700">
      <Navbar />
      <main id="main" className="mk-case">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export function CaseStudyDetailView({
  slug,
  initialStudy,
}: {
  slug: string
  initialStudy?: CaseStudyData | null
}) {
  const [study, setStudy] = useState<CaseStudyData | null>(initialStudy || null)
  const [loading, setLoading] = useState(!initialStudy)

  useEffect(() => {
    if (!slug) return
    let active = true
    fetchCaseStudyBySlug(slug)
      .then((live) => {
        if (active && live) setStudy(live)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  if (loading && !study) {
    return (
      <CaseShell>
        <div className="mk-container mk-case-loading">
          <span className="mk-eyebrow">Retrieving dossier</span>
          <p className="mk-display mt-6 text-[clamp(2.4rem,6vw,5rem)]">Loading the client record…</p>
        </div>
      </CaseShell>
    )
  }

  if (!study) {
    return (
      <CaseShell>
        <div className="mk-container mk-case-loading">
          <span className="mk-eyebrow">404 — Not in the dossier</span>
          <h1 className="mk-display mt-6 text-[clamp(2.4rem,6vw,5rem)]">Case study not found</h1>
          <p className="t-body mt-6">
            The record <span className="font-semibold text-ink-900">{slug || '—'}</span> is not filed
            in this volume. It may have been renamed or unpublished.
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            <Link href="/case-studies" className="btn btn-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to all work
            </Link>
            <Link href="/contact" className="mk-text-link self-center">
              Start a project
            </Link>
          </div>
        </div>
      </CaseShell>
    )
  }

  const results = readResults(study.resultsJson)
  const published = store.caseStudies.filter((cs) => cs.published)
  const position = Math.max(
    published.findIndex((cs) => cs.slug === study.slug),
    0
  )
  const heroImage = study.coverImage || IMAGES[position % IMAGES.length]
  const gallery =
    study.galleryImages && study.galleryImages.length > 0
      ? study.galleryImages
      : [
          IMAGES[(position + 1) % IMAGES.length],
          IMAGES[(position + 2) % IMAGES.length],
          IMAGES[(position + 3) % IMAGES.length],
        ]
  const palette = PALETTES[position % PALETTES.length]
  const nextStudy = published[(position + 1) % Math.max(published.length, 1)]

  return (
    <CaseShell>
      <div className="mk-container mk-case-layout">
        <aside className="mk-case-side">
          <Link href="/case-studies" className="mk-case-back">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Overview
          </Link>

          <h1 className="mk-display mt-6">{study.h1Heading || study.clientName}</h1>
          <p className="mk-case-subtitle">
            {study.category} <span aria-hidden>·</span> {study.year}
          </p>

          <div className="mk-case-disclosure">
            <details open>
              <summary>Introduction</summary>
              <p>{study.summary}</p>
            </details>
            <details>
              <summary>Challenge</summary>
              <p>{study.challenge}</p>
            </details>
            <details>
              <summary>Solution</summary>
              <p>{study.solution}</p>
            </details>
            <details>
              <summary>Results</summary>
              <ul>
                {results.map((result) => (
                  <li key={result.label}>
                    <span>{result.label}</span>
                    <strong>{result.value}</strong>
                  </li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Team</summary>
              <p>
                One senior KPI Kraft pod — strategy, technical SEO, design, engineering and paid
                media — with the same lead from audit to final report.
              </p>
            </details>
          </div>

          <Link href="/contact" className="btn btn-ink mk-case-side-cta">
            Start a project
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </aside>

        <div className="mk-case-main">
          <MReveal className="mk-case-hero">
            <Image
              src={heroImage}
              alt={`${study.clientName} — ${study.title}`}
              width={1400}
              height={1000}
              priority
              sizes="(min-width: 1024px) 66vw, 94vw"
            />
            <div className="mk-case-hero-top">
              <span>{study.category}</span>
              <span>{study.year}</span>
            </div>
            <div className="mk-case-hero-body">
              <span className="mk-serif">Case study</span>
              <strong>{study.title}</strong>
            </div>
          </MReveal>

          <MReveal className="mk-case-intro" delay={80}>
            <span className="mk-eyebrow">The brief</span>
            <p className="mk-case-lede">{study.summary}</p>
          </MReveal>

          {results.length > 0 && (
            <MReveal className="mk-case-results" delay={60}>
              {results.map((result, index) => (
                <div
                  key={result.label}
                  className="mk-case-result"
                  style={{
                    background: index === 0 ? 'var(--mk-green)' : 'var(--mk-white)',
                  }}
                >
                  <span className="mk-case-result-value">{result.value}</span>
                  <span className="mk-case-result-label">{result.label}</span>
                </div>
              ))}
            </MReveal>
          )}

          <MReveal className="mk-case-split">
            <section>
              <span className="mk-eyebrow">01 — Challenge</span>
              <h2 className="mk-display mt-5">The bottleneck</h2>
              <p>{study.challenge}</p>
            </section>
            <section>
              <span className="mk-eyebrow">02 — Solution</span>
              <h2 className="mk-display mt-5">The engineered response</h2>
              <p>{study.solution}</p>
            </section>
          </MReveal>

          <MReveal className="mk-case-assets">
            <div className="mk-case-palette">
              <span className="mk-eyebrow">Colour system</span>
              <div className="mk-case-swatches">
                {palette.map((color, index) => (
                  <div key={`${color}-${index}`} style={{ background: color }}>
                    <span>{color.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mk-case-type">
              <span className="mk-eyebrow">Typography</span>
              <div className="mk-case-type-sample">
                <span className="mk-display">Aa</span>
                <div>
                  <strong>Display / condensed</strong>
                  <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
                  <span>0123456789 — &amp; @ ? !</span>
                </div>
              </div>
              <div className="mk-case-type-sample is-serif">
                <span className="mk-serif">Aa</span>
                <div>
                  <strong>Serif / editorial</strong>
                  <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
                  <span>0123456789 — &amp; @ ? !</span>
                </div>
              </div>
            </div>
          </MReveal>

          <div className="mk-case-gallery">
            {gallery.map((image, index) => (
              <MReveal
                key={`${image}-${index}`}
                delay={index * 70}
                className={index === 0 ? 'is-wide' : ''}
              >
                <div className="mk-case-gallery-item" data-mk-cursor="view">
                  <Image
                    src={image}
                    alt={`${study.clientName} project visual ${index + 1}`}
                    width={1200}
                    height={900}
                    sizes="(min-width: 1024px) 48vw, 94vw"
                  />
                  <span>
                    {study.clientName} · {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </MReveal>
            ))}
          </div>

          {nextStudy && nextStudy.slug !== study.slug && (
            <MReveal className="mk-case-next">
              <span className="mk-eyebrow">Next project</span>
              <Link href={`/case-studies/${nextStudy.slug}`} data-mk-cursor="view">
                <span className="mk-display">{nextStudy.clientName}</span>
                <span className="mk-case-next-arrow" aria-hidden>
                  <ArrowRight className="h-6 w-6" />
                </span>
              </Link>
              <p>{nextStudy.title}</p>
            </MReveal>
          )}
        </div>
      </div>
    </CaseShell>
  )
}
