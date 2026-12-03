'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import { submitContactMessage } from '@/lib/strapi'
import { practiceGroups, serviceHref } from '@/lib/services'

type Status = 'idle' | 'submitting' | 'success' | 'error'

/** Derived once: the full nested services directory, mirrored from the data layer. */
const PRACTICE_DIRECTORY = practiceGroups()

const SITEMAP: { label: string; href: string }[] = [
  { label: 'All services', href: '/services' },
  { label: 'SEO', href: '/services/seo' },
  { label: 'Digital marketing', href: '/services/digital-marketing' },
  { label: 'Brand performance', href: '/services/brand-performance' },
  { label: 'Social media', href: '/services/social-media-marketing' },
  { label: 'Consulting', href: '/services/consulting' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const fieldClass =
  'focus-ring-dark w-full border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder:text-white/55 transition-colors hover:border-white/40 focus:border-signal'

const labelClass = 't-label mb-1 block'

export function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const { savedToStrapi } = await submitContactMessage({
        name: formData.name,
        email:
          formData.email ||
          `${formData.phone.replace(/\D/g, '') || 'lead'}@workshop.kpicraft.agency`,
        phone: formData.phone,
        company: formData.phone ? `Phone: ${formData.phone}` : 'Why? Workshop Inquiry',
        websiteUrl: 'https://kpicraft.agency/workshop',
        service: 'Why? Workshop & 4D Pitch',
        budget: '$5,000 - $10,000/mo',
        message: formData.message || 'Requested Why? Workshop collaboration from footer.',
        source: 'footer-workshop',
      })
      setStatus(savedToStrapi ? 'success' : 'error')
      if (savedToStrapi) setFormData({ name: '', email: '', phone: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer className="bg-ink-900 text-white">
      <div className="mx-auto w-full max-w-measure px-5 pb-10 pt-20 sm:px-8 lg:pt-24">
        <div className="flex items-end justify-between gap-6 border-b border-white/15 pb-8">
          <h2 className="t-display text-[2rem] uppercase text-white sm:text-[3.25rem]">
            Let&apos;s collaborate
          </h2>
          <Link
            href="/contact"
            aria-label="Start a collaboration with KPI Kraft"
            className="focus-ring-dark group flex h-14 w-14 shrink-0 items-center justify-center border border-white/25 transition-colors hover:border-signal hover:bg-signal hover:text-ink-900"
          >
            <ArrowUpRight className="h-6 w-6 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div id="form" className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="t-label text-white/60">4D strategy session</span>
            <h3 className="t-display mt-5 text-[1.75rem] text-white sm:text-[2.25rem]">
              Not sure what you need?{' '}
              <span className="t-editorial text-signal">Start with the Why? Workshop.</span>
            </h3>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60">
              One 45-minute diagnostic. Our principal SEO and conversion architects audit your live
              search footprint, ad account waste and UI bottlenecks — then hand you the prioritised
              fix list, whether or not you hire us.
            </p>

            <dl className="mt-10 grid gap-px overflow-hidden border border-white/15 sm:grid-cols-3">
              {[
                ['Email', 'growth@kpicraft.agency'],
                ['Phone', '+1 (555) 382-9012'],
                ['Studios', 'SF · London · Bengaluru'],
              ].map(([term, value]) => (
                <div key={term} className="bg-white/[0.03] px-4 py-5">
                  <dt className="t-label text-white/60">{term}</dt>
                  <dd className="mt-2 text-sm font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-12">
            <div aria-live="polite">
              {status === 'success' && (
                <div className="border-l-2 border-signal py-4">
                  <h4 className="font-display text-base font-bold text-white">
                    Workshop request logged
                  </h4>
                  <p className="mt-2 text-sm text-white/60">
                    Synced to the KPI Kraft leads inbox. Expect a reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="focus-ring-dark mt-4 inline-flex items-center gap-2 border-b border-white/25 pb-1 font-display text-xs font-bold uppercase tracking-[0.08em] text-white hover:border-signal"
                  >
                    Send another
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {status === 'error' && (
                <div className="border-l-2 border-signal-deep py-4">
                  <h4 className="font-display text-base font-bold text-white">
                    Couldn&apos;t reach the CMS
                  </h4>
                  <p className="mt-2 text-sm text-white/60">
                    Your details are still here. Retry below, or email{' '}
                    <a
                      href="mailto:growth@kpicraft.agency"
                      className="focus-ring-dark underline decoration-signal underline-offset-4 text-white"
                    >
                      growth@kpicraft.agency
                    </a>
                    .
                  </p>
                </div>
              )}
            </div>

            {status !== 'success' && (
              <form onSubmit={handleSubmit} className={status === 'error' ? 'mt-8 space-y-6' : 'space-y-6'}>
                <div>
                  <label className={labelClass} htmlFor="footer-name">
                    Name
                  </label>
                  <input
                    id="footer-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={fieldClass}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="footer-email">
                    Business email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={fieldClass}
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="footer-phone">
                    Phone <span className="normal-case tracking-normal text-white/60">(optional)</span>
                  </label>
                  <input
                    id="footer-phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={fieldClass}
                    placeholder="+91 00000 00000"
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="footer-message">
                    What are you trying to fix?
                  </label>
                  <textarea
                    id="footer-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={fieldClass}
                    placeholder="Traffic flat, CAC climbing, new market…"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn-signal focus-ring-dark w-full disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Sending…' : 'Request the workshop'}
                </button>
              </form>
            )}
          </div>
        </div>

        <nav aria-label="Service directory" className="mt-14 border-t border-white/15 pt-12">
          <h3 className="t-label mb-7 text-white/60">Capabilities by practice</h3>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PRACTICE_DIRECTORY.map((group) => (
              <div key={group.slug} className="min-w-0">
                <Link
                  href={group.href}
                  className="focus-ring-dark group flex items-baseline gap-2 border-b border-white/25 pb-2.5 font-display text-xs font-extrabold uppercase tracking-[0.08em] text-white transition-colors hover:text-signal"
                >
                  <span className="t-num text-[0.625rem] text-white/55 transition-colors group-hover:text-signal">
                    {group.num}
                  </span>
                  {group.category}
                </Link>
                <ul className="mt-1">
                  {group.services.map((service) => (
                    <li key={service.slug} className="border-b border-white/10">
                      <Link
                        href={serviceHref(service)}
                        className="focus-ring-dark block py-2.5 text-[0.8125rem] leading-snug text-white/65 transition-colors hover:text-white"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="grid gap-10 border-t border-white/15 pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="focus-ring-dark group inline-flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt=""
                width={26}
                height={26}
                className="object-contain"
              />
              <span className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-white">
                KPI Kraft
              </span>
            </Link>
            <address className="mt-5 max-w-xs text-sm not-italic leading-relaxed text-white/55">
              KPI Kraft Digital Growth Studio. San Francisco, London and Bengaluru.
            </address>
          </div>

          <nav aria-label="Footer" className="md:col-span-7">
            <h3 className="t-label mb-5 text-white/60">Sitemap</h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-0 sm:grid-cols-3">
              {SITEMAP.map((item) => (
                <li key={item.label + item.href} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    className="focus-ring-dark group flex items-center justify-between py-2.5 text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {item.label}
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>©2026 KPI Kraft. Strategic digital marketing.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="focus-ring-dark group inline-flex items-center gap-2 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white/65 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
