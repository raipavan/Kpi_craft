'use client'

import { Headphones, ShieldCheck, HeartHandshake, Users } from 'lucide-react'

export function WhyChooseUs() {
  const pillars = [
    {
      num: '01',
      tag: 'LISTENING',
      title: 'We listen & understand',
      icon: Headphones,
      desc: 'We are patient enough to understand your business and marketing problems in detail to outline a tailor-made solution. Our digital marketing services and efforts are focused on understanding your target audience to arrive at the best channels for communicating your brand story.',
    },
    {
      num: '02',
      tag: 'HONESTY',
      title: 'We stand by our word',
      icon: ShieldCheck,
      desc: 'We defy over-promising and under-delivering. Our open communication of capabilities will help you in the right evaluation of onboarding a trusted Digital Marketing agency partner.',
    },
    {
      num: '03',
      tag: 'ETHICS',
      title: 'We apply marketing ethics',
      icon: HeartHandshake,
      desc: 'Zero black-hat shortcuts, zero vanity metrics. We deploy sustainable white-hat growth, transparent reporting, and compliant data systems that build long-term enterprise enterprise equity.',
    },
    {
      num: '04',
      tag: 'TEAMWORK',
      title: 'Our team work',
      icon: Users,
      desc: 'We operate as an agile, senior-level extension of your internal leadership team. Direct Slack communication, rapid iteration cycles, and unified ownership across all channels.',
    },
  ]

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#334155] text-white border-t border-b border-white/10 overflow-hidden">
      <div className="w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
            <span className="w-5 h-[2px] bg-[#FEDA15]" />
            <span>WHY CHOOSE KPI KRAFT</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            Why choose us over the other digital marketing companies{' '}
            <span className="text-[#FEDA15]">in Bangalore?</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            There are a lot of online marketing companies out there offering a bunch of digital marketing services in Bangalore. So why choose us over them?
          </p>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            One, we treat each company as a unique project and the approach for each project is different. All our services are tailor-made. A beauty care company can&apos;t be dealt with in the same way as an Internet service providing company. They have to be analysed differently and unique strategies applied.
          </p>
        </div>

        {/* Right Column (7 Cols): 2x2 Grid of Pillars */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.num}
                className="group rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#FEDA15]/60 hover:bg-white/[0.05] p-6 space-y-4 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-[#334155]/40 border border-white/10 text-[#FEDA15] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {pillar.num} / {pillar.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#FEDA15] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
