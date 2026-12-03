import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServicesInteractivePage } from '@/components/services/ServicesInteractivePage'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function ServicesPage() {
  const [services, faqs] = await Promise.all([
    prisma.service.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    }),
    prisma.faqItem.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    }),
  ])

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
