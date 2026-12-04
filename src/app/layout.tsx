import type { Metadata } from 'next'
import './globals.css'
import { ConnectedSeoHead } from '@/components/seo/ConnectedSeoHead'
import { getSiteSettings } from '@/lib/seo/metadata'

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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Unbounded:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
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
      </body>
    </html>
  )
}
