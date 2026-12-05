'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowLink, Rule, SectionShell, Tag } from '@/components/ui/SectionShell'
import { fetchBlogPostBySlug } from '@/lib/strapi'
import { store, type BlogPostData } from '@/lib/data'
import { ArrowLeft, ArrowUpRight, Clock, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

function getBlogPostHref(slug: string) {
  return `/blog/${encodeURIComponent(slug)}`
}

/* --------------------------------------------------------------------------
   Dates render from UTC parts so prerendered markup and hydration match.
   ------------------------------------------------------------------------ */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function toIsoDate(value: Date | string | undefined): string {
  const date = value instanceof Date ? value : new Date(String(value ?? ''))
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

function formatLongDate(value: Date | string | undefined): string {
  const iso = toIsoDate(value)
  if (!iso) return 'Recently published'
  const [year, month, day] = iso.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

const pad = (n: number) => String(n).padStart(2, '0')

/* --------------------------------------------------------------------------
   Minimal markdown reader.
   The CMS stores plain markdown strings, so headings, lists and bold runs are
   turned into real semantic elements: an article has one h1, then h2 / h3 in
   document order with no skipped levels.
   ------------------------------------------------------------------------ */
type Block =
  | { kind: 'h2'; text: string; id: string }
  | { kind: 'h3'; text: string; id: string }
  | { kind: 'p'; text: string }
  | { kind: 'ol'; items: string[] }
  | { kind: 'ul'; items: string[] }
  | { kind: 'quote'; text: string }

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

const ORDERED = /^\s*\d+[.)]\s+(.*)$/
const BULLET = /^\s*[-*+]\s+(.*)$/
const H3 = /^\s*#{3}\s+(.*)$/
const H2 = /^\s*#{1,2}\s+(.*)$/
const QUOTE = /^\s*>\s?(.*)$/
const RULE_LINE = /^\s*(---+|\*\*\*+)\s*$/

function parseMarkdownBlocks(content: string): Block[] {
  const lines = String(content || '').replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  let paragraph: string[] = []
  let list: string[] = []
  let listKind: 'ol' | 'ul' | null = null

  const used = new Set<string>()
  const uniqueId = (text: string) => {
    const base = slugify(text) || 'section'
    return used.has(base) ? `${base}-${used.size}` : (used.add(base), base)
  }

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ kind: 'p', text: paragraph.join(' ').trim() })
      paragraph = []
    }
  }

  const flushList = () => {
    if (listKind && list.length) {
      blocks.push({ kind: listKind, items: list } as Block)
    }
    list = []
    listKind = null
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()
    if (!line.trim()) {
      flushParagraph()
      flushList()
      continue
    }
    if (RULE_LINE.test(line)) {
      flushParagraph()
      flushList()
      continue
    }

    const h3 = line.match(H3)
    if (h3) {
      flushParagraph()
      flushList()
      blocks.push({ kind: 'h3', text: h3[1].trim(), id: uniqueId(h3[1]) })
      continue
    }

    const h2 = line.match(H2)
    if (h2) {
      flushParagraph()
      flushList()
      blocks.push({ kind: 'h2', text: h2[1].trim(), id: uniqueId(h2[1]) })
      continue
    }

    const quote = line.match(QUOTE)
    if (quote) {
      flushParagraph()
      flushList()
      blocks.push({ kind: 'quote', text: quote[1].trim() })
      continue
    }

    const ordered = line.match(ORDERED)
    if (ordered) {
      flushParagraph()
      if (listKind && listKind !== 'ol') flushList()
      listKind = 'ol'
      list.push(ordered[1].trim())
      continue
    }

    const bullet = line.match(BULLET)
    if (bullet) {
      flushParagraph()
      if (listKind && listKind !== 'ul') flushList()
      listKind = 'ul'
      list.push(bullet[1].trim())
      continue
    }

    flushList()
    paragraph.push(line.trim())
  }

  flushParagraph()
  flushList()
  return blocks
}

