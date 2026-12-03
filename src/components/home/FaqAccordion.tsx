'use client'

import { useState, useEffect } from 'react'
import { Plus, Minus, HelpCircle } from 'lucide-react'
import { fetchFaqs } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

interface Faq {
  id: string
  question: string
  answer: string
  category: string
}

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const liveFaqs = useStrapiData<Faq[]>(fetchFaqs, faqs)
  const [openId, setOpenId] = useState<string>(faqs[0]?.id || '')

  useEffect(() => {
    if (liveFaqs.length > 0 && !liveFaqs.some((f) => f.id === openId)) {
      setOpenId(liveFaqs[0].id)
    }
  }, [liveFaqs, openId])

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#F3F4F6] border-t border-slate-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Headline */}
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FEDA15] text-[#334155]">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#334155] leading-tight">
            Questions? Everything You Need to Know
          </h2>
          <p className="text-sm text-[#374151] leading-relaxed">
            Get clear, transparent answers about our digital marketing process, technical SEO audits, and connected CMS SEO plugins.
          </p>
        </div>

        {/* Right Accordion List */}
        <div className="lg:col-span-7 space-y-3">
          {liveFaqs.map((faq) => {
            const isOpen = openId === faq.id

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#FEDA15] shadow-md'
                    : 'bg-white/80 border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className={`font-bold text-sm sm:text-base ${isOpen ? 'text-[#334155]' : 'text-[#334155]'}`}>
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'bg-[#FEDA15] text-[#334155] font-black' : 'bg-[#F3F4F6] text-[#374151]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#374151] leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
