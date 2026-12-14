'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServicesInteractivePage } from '@/components/services/ServicesInteractivePage'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import type { FaqItemData, ServiceData } from '@/lib/data'
import { getCustomPageSections, type PageSeoData } from '@/lib/strapi'

export function CategoryServicesView({
  initialCategory,
  services,
  faqs,
  h1Override,
  pageContent,
}: {
  initialCategory: string
  services: ServiceData[]
  faqs: FaqItemData[]
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const extraSections = getCustomPageSections(pageContent?.sections, [])

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <ServicesInteractivePage
          services={services}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          h1Override={h1Override}
          pageContent={pageContent}
        />
        <PageCustomSections blocks={extraSections} />
        <FaqAccordion faqs={faqs} />
      </main>
      <Footer />
    </div>
  )
}
