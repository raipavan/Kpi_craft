'use client'

import { useEffect, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { fetchFaqs } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { ArrowLink, SectionShell } from '@/components/ui/SectionShell'

interface Faq {
  id: string
  question: string
  answer: string
  category: string
}

export function FaqAccordion({
  faqs,
  index = '04',
  tone = 'tint',
}: {
  faqs: Faq[]
  /** Dossier number of this section within its own page — home and /services/* differ. */
  index?: string
  tone?: 'paper' | 'tint'
}) {
  const liveFaqs = useStrapiData<Faq[]>(fetchFaqs, faqs)
  const [openId, setOpenId] = useState<string>(faqs[0]?.id || '')

  useEffect(() => {
    if (liveFaqs.length > 0 && !liveFaqs.some((f) => f.id === openId)) {
      setOpenId(liveFaqs[0].id)
    }
  }, [liveFaqs, openId])

  return (
    <SectionShell
      index={index}
      label="Questions"
      tone={tone}
      title={
        <>
          Everything you need to know, <span className="t-editorial">answered plainly</span>.
        </>
      }
      lede="Clear, transparent answers about our digital marketing process, technical SEO audits, and connected CMS SEO plugins — before anyone signs anything."
      aside={<ArrowLink href="/contact">Ask us something not on this list</ArrowLink>}
    >
      <div className="border-t border-line">
        {liveFaqs.map((faq, idx) => {
          const isOpen = openId === faq.id
          const triggerId = `faq-trigger-${faq.id}`
          const panelId = `faq-panel-${faq.id}`

          return (
            <div key={faq.id} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  id={triggerId}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="focus-ring group flex w-full items-start justify-between gap-5 py-6 text-left sm:gap-8"
                >
                  <span className="flex items-start gap-4 sm:gap-6">
                    <span
                      aria-hidden
                      className="t-num pt-1 font-display text-xs font-bold text-ink-400"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-display text-base font-bold leading-snug transition-colors duration-200 ease-editorial sm:text-lg ${
                        isOpen ? 'text-ink-900' : 'text-ink-700 group-hover:text-ink-900'
                      }`}
                    >
                      {faq.question}
                    </span>
                  </span>

                  <span
                    aria-hidden
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-200 ease-editorial ${
                      isOpen
                        ? 'border-signal-deep bg-signal text-ink-900'
                        : 'border-line-strong text-ink-500 group-hover:border-ink-900 group-hover:text-ink-900'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    )}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                hidden={!isOpen}
                className={`pb-7 sm:pl-10 ${isOpen ? 'reveal' : ''}`}
              >
                <div className="border-l-2 border-signal pl-5">
                  <span className="t-label block">{faq.category}</span>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-[0.9375rem]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </SectionShell>
  )
}
