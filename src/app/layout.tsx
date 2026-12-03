import type { Metadata } from 'next'
import './globals.css'
import { ConnectedSeoHead } from '@/components/seo/ConnectedSeoHead'
import { getSiteSettings } from '@/lib/seo/metadata'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://kpicraft.agency'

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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Unbounded:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
        <ConnectedSeoHead />
      </head>
      <body className="bg-white text-[#334155] min-h-screen selection:bg-[#FEDA15] selection:text-[#334155] font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
