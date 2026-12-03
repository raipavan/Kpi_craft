import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowLink, Rule } from '@/components/ui/SectionShell'
import { practiceGroups } from '@/lib/services'

const ROUTES = [
  { label: 'All services', href: '/services' },
  { label: 'Selected work', href: '/case-studies' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-measure px-5 py-20 sm:px-8 lg:py-28">
          <Rule className="mb-10" />
          <div className="flex items-baseline gap-4">
            <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">404</span>
            <span className="t-label pt-1">Not in the index</span>
          </div>
          <span aria-hidden className="rule-draw mt-6 block h-[2px] w-16 origin-left bg-signal" />

          <h1 className="t-display mt-8 text-[2.25rem] leading-[1.02] sm:text-[3.25rem]">
            This page has been moved, unpublished{' '}
            <span className="t-editorial text-ink-500">or never existed.</span>
          </h1>

          <p className="t-body mt-6 max-w-xl">
            Nothing is broken on your end — the address simply does not resolve to a published entry.
            Start from a practice below, or take the short route to a growth audit.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link href="/contact" className="btn btn-ink focus-ring">
              <span>Book a 4D growth audit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ArrowLink href="/">Back to the homepage</ArrowLink>
          </div>

          <nav aria-label="Practices" className="mt-16 border-t border-line pt-8">
            <span className="t-label">Practices</span>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {practiceGroups().map((group) => (
                <li key={group.slug} className="border-b border-line">
                  <Link
                    href={group.href}
                    className="focus-ring group flex items-baseline gap-3 py-3.5"
                  >
                    <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400 transition-colors group-hover:text-ink-900">
                      {group.num}
                    </span>
                    <span className="flex-1 font-display text-sm font-bold text-ink-700 transition-colors group-hover:text-ink-900">
                      {group.category}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform duration-300 ease-editorial group-hover:translate-x-1 group-hover:text-ink-900" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Other pages" className="mt-12">
            <span className="t-label">Elsewhere</span>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="focus-ring text-sm text-ink-500 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink-900 hover:decoration-signal-deep"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  )
}
