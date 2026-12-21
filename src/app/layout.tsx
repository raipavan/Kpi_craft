import type { Metadata } from 'next'
import './globals.css'
import './mandelo.css'
import { ConnectedSeoHead } from '@/components/seo/ConnectedSeoHead'
import { getSiteSettings } from '@/lib/seo/metadata'
import { fetchGlobalSettings } from '@/lib/strapi'
import { MPreloader } from '@/components/mandelo/MPreloader'
import { MCursor } from '@/components/mandelo/MCursor'
import { MPageTransition } from '@/components/mandelo/MPageTransition'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [fallbackSettings, liveSettings] = await Promise.all([
    getSiteSettings(),
    fetchGlobalSettings(),
  ])
  const agencyName = liveSettings.agencyName || fallbackSettings.agencyName
  const description = liveSettings.defaultSeoDescription || liveSettings.tagline || fallbackSettings.tagline
  const appUrl = liveSettings.siteUrl || process.env.NEXT_PUBLIC_APP_URL || 'https://kpikraft.com'
  const template = (liveSettings.titleTemplate || '%s | KPI Kraft').includes('%s')
    ? liveSettings.titleTemplate
    : `%s | ${agencyName}`
  const defaultSeo = liveSettings.seo
  const ogImage = defaultSeo?.ogImage || liveSettings.defaultOgImage || '/images/hero-studio.jpg'

  return {
    title: {
      default: defaultSeo?.seoTitle || `${agencyName} | Design. Develop. Dominate the Digital Space.`,
      template,
    },
    description: defaultSeo?.seoDescription || description,
    keywords: [defaultSeo?.focusKeyword, defaultSeo?.secondaryKeywords].filter(Boolean).join(', ') || undefined,
    metadataBase: new URL(appUrl),
    icons: {
      icon: liveSettings.brandLogo || '/images/logo.png',
      shortcut: liveSettings.brandLogo || '/images/logo.png',
      apple: liveSettings.brandLogo || '/images/logo.png',
    },
    robots:
      defaultSeo?.noIndex || defaultSeo?.noFollow
        ? { index: !defaultSeo.noIndex, follow: !defaultSeo.noFollow }
        : { index: true, follow: true },
    openGraph: {
      title: defaultSeo?.ogTitle || defaultSeo?.seoTitle || `${agencyName} | Design. Develop. Dominate the Digital Space.`,
      description: defaultSeo?.ogDescription || defaultSeo?.seoDescription || description,
      type: 'website',
      siteName: agencyName,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: defaultSeo?.twitterCard || 'summary_large_image',
      title: defaultSeo?.ogTitle || defaultSeo?.seoTitle || `${agencyName} | Design. Develop. Dominate the Digital Space.`,
      description: defaultSeo?.ogDescription || defaultSeo?.seoDescription || description,
      images: ogImage ? [ogImage] : undefined,
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const liveSettings = await fetchGlobalSettings()
  const orgSchema = liveSettings.organizationSchema || {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: liveSettings.agencyName || 'KPI Kraft',
    url: liveSettings.siteUrl || 'https://kpikraft.com',
    email: liveSettings.contactEmail || 'info@kpikraft.com',
    sameAs: liveSettings.socialLinks && liveSettings.socialLinks.length > 0 ? liveSettings.socialLinks : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: liveSettings.address || '8th main, 13 th A Cross, Judical Layout, GKVK Post',
      addressLocality: 'Bengaluru',
      postalCode: '560065',
      addressCountry: 'IN',
    },
  }

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-58C5JWQD" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());`,
          }}
        />
        <link rel="preload" href="/mandelo/fonts/SundryCondensed_Bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/mandelo/fonts/StackSansText_Light.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/mandelo/fonts/RecklessStandardM_Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <ConnectedSeoHead />
        {/* Scroll reveals start hidden; without this they would stay hidden if
            hydration fails or scripting is off, leaving a blank page. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-screen bg-paper font-sans text-ink-900 antialiased selection:bg-signal selection:text-ink-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-none focus:border focus:border-ink-900 focus:bg-paper focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:text-ink-900"
        >
          Skip to content
        </a>
        {children}
        <MPreloader />
        <MCursor />
        <MPageTransition />
      </body>
    </html>
  )
}