/** Renders `**bold**` runs as <strong> and leaves everything else as text. */
function renderInline(text: string): React.ReactNode[] {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, idx) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) {
        return (
          <strong key={idx} className="font-bold text-ink-900">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return <span key={idx}>{part}</span>
    })
}

export function BlogPostDetailView({
  slug,
  initialPost,
}: {
  slug: string
  initialPost?: BlogPostData | null
}) {
  const [post, setPost] = useState<BlogPostData | null>(initialPost || null)
  const [loading, setLoading] = useState(!initialPost)
  const [progress, setProgress] = useState(0)
  const articleRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!slug) return
    let active = true
    fetchBlogPostBySlug(slug)
      .then((live) => {
        if (active && live) setPost(live)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  const blocks = useMemo(() => parseMarkdownBlocks(post?.content || ''), [post?.content])

  const contents = useMemo(
    () => blocks.filter((b): b is Extract<Block, { kind: 'h2' }> => b.kind === 'h2'),
    [blocks]
  )

  /**
   * Reading progress — transform only (scaleX), no colour-only state: the
   * percentage and the "reading / finished" label are announced in text.
   */
  useEffect(() => {
    if (!post) return
    let frame = 0

    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = articleRef.current
        if (!el) return
        const scrollable = el.offsetHeight - window.innerHeight
        const scrolled = Math.min(Math.max(window.scrollY - el.offsetTop, 0), Math.max(scrollable, 0))
        setProgress(scrollable > 0 ? Math.round((scrolled / scrollable) * 100) : 100)
      })
    }

    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [post, blocks.length])

  const readPercent = Math.min(100, Math.max(0, progress))

  if (loading && !post) {
    return (
      <div className="flex min-h-screen flex-col surface-paper text-ink-700">
        <Navbar />
        <main id="main" className="flex-1">
          <div className="mx-auto w-full max-w-measure px-5 py-24 sm:px-8">
            <Rule className="mb-8" />
            <p className="t-label">Retrieving article</p>
            <p className="t-editorial mt-4 text-2xl text-ink-900">Loading the full write-up…</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col surface-paper text-ink-700">
        <Navbar />
        <main id="main" className="flex-1">
          <div className="mx-auto w-full max-w-measure px-5 py-24 sm:px-8">
            <Rule className="mb-8" />
            <p className="t-label mb-4 flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
              404 — Not in the index
            </p>
            <h1 className="t-display text-[2rem] sm:text-[2.75rem]">Article not found</h1>
            <p className="t-body mt-5">
              The entry <span className="t-num font-bold text-ink-900">{slug || '—'}</span> is not in
              this volume of the journal. It may have been renamed or unpublished.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
              <Link href="/blog" className="btn btn-ink focus-ring">
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Back to the index
              </Link>
              <ArrowLink href="/case-studies">Read client case studies</ArrowLink>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const related = store.blogPosts
    .filter((p) => p.published && p.slug !== post.slug)
    .slice(0, 3)

  /** Position of this entry inside the journal volume, for the dossier numeral. */
  const entryNumber =
    store.blogPosts.filter((p) => p.published).findIndex((p) => p.slug === post.slug) + 1

  return (
    <div className="flex min-h-screen flex-col surface-paper text-ink-700">
      <Navbar />

      {/* Reading progress: a 2px rail pinned to the viewport base. */}
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={readPercent}
        aria-valuetext={`${readPercent}% of this article read`}
        className="fixed inset-x-0 bottom-0 z-40 h-[2px] border-t border-line surface-paper"
      >
        <div
          className="h-full origin-left bg-signal-deep transition-transform duration-200 ease-editorial"
          style={{ transform: `scaleX(${readPercent / 100})` }}
        />
      </div>

      <main id="main" className="flex-1">
        <article ref={articleRef}>
          {/* ── Article header ───────────────────────────────────────────── */}
          <header className="surface-paper">
            <div className="mx-auto w-full max-w-measure px-5 pb-14 pt-8 sm:px-8 lg:pb-16">
              <Rule className="mb-8" />

              <nav aria-label="Breadcrumb" className="mb-10">
                <Link
                  href="/blog"
                  className="focus-ring group inline-flex items-center gap-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink-500 transition-colors hover:text-ink-900"
                >
                  <ArrowLeft
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:-translate-x-1"
                  />
                  Back to the journal
                </Link>
              </nav>

              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex items-baseline gap-4 lg:col-span-3">
                  <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">
                    {pad(entryNumber > 0 ? entryNumber : 1)}
                  </span>
                  <span className="t-label pt-1">
                    Journal
                    <br />
                    entry
                  </span>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Tag>{post.category}</Tag>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500">
                      <Clock aria-hidden className="h-3.5 w-3.5" />
                      <span className="t-num">{post.readTime}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500">
                      <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                      <span className="t-num">{readPercent}%</span>
                      {readPercent >= 100 ? 'read' : 'read so far'}
                    </span>
                  </div>

                  <h1 className="t-display mt-7 text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem]">
                    {post.h1Heading || post.title}
                  </h1>

                  <p className="t-editorial mt-7 max-w-2xl text-[1.375rem] text-ink-900 sm:text-[1.625rem]">
                    {post.excerpt}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink-900">
                      <User aria-hidden className="h-4 w-4 text-ink-500" />
                      {post.authorName}
                    </span>
                    <span className="text-xs text-ink-500">
                      Published{' '}
                      <time dateTime={toIsoDate(post.createdAt) || undefined} className="t-num font-semibold text-ink-700">
                        {formatLongDate(post.createdAt)}
                      </time>
                    </span>
                    {toIsoDate(post.updatedAt) && toIsoDate(post.updatedAt) !== toIsoDate(post.createdAt) && (
                      <span className="text-xs text-ink-500">
                        Revised{' '}
                        <time dateTime={toIsoDate(post.updatedAt)} className="t-num font-semibold text-ink-700">
                          {formatLongDate(post.updatedAt)}
                        </time>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {post.coverImage && (
                <figure className="mt-10 overflow-hidden border border-line bg-paper-2">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    width={1400}
                    height={780}
                    sizes="(min-width: 1024px) 960px, 94vw"
                    className="h-auto w-full object-cover"
                    priority
                  />
                </figure>
              )}

              {contents.length > 1 && (
                <nav
                  aria-label="In this article"
                  className="mt-14 border-y border-line py-7"
                >
                  <p className="t-label mb-5">In this article</p>
                  <ol className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                    {contents.map((heading, idx) => (
                      <li key={heading.id} className="flex items-baseline gap-3">
                        <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400">
                          {pad(idx + 1)}
                        </span>
                        <a
                          href={`#${heading.id}`}
                          className="focus-ring border-b border-transparent pb-0.5 text-sm font-semibold text-ink-700 transition-colors hover:border-signal-deep hover:text-ink-900"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          </header>

          {/* ── Article body ─────────────────────────────────────────────── */}
          <SectionShell
            index="01"
            label="Full text"
            tone="tint"
            title="Method, evidence, then the checklist"
            lede="Written for practitioners: the framework, the numbers behind it, and what to change on your own stack this quarter."
          >
            <div className="max-w-2xl">
              {blocks.length === 0 ? (
                <p className="t-body whitespace-pre-line">{post.content}</p>
              ) : (
                <>
                  {blocks.map((block, idx) => {
                    switch (block.kind) {
                      case 'h2': {
                        const n = blocks
                          .slice(0, idx + 1)
                          .filter((b) => b.kind === 'h2').length
                        return (
                          <h2
                            key={block.id}
                            id={block.id}
                            className="t-display scroll-mt-28 border-t border-line pt-9 text-[1.5rem] leading-tight sm:text-[1.875rem]"
                          >
                            <span className="t-num mr-3 align-middle text-[0.875rem] font-bold text-ink-400">
                              {pad(n)}
                            </span>
                            {block.text}
                          </h2>
                        )
                      }
                      case 'h3':
                        return (
                          <h3
                            key={block.id}
                            id={block.id}
                            className="scroll-mt-28 pt-8 font-display text-lg font-extrabold leading-snug text-ink-900 sm:text-xl"
                          >
                            {block.text}
                          </h3>
                        )
                      case 'p':
                        return (
                          <p
                            key={`p-${idx}`}
                            className="mt-5 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-ink-700"
                          >
                            {renderInline(block.text)}
                          </p>
                        )
                      case 'quote':
                        return (
                          <blockquote
                            key={`q-${idx}`}
                            className="mt-8 border-l-2 border-signal-deep pl-6"
                          >
                            <p className="t-editorial text-[1.25rem] text-ink-900 sm:text-[1.5rem]">
                              {block.text}
                            </p>
                          </blockquote>
                        )
                      case 'ol':
                        return (
                          <ol key={`ol-${idx}`} className="mt-6 space-y-3.5">
                            {block.items.map((item, i) => (
                              <li key={i} className="flex items-baseline gap-4">
                                <span className="t-num shrink-0 font-display text-[0.75rem] font-bold text-ink-400">
                                  {pad(i + 1)}
                                </span>
                                <span className="max-w-[64ch] text-[1rem] leading-[1.7] text-ink-700">
                                  {renderInline(item)}
                                </span>
                              </li>
                            ))}
                          </ol>
                        )
                      case 'ul':
                        return (
                          <ul key={`ul-${idx}`} className="mt-6 space-y-3.5">
                            {block.items.map((item, i) => (
                              <li key={i} className="flex items-baseline gap-4">
                                <span
                                  aria-hidden
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal-deep"
                                />
                                <span className="max-w-[64ch] text-[1rem] leading-[1.7] text-ink-700">
                                  {renderInline(item)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )
                      default:
                        return null
                    }
                  })}
                </>
              )}
            </div>
          </SectionShell>
        </article>

        {/* ── More from the journal ────────────────────────────────────────── */}
        {related.length > 0 && (
          <SectionShell
            index="02"
            label="Related reading"
            tone="paper"
            title="Continue through the volume"
          >
            <ul className="divide-y divide-line border-y border-line">
              {related.map((item, idx) => (
                <li key={item.slug} className="group">
                  <Link
                    href={getBlogPostHref(item.slug)}
                    className="focus-ring flex items-start gap-5 py-7 transition-colors hover:bg-paper-2 sm:gap-8"
                  >
                    <span className="t-index text-[1.125rem] sm:text-[1.375rem]">{pad(idx + 1)}</span>
                    <span className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-extrabold leading-snug text-ink-900 transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                        {item.title}
                      </h3>
                      <p className="t-body mt-2 text-sm">{item.excerpt}</p>
                      <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500">
                        <span className="t-label">{item.category}</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock aria-hidden className="h-3.5 w-3.5" />
                          <span className="t-num">{item.readTime}</span>
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 h-4 w-4 shrink-0 text-ink-500 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </SectionShell>
        )}

        {/* ── Next step ──────────────────────────────────────────────────── */}
        <SectionShell
          index="03"
          label="Next step"
          tone="tint"
          title="Want this audited on your own site?"
          lede="We run the same checklist against your live property and hand back the prioritised fix list — whether or not you hire us."
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-10">
            <Link href="/contact" className="btn btn-signal focus-ring">
              Book a free 4D growth audit
            </Link>
            <ArrowLink href="/case-studies">See verified client results</ArrowLink>
          </div>
        </SectionShell>
      </main>

      <Footer />
    </div>
  )
}
