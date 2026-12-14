import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MReveal } from '@/components/mandelo/MReveal'
import type { PageSectionBlock } from '@/lib/strapi'

function surfaceClasses(tone?: string) {
  if (tone === 'dark') return 'bg-ink-950 text-white'
  if (tone === 'white') return 'bg-mandelo-white text-ink-900'
  if (tone === 'signal') return 'bg-signal text-ink-900'
  return 'bg-mandelo-cream text-ink-900'
}

export function PageCustomSections({ blocks }: { blocks?: PageSectionBlock[] }) {
  const activeBlocks = (blocks || []).filter((block) => block.enabled !== false)
  if (activeBlocks.length === 0) return null

  return (
    <>
      {activeBlocks.map((block, index) => {
        const key = `${block.__component}-${block.id ?? index}`

        if (block.__component === 'sections.audience-spotlight') {
          const isDark = block.tone === 'dark'
          return (
            <section
              key={key}
              className={`mk-section border-t border-line ${surfaceClasses(block.tone)}`}
            >
              <div className="mk-container">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                  <MReveal className={block.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    <div className="flex flex-wrap items-center gap-3">
                      {block.audienceLabel && (
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-display text-[0.6875rem] font-bold uppercase tracking-[0.12em] ${
                            isDark
                              ? 'border-white/25 bg-white/10 text-signal'
                              : 'border-ink-900/20 bg-signal/20 text-ink-900'
                          }`}
                        >
                          {block.audienceLabel}
                        </span>
                      )}
                      {block.eyebrow && (
                        <span className={`mk-eyebrow ${isDark ? 'text-white/70' : ''}`}>
                          {block.eyebrow}
                        </span>
                      )}
                    </div>

                    {block.heading && (
                      <h2
                        className={`mk-display mt-5 max-w-[20ch] text-[clamp(2rem,4vw,3.6rem)] ${
                          isDark ? 'text-white' : ''
                        }`}
                      >
                        {block.heading}
                      </h2>
                    )}

                    {block.summary && (
                      <p
                        className={`mt-5 max-w-2xl text-base leading-relaxed ${
                          isDark ? 'text-white/80' : 'text-ink-600'
                        }`}
                      >
                        {block.summary}
                      </p>
                    )}

                    {block.highlights.length > 0 && (
                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {block.highlights.map((item, idx) => (
                          <div
                            key={`${item.title}-${idx}`}
                            className={`rounded-mk border p-5 ${
                              isDark
                                ? 'border-white/15 bg-white/5'
                                : 'border-line bg-paper'
                            }`}
                          >
                            {item.tag && (
                              <span
                                className={`font-display text-[0.65rem] font-bold uppercase tracking-[0.14em] ${
                                  isDark ? 'text-signal' : 'text-ink-500'
                                }`}
                              >
                                {item.tag}
                              </span>
                            )}
                            <h3
                              className={`mt-2 font-display text-lg font-extrabold tracking-tight ${
                                isDark ? 'text-white' : 'text-ink-900'
                              }`}
                            >
                              {item.title}
                            </h3>
                            {item.description && (
                              <p
                                className={`mt-2 text-sm leading-relaxed ${
                                  isDark ? 'text-white/75' : 'text-ink-600'
                                }`}
                              >
                                {item.description}
                              </p>
                            )}
                            {item.linkLabel && item.linkUrl && (
                              <Link
                                href={item.linkUrl}
                                className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] ${
                                  isDark ? 'text-signal hover:text-white' : 'text-ink-900 hover:underline'
                                }`}
                              >
                                {item.linkLabel}
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {block.ctaLabel && block.ctaUrl && (
                      <div className="mt-8">
                        <Link
                          href={block.ctaUrl}
                          className={`btn ${isDark ? 'btn-signal' : 'btn-ink'}`}
                        >
                          {block.ctaLabel}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </div>
                    )}
                  </MReveal>

                  {block.image && (
                    <MReveal delay={120} className="lg:col-span-5">
                      <div className="overflow-hidden rounded-mk border border-line bg-paper">
                        <Image
                          src={block.image}
                          alt={block.heading || block.audienceLabel || 'KPI Kraft highlight'}
                          width={960}
                          height={720}
                          className="h-auto w-full object-cover"
                          sizes="(min-width: 960px) 38vw, 92vw"
                        />
                      </div>
                    </MReveal>
                  )}
                </div>
              </div>
            </section>
          )
        }

        if (block.__component === 'sections.rich-text') {
          const isDark = block.tone === 'dark'
          const paragraphs = (block.body || '')
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean)

          return (
            <section
              key={key}
              className={`mk-section border-t border-line ${surfaceClasses(block.tone)}`}
            >
              <div className="mk-container">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                  <MReveal className={block.image ? 'lg:col-span-7' : 'lg:col-span-10'}>
                    {block.eyebrow && (
                      <span className={`mk-eyebrow ${isDark ? 'text-white/70' : ''}`}>
                        {block.eyebrow}
                      </span>
                    )}
                    {block.heading && (
                      <h2
                        className={`mk-display mt-5 max-w-[20ch] text-[clamp(2rem,4vw,3.6rem)] ${
                          isDark ? 'text-white' : ''
                        }`}
                      >
                        {block.heading}
                      </h2>
                    )}
                    {paragraphs.length > 0 && (
                      <div className="mt-6 space-y-4">
                        {paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className={`max-w-2xl text-base leading-relaxed ${
                              isDark ? 'text-white/80' : 'text-ink-600'
                            }`}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}
                    {(block.ctaLabel || block.secondaryCtaLabel) && (
                      <div className="mt-8 flex flex-wrap items-center gap-5">
                        {block.ctaLabel && block.ctaUrl && (
                          <Link
                            href={block.ctaUrl}
                            className={`btn ${isDark ? 'btn-signal' : 'btn-ink'}`}
                          >
                            {block.ctaLabel}
                            <ArrowRight className="h-4 w-4" aria-hidden />
                          </Link>
                        )}
                        {block.secondaryCtaLabel && block.secondaryCtaUrl && (
                          <Link
                            href={block.secondaryCtaUrl}
                            className={`mk-text-link ${isDark ? 'text-white' : ''}`}
                          >
                            {block.secondaryCtaLabel}
                          </Link>
                        )}
                      </div>
                    )}
                  </MReveal>

                  {block.image && (
                    <MReveal delay={120} className="lg:col-span-5">
                      <div className="overflow-hidden rounded-mk border border-line bg-paper">
                        <Image
                          src={block.image}
                          alt={block.heading || block.eyebrow || 'KPI Kraft visual'}
                          width={960}
                          height={720}
                          className="h-auto w-full object-cover"
                          sizes="(min-width: 960px) 38vw, 92vw"
                        />
                      </div>
                    </MReveal>
                  )}
                </div>
              </div>
            </section>
          )
        }

        if (block.__component === 'sections.feature-grid') {
          const isDark = block.tone === 'dark'
          return (
            <section
              key={key}
              className={`mk-section border-t border-line ${surfaceClasses(block.tone)}`}
            >
              <div className="mk-container">
                <MReveal className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    {block.eyebrow && (
                      <span className={`mk-eyebrow ${isDark ? 'text-white/70' : ''}`}>
                        {block.eyebrow}
                      </span>
                    )}
                    {block.heading && (
                      <h2
                        className={`mk-display mt-5 max-w-[18ch] text-[clamp(2rem,4vw,3.6rem)] ${
                          isDark ? 'text-white' : ''
                        }`}
                      >
                        {block.heading}
                      </h2>
                    )}
                  </div>
                  {block.subheading && (
                    <p
                      className={`max-w-md text-sm leading-relaxed ${
                        isDark ? 'text-white/75' : 'text-ink-600'
                      }`}
                    >
                      {block.subheading}
                    </p>
                  )}
                </MReveal>

                {block.items.length > 0 && (
                  <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {block.items.map((item, idx) => (
                      <MReveal
                        key={`${item.title}-${idx}`}
                        delay={idx * 70}
                        className={`flex flex-col justify-between rounded-mk border p-7 ${
                          isDark ? 'border-white/15 bg-white/5' : 'border-line bg-paper'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            {item.tag && (
                              <span
                                className={`font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] ${
                                  isDark ? 'text-signal' : 'text-ink-500'
                                }`}
                              >
                                {item.tag}
                              </span>
                            )}
                            <span
                              className={`font-display text-xs font-bold ${
                                isDark ? 'text-white/40' : 'text-ink-400'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <h3
                            className={`mt-4 font-display text-xl font-extrabold tracking-tight ${
                              isDark ? 'text-white' : 'text-ink-900'
                            }`}
                          >
                            {item.title}
                          </h3>
                          {item.description && (
                            <p
                              className={`mt-3 text-sm leading-relaxed ${
                                isDark ? 'text-white/75' : 'text-ink-600'
                              }`}
                            >
                              {item.description}
                            </p>
                          )}
                        </div>
                        {item.linkLabel && item.linkUrl && (
                          <Link
                            href={item.linkUrl}
                            className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] ${
                              isDark ? 'text-signal hover:text-white' : 'text-ink-900 hover:underline'
                            }`}
                          >
                            {item.linkLabel}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                          </Link>
                        )}
                      </MReveal>
                    ))}
                  </div>
                )}

                {block.ctaLabel && block.ctaUrl && (
                  <div className="mt-10">
                    <Link
                      href={block.ctaUrl}
                      className={`btn ${isDark ? 'btn-signal' : 'btn-ink'}`}
                    >
                      {block.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                )}
              </div>
            </section>
          )
        }

        if (block.__component === 'sections.stats-bar') {
          return (
            <section key={key} className="mk-section border-t border-line bg-mandelo-cream">
              <div className="mk-container">
                {(block.eyebrow || block.heading || block.subheading) && (
                  <MReveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
                    <div>
                      {block.eyebrow && <span className="mk-eyebrow">{block.eyebrow}</span>}
                      {block.heading && (
                        <h2 className="mk-display mt-5 max-w-[18ch] text-[clamp(1.9rem,3.6vw,3.2rem)]">
                          {block.heading}
                        </h2>
                      )}
                    </div>
                    {block.subheading && (
                      <p className="max-w-md text-sm leading-relaxed text-ink-600">
                        {block.subheading}
                      </p>
                    )}
                  </MReveal>
                )}
                {block.stats.length > 0 && (
                  <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
                    {block.stats.map((stat, idx) => (
                      <div key={`${stat.title}-${idx}`}>
                        <dd className="mk-display text-[clamp(2rem,3.4vw,3.4rem)] leading-none text-ink-900">
                          {stat.tag || stat.title}
                        </dd>
                        <dt className="t-label mt-2 text-ink-500">
                          {stat.tag ? stat.title : stat.description}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </section>
          )
        }

        if (block.__component === 'sections.cta-banner') {
          const isDark = !block.tone || block.tone === 'dark'
          return (
            <section
              key={key}
              className={`mk-section border-t border-line ${surfaceClasses(block.tone || 'dark')}`}
            >
              <div className="mk-container">
                <MReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                  <div>
                    {block.eyebrow && (
                      <span className={`mk-eyebrow ${isDark ? 'text-white/70' : ''}`}>
                        {block.eyebrow}
                      </span>
                    )}
                    {block.heading && (
                      <h2
                        className={`mk-display mt-4 max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)] ${
                          isDark ? 'text-white' : ''
                        }`}
                      >
                        {block.heading}
                      </h2>
                    )}
                    {block.description && (
                      <p
                        className={`mt-4 max-w-2xl text-base leading-relaxed ${
                          isDark ? 'text-white/80' : 'text-ink-700'
                        }`}
                      >
                        {block.description}
                      </p>
                    )}
                  </div>

                  {(block.primaryCtaLabel || block.secondaryCtaLabel) && (
                    <div className="flex flex-wrap items-center gap-4 shrink-0">
                      {block.primaryCtaLabel && block.primaryCtaUrl && (
                        <Link
                          href={block.primaryCtaUrl}
                          className={`btn ${isDark ? 'btn-signal' : 'btn-ink'}`}
                        >
                          {block.primaryCtaLabel}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      )}
                      {block.secondaryCtaLabel && block.secondaryCtaUrl && (
                        <Link
                          href={block.secondaryCtaUrl}
                          className={`btn ${
                            isDark
                              ? 'border border-white/25 text-white hover:bg-white/10'
                              : 'btn-ghost'
                          }`}
                        >
                          {block.secondaryCtaLabel}
                        </Link>
                      )}
                    </div>
                  )}
                </MReveal>
              </div>
            </section>
          )
        }

        return null
      })}
    </>
  )
}
