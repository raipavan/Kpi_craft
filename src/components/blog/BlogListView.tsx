'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowLink, Rule, SectionShell, Tag } from '@/components/ui/SectionShell'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import { store } from '@/lib/data'
import {
  fetchBlogPosts,
  getCustomPageSections,
  type PageSeoData,
} from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { ArrowUpRight, Clock } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const INITIAL_POSTS = store.blogPosts.filter((p) => p.published)

function getBlogPostHref(slug: string) {
  return `/blog/${encodeURIComponent(slug)}`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function toIsoDate(value: Date | string | undefined): string {
  const date = value instanceof Date ? value : new Date(String(value ?? ''))
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

function formatLongDate(value: Date | string | undefined): string {
  const iso = toIsoDate(value)
  if (!iso) return 'Current volume'
  const [year, month, day] = iso.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

function readMinutes(readTime: string): number {
  return Number.parseInt(readTime, 10) || 0
}

const pad = (n: number) => String(n).padStart(2, '0')

export function BlogListView({
  h1Override,
  pageContent,
}: {
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const posts = useStrapiData(fetchBlogPosts, INITIAL_POSTS)
  const hero = pageContent?.hero
  const extraSections = getCustomPageSections(pageContent?.sections, [])

  const categories = Array.from(new Set(posts.map((p) => p.category)))
  const totalMinutes = posts.reduce((sum, p) => sum + readMinutes(p.readTime), 0)

  const stats = [
    { label: 'Entries', value: pad(posts.length) },
    { label: 'Practice areas', value: pad(categories.length) },
    { label: 'Reading time', value: `${totalMinutes} min` },
    { label: 'Last filed', value: formatLongDate(posts[0]?.createdAt) },
  ]

  const crossLinks = [
    {
      title: 'Case studies',
      href: '/case-studies',
      copy: 'The same methods, measured: verified client deltas across search, paid and product design.',
    },
    {
      title: 'SEO practice area',
      href: '/services/seo',
      copy: 'Technical SEO, AI Overviews (GEO) and local authority programmes we run end to end.',
    },
    {
      title: 'Growth pricing',
      href: '/pricing',
      copy: 'How the work is packaged, staffed and billed — with the deliverables listed per tier.',
    },
  ]

  return (
    <div className="flex min-h-screen flex-col surface-paper text-ink-700">
      <Navbar />

      <main id="main" className="flex-1">
        <header className="surface-paper">
          <div className="mx-auto w-full max-w-measure px-5 pb-16 pt-8 sm:px-8 lg:pb-20">
            <Rule className="mb-10" />

            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex items-baseline gap-4 lg:col-span-3">
                <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">
                  {pad(posts.length)}
                </span>
                <span className="t-label pt-1">
                  Journal
                  <br />
                  Volume one
                </span>
              </div>

              <div className="lg:col-span-9">
                <p className="t-label mb-6 flex items-center gap-2.5">
                  <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                  {hero?.eyebrow || 'Agency playbooks & research'}
                </p>

                <h1 className="t-display text-[2.25rem] sm:text-[3.25rem] lg:text-[3.75rem]">
                  {h1Override || hero?.headline || 'Search & growth insights, written as engineering notes.'}
                </h1>

                <p className="t-editorial mt-7 max-w-2xl text-[1.375rem] text-ink-900 sm:text-[1.625rem]">
                  {hero?.subheadline || 'Documented method beats opinion — every entry ends in a number you can audit.'}
                </p>

                <p className="t-body mt-6 text-[1.0625rem]">
                  {hero?.supportingText ||
                    'Tactical write-ups on Google AI Overviews, bento interface psychology, server-side CAPI attribution and technical SEO architecture for Next.js applications. No gated PDFs: the framework is the post.'}
                </p>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 border-t border-line pt-6 sm:grid-cols-4">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-1.5 pb-2 ${
                    idx > 0 ? 'sm:border-l sm:border-line sm:pl-6' : ''
                  }`}
                >
                  <dt className="t-label">{stat.label}</dt>
                  <dd className="t-num font-display text-base font-extrabold text-ink-900 sm:text-lg">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
              <ArrowLink href="/case-studies">See the verified results</ArrowLink>
              <span className="text-xs leading-relaxed text-ink-500">
                Written by the same strategists who run the accounts.
              </span>
            </div>
          </div>
        </header>

        <SectionShell
          index="01"
          label="The index"
          tone="tint"
          title="Entries in this volume"
          lede="Newest first. Each row opens the full write-up — the framework, the evidence, and the checklist you can run on your own stack."
        >
          <ol className="divide-y divide-line border-y border-line">
            {posts.map((post, idx) => {
              const href = getBlogPostHref(post.slug)
              const iso = toIsoDate(post.createdAt)

              return (
                <li key={post.slug} className="group relative">
                  <Link
                    href={href}
                    className="focus-ring block px-0 py-8 transition-colors hover:bg-paper sm:px-4 sm:py-10"
                    aria-label={`Read article: ${post.title}`}
                  >
                    <div className="grid gap-4 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <div className="flex items-baseline gap-3 sm:col-span-1">
                        <span className="t-index text-[1.125rem] sm:text-[1.375rem]">{pad(idx + 1)}</span>
                        <span
                          aria-hidden
                          className="hidden h-px w-5 origin-left bg-line-strong transition-all duration-300 ease-editorial group-hover:w-9 group-hover:bg-signal-deep sm:block"
                        />
                      </div>

                      <div className="sm:col-span-8">
                        {post.coverImage && (
                          <div className="mb-5 aspect-[16/9] max-w-md overflow-hidden border border-line bg-paper-2">
                            <Image
                              src={post.coverImage}
                              alt=""
                              width={720}
                              height={405}
                              sizes="(min-width: 768px) 420px, 92vw"
                              className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                            />
                          </div>
                        )}
                        <h3 className="t-display text-xl leading-snug transition-transform duration-300 ease-editorial group-hover:translate-x-1 sm:text-[1.625rem]">
                          {post.title}
                        </h3>

                        <p className="t-body mt-3 text-[0.9375rem]">{post.excerpt}</p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                          <Tag>{post.category}</Tag>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500">
                            <Clock aria-hidden className="h-3.5 w-3.5" />
                            <span className="t-num">{post.readTime}</span>
                          </span>
                          <span className="text-xs text-ink-500">
                            By{' '}
                            <span className="font-bold text-ink-700">{post.authorName}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                        <time
                          dateTime={iso || undefined}
                          className="t-num text-xs font-semibold uppercase tracking-[0.12em] text-ink-500"
                        >
                          {formatLongDate(post.createdAt)}
                        </time>
                        <ArrowUpRight
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-ink-900 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
        </SectionShell>

        <SectionShell
          index="02"
          label="Keep reading"
          tone="paper"
          title="From the journal to the ledger"
          lede="The research below is the same research we bill on. Start with a client record, or put the audit on your own site."
        >
          <ul className="divide-y divide-line border-y border-line">
            {crossLinks.map((link, idx) => (
              <li key={link.href} className="group">
                <Link
                  href={link.href}
                  className="focus-ring flex items-start gap-5 py-7 transition-colors hover:bg-paper-2 sm:gap-8"
                >
                  <span className="t-index text-[1.125rem] sm:text-[1.375rem]">{pad(idx + 1)}</span>
                  <span className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-extrabold text-ink-900 sm:text-xl">
                      {link.title}
                    </h3>
                    <p className="t-body mt-2 text-sm">{link.copy}</p>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 h-4 w-4 shrink-0 text-ink-500 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-10">
            <Link href="/contact" className="btn btn-signal focus-ring">
              Book a free 4D growth audit
            </Link>
            <ArrowLink href="/blog/google-ai-overviews-seo-playbook">Start with the AI Overview playbook</ArrowLink>
          </div>
        </SectionShell>
        <PageCustomSections blocks={extraSections} />
      </main>

      <Footer />
    </div>
  )
}
