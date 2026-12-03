import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Bricolage_Grotesque, Instrument_Serif, Unbounded } from 'next/font/google'
import './globals.css'
import { ConnectedSeoHead } from '@/components/seo/ConnectedSeoHead'
import { getSiteSettings } from '@/lib/seo/metadata'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-digikit',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    title: {
      default: `${settings.agencyName} | Design. Develop. Dominate the Digital Space.`,
      template: `%s | ${settings.agencyName}`,
    },
    description: settings.tagline,
    metadataBase: new URL('http://localhost:3000'),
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
    <html lang="en" className={`${jakarta.variable} ${bricolage.variable} ${instrumentSerif.variable} ${unbounded.variable} scroll-smooth`}>
      <head>
        <ConnectedSeoHead />
      </head>
      <body className="bg-white text-[#334155] min-h-screen selection:bg-[#FEDA15] selection:text-[#334155] font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
