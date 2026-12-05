'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { fetchGlobalSettings, FALLBACK_GLOBAL_SETTINGS } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

const SERVICE_LINKS = [
  { label: 'SEO & AI search', href: '/services/seo' },
  { label: 'Digital marketing', href: '/services/digital-marketing' },
  { label: 'Brand performance', href: '/services/brand-performance' },
  { label: 'Social media', href: '/services/social-media-marketing' },
  { label: 'Consulting', href: '/services/consulting' },
  { label: 'All services', href: '/services' },
]

const COMPANY_LINKS = [
  { label: 'About us', href: '/#about' },
  { label: 'Selected work', href: '/case-studies' },
  { label: 'Journal', href: '/blog' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]

const PROOF = [
  { value: '120+', label: 'Verified Google reviews' },
  { value: '4.9/5', label: 'Average client rating' },
  { value: '48', label: 'Growth capabilities' },
]

export function MFooter({ studioPhotoUrl }: { studioPhotoUrl?: string } = {}) {
  const liveSettings = useStrapiData(fetchGlobalSettings, FALLBACK_GLOBAL_SETTINGS)
  const resolvedStudioPhoto =
    studioPhotoUrl || liveSettings.footerStudioPhoto || liveSettings.studioPhoto || '/images/hero-studio.jpg'
  return (
    <footer className="mk-footer" id="footer">
      <div className="mk-container mk-footer-cta">
        <div className="mk-footer-cta-grid">
          <div>
            <span className="mk-eyebrow">Start a project</span>
            <h2 className="mk-display mk-footer-title mt-5">
              Let&apos;s work <span className="mk-serif">together.</span>
            </h2>

            <p className="mk-footer-lede">
              Deploy a dedicated senior growth pod to re-engineer your search rankings, conversion
              rates and paid acquisition pipeline.
            </p>

            <div className="mk-footer-contact">
              <Link href="/contact">Schedule an introduction</Link>
              <a href="mailto:info@kpikraft.com">info@kpikraft.com</a>
              <a href="tel:+918049203810">+91 9110409979</a>
            </div>

            <Link href="/contact" className="btn btn-ink mt-8">
              Start the conversation
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="mk-footer-proof">
            <span className="mk-eyebrow">Why clients stay</span>
            <dl>
              {PROOF.map((item) => (
                <div key={item.label}>
                  <dd className="mk-display">{item.value}</dd>
                  <dt>{item.label}</dt>
                </div>
              ))}
            </dl>
            <p>
              Design. Develop. Dominate the digital space — measured against revenue, not vanity
              metrics.
            </p>
          </div>
        </div>
      </div>

      <div className="mk-container mk-footer-main">
        <div className="mk-footer-brand-row">
          <div>
            <div className="mk-footer-logo">kpi kraft</div>
            <p className="mk-footer-tagline">Design. Develop. Dominate the Digital Space.</p>
          </div>
          <div className="mk-footer-socials">
            <a href="#" target="_blank" rel="noopener noreferrer">
              Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              X / Twitter <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mk-footer-cols">
          <div className="mk-footer-col">
            <h3>Services</h3>
            <ul>
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mk-footer-col">
            <h3>Company</h3>
            <ul>
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mk-footer-col">
            <h3>Get in touch</h3>
            <ul>
              <li>
                <a href="mailto:info@kpikraft.com">info@kpikraft.com</a>
              </li>
              <li>
                <a href="tel:+918049203810">+91 9110409979</a>
              </li>
              <li>
                <a href="tel:+15553829012"></a>
              </li>
              <li>
                <span>8th main, 13 th  A Cross, Judical Layout, GKVK Post Bengaluru - 560065</span>
              </li>
            </ul>
          </div>

          <div className="mk-footer-office">
            <Image
              src={resolvedStudioPhoto}
              alt="The KPI Kraft growth studio"
              width={1376}
              height={768}
              sizes="(min-width: 860px) 20vw, 92vw"
            />
            <div>
              <strong>KPI Kraft Growth Studio</strong>
              <span>8th main, 13 th  A Cross, Judical Layout, GKVK Post Bengaluru - 560065</span>
            </div>
          </div>
        </div>

        <div className="mk-footer-bottom">
          <span>© {new Date().getFullYear()} KPI Kraft. All rights reserved.</span>
          <span>Digital made human · Bengaluru &amp; San Francisco</span>
        </div>
      </div>
    </footer>
  )
}
