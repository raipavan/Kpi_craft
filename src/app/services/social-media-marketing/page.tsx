'use client'

import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServicesInteractivePage } from '@/components/services/ServicesInteractivePage'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { store } from '@/lib/data'

const allServices = store.services.filter((s) => s.published).sort((a, b) => a.order - b.order)
const faqs = store.faqs.filter((f) => f.published).sort((a, b) => a.order - b.order)

export default function SocialMediaMarketingPage() {
  const [selectedCategory, setSelectedCategory] = useState('Social Media Marketing')

  return (
    <div className="min-h-screen flex flex-col bg-[#334155] text-white">
      <Navbar />
      <main className="flex-1">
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
