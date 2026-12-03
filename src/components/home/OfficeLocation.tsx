'use client'

import Link from 'next/link'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SectionShell } from '@/components/ui/SectionShell'

const QUICK_LINKS = [
  { label: 'About Us', href: '/#about' },
  { label: 'Expertise', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
]

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.583597813589!2d77.62534567584168!3d12.934484915694297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae144365313a77%3A0x6b8030cfd6871032!2sKoramangala%201st%20Block%2C%20Koramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'

const linkRow =
  'focus-ring border-b-2 border-transparent pb-0.5 text-ink-900 transition-colors duration-300 ease-editorial hover:border-signal-deep'

export function OfficeLocation() {
  return (
    <SectionShell
      index="11"
      label="The studio"
      tone="paper"
      title={
        <>
          Visit our digital marketing agency{' '}
          <span className="t-editorial">in Bangalore</span>
        </>
      }
      lede="Meet our principal SEO and CRO architects for coffee and a hands-on growth diagnostic session."
      aside={
        <nav aria-label="Explore KPI Kraft">
          <p className="t-label mb-3">While you are here</p>
          <ul className="flex flex-wrap gap-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="focus-ring group inline-flex items-center gap-1.5 border border-line-strong px-3 py-2 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500 transition-colors duration-300 ease-editorial hover:border-ink-900 hover:text-ink-900"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      }
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Contact ledger — hairline rows, no cards. */}
        <div className="lg:col-span-5">
          <dl className="divide-y divide-line border-y border-line">
            <div className="py-5">
              <dt className="t-label mb-2 flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-ink-500" aria-hidden />
                Studio address
              </dt>
              <dd className="text-sm leading-relaxed text-ink-700">
                <address className="not-italic">
                  <span className="font-display block text-sm font-bold text-ink-900">
                    KPI Kraft Digital Growth Studio
                  </span>
                  Service Rd, 1st Block Koramangala, Bengaluru, Karnataka 560034
                </address>
              </dd>
            </div>

            <div className="py-5">
              <dt className="t-label mb-2 flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-ink-500" aria-hidden />
                Phone
              </dt>
              <dd className="t-num text-sm text-ink-700">
                <a href="tel:+918049203810" className={linkRow}>
                  +91 (80) 4920-3810
                </a>
                <span className="px-2 text-ink-400" aria-hidden>
                  ·
                </span>
                <a href="tel:+15553829012" className={linkRow}>
                  +1 (555) 382-9012
                </a>
              </dd>
            </div>

            <div className="py-5">
              <dt className="t-label mb-2 flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-ink-500" aria-hidden />
                Email
              </dt>
              <dd className="text-sm text-ink-700">
                <a href="mailto:growth@kpicraft.agency" className={linkRow}>
                  growth@kpicraft.agency
                </a>
              </dd>
            </div>

            <div className="py-5">
              <dt className="t-label mb-2 flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-ink-500" aria-hidden />
                Studio hours
              </dt>
              <dd className="t-num text-sm text-ink-700">Mon – Fri: 9:00 AM – 7:00 PM IST</dd>
            </div>
          </dl>
        </div>

        {/* Map embed — preserved, titled, framed by a single hairline. */}
        <div className="lg:col-span-7">
          <figure className="border border-line-strong bg-paper">
            <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
              <iframe
                src={MAP_EMBED_SRC}
                title="KPI Kraft Bangalore office location map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
              <span className="inline-flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500">
                <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                Bengaluru Tech Hub · Visitors welcome
              </span>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-400">
                Koramangala 1st Block
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </SectionShell>
  )
}
