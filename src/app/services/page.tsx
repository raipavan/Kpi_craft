import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServicesInteractivePage } from '@/components/services/ServicesInteractivePage'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { store } from '@/lib/data'

export default function ServicesPage() {
  const services = store.services.filter((s) => s.published).sort((a, b) => a.order - b.order)
  const faqs = store.faqs.filter((f) => f.published).sort((a, b) => a.order - b.order)

  return (
    <div className="min-h-screen flex flex-col bg-[#334155] text-white">
      <Navbar />
      <main className="flex-1">
        <ServicesInteractivePage services={services} />
        <FaqAccordion faqs={faqs} />
      </main>
      <Footer />
    </div>
  )
}
