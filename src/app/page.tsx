import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroBento } from '@/components/home/HeroBento'
import { KineticMarquee } from '@/components/home/KineticMarquee'
import { ClientTrustStrip } from '@/components/home/ClientTrustStrip'
import { CaseStudyDarkShowcase } from '@/components/home/CaseStudyDarkShowcase'
import { ServicesHoverShowcase } from '@/components/services/ServicesHoverShowcase'
import { BeforeAfterSlider } from '@/components/home/BeforeAfterSlider'
import { AiSearchSpotlight } from '@/components/home/AiSearchSpotlight'
import { AccountableProcess } from '@/components/home/AccountableProcess'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { GrowthAuditCta } from '@/components/home/GrowthAuditCta'
import { OfficeLocation } from '@/components/home/OfficeLocation'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [studies, faqs] = await Promise.all([
    prisma.caseStudy.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),
    prisma.faqItem.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    }),
  ])

  return (
    <div className="min-h-screen flex flex-col bg-[#334155] text-white">
      {/* 1. Top Navbar matching wireframe */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Section (UNTOUCHED as requested: 'dont chnage the hero section') */}
        <HeroBento />

        {/* 3. Services Scroll Ticker */}
        <KineticMarquee />

        {/* 4. Our Clients Details (Google Reviews & Publications & Brand Logos) */}
        <ClientTrustStrip />

        {/* 5. Case Studies */}
        <CaseStudyDarkShowcase studies={studies} />

        {/* 6. Services - Clear & Animated (Hover to Reveal Service Photo) */}
        <ServicesHoverShowcase />

        {/* Interactive Before/After Website Redesign Drag Slider */}
        <BeforeAfterSlider />

        {/* 7. AI Search Spotlight ("When buyers ask ChatGPT or Google AI, be the answer, not a footnote") */}
        <AiSearchSpotlight />

        {/* 8. Accountable Process ("A simple, accountable process — How We Work") */}
        <AccountableProcess />

        {/* 9. Why Choose Us ("Why choose us over the other digital marketing companies in Bangalore?") */}
        <WhyChooseUs />

        {/* 10. Testimonials */}
        <TestimonialsSection />

        {/* 11. FAQs */}
        <FaqAccordion faqs={faqs} />

        {/* 12. CTA ("Ready to grow? Start with a free growth audit.") */}
        <GrowthAuditCta />

        {/* 13. Office Address & Bangalore Location Map */}
        <OfficeLocation />
      </main>

      {/* 14. Footer */}
      <Footer />
    </div>
  )
}
