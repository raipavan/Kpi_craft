import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MHero } from '@/components/home/MHero'
import { MIntro } from '@/components/home/MIntro'
import { MWork } from '@/components/home/MWork'
import { MMethodology } from '@/components/home/MMethodology'
import { MTechnology } from '@/components/home/MTechnology'
import { MAiSearch } from '@/components/home/MAiSearch'
import { MWhyKpi } from '@/components/home/MWhyKpi'
import { MVoice } from '@/components/home/MVoice'
import { MClients } from '@/components/home/MClients'
import { MFaq } from '@/components/mandelo/MFaq'
import { store } from '@/lib/data'
import { fetchCaseStudies } from '@/lib/strapi'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const allStudies = await fetchCaseStudies()
  const studies = allStudies.slice(0, 6)
  const faqs = store.faqs.filter((faq) => faq.published).sort((a, b) => a.order - b.order)

  return (
    <div className="min-h-screen bg-mandelo-cream text-ink-700 antialiased">
      <Navbar />

      <main id="main">
        <MHero studies={studies} />
        <MIntro />
        <MWork studies={studies} />
        <MMethodology />
        <MTechnology />
        <MAiSearch />
        <MWhyKpi />
        <MVoice />
        <MClients studies={studies} />
        <MFaq faqs={faqs} />
      </main>

      <Footer />
    </div>
  )
}
