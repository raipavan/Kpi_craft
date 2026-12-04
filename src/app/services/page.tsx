import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MServicesPage } from '@/components/mandelo/MServicesPage'
import { store } from '@/lib/data'
import { practiceGroups } from '@/lib/services'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Services — five practices, one accountable growth pod',
  description:
    'SEO, digital marketing, brand performance, social media and consulting — connected into one growth system by KPI Kraft.',
}

/** Static fallback so the page is fully populated before Strapi answers. */
const allServices = store.services.filter((s) => s.published).sort((a, b) => a.order - b.order)
const faqs = store.faqs.filter((f) => f.published).sort((a, b) => a.order - b.order)

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-mandelo-cream text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <MServicesPage services={allServices} groups={practiceGroups()} faqs={faqs} />
      </main>
      <Footer />
    </div>
  )
}
