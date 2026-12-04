import type { Metadata } from 'next'
import './globals.css'
import './mandelo.css'
import { ConnectedSeoHead } from '@/components/seo/ConnectedSeoHead'
import { getSiteSettings } from '@/lib/seo/metadata'
import { MPreloader } from '@/components/mandelo/MPreloader'
import { MCursor } from '@/components/mandelo/MCursor'
import { MPageTransition } from '@/components/mandelo/MPageTransition'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://kpikraft.com'

  return {
    title: {
      default: `${settings.agencyName} | Design. Develop. Dominate the Digital Space.`,
      template: `%s | ${settings.agencyName}`,
    },
    description: settings.tagline,
    metadataBase: new URL(appUrl),
    icons: {
      icon: '/images/logo.png',
      shortcut: '/images/logo.png',
      apple: '/images/logo.png',
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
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
