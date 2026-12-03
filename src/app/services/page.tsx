'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServicesInteractivePage } from '@/components/services/ServicesInteractivePage'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { store } from '@/lib/data'

/**
 * Static fallback shipped at module scope: the page renders fully populated
 * before (and without) a Strapi server. src/lib/strapi.ts re-applies the same
 * fallbacks client-side, so hydration never blanks the page.
 */
const allServices = store.services.filter((s) => s.published).sort((a, b) => a.order - b.order)
const faqs = store.faqs.filter((f) => f.published).sort((a, b) => a.order - b.order)

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('')

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <ServicesInteractivePage
          services={allServices}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        <FaqAccordion faqs={faqs} />
      </main>
      <Footer />
    </div>
  )
}
