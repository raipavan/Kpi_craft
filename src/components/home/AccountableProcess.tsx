'use client'

export function AccountableProcess() {
  const steps = [
    {
      num: '01',
      title: 'Audit & discovery',
      description: 'We benchmark your SEO, AI Visibility, conversion funnel and paid media against your best competitors.',
    },
    {
      num: '02',
      title: 'Strategy & roadmap',
      description: 'A 90-day plan with owners, forecasts and the KPIs that map to revenue, agreed before we start.',
    },
    {
      num: '03',
      title: 'Execute as one team',
      description: 'SEO, CRO, content, GEO and paid specialists work the same account so wins compound across channels.',
    },
    {
      num: '04',
      title: 'Report & scale',
      description: 'Live Looker Studio dashboards, monthly reviews and reallocation to what is generating verified ROI.',
    },
  ]

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] text-[#334155] border-b border-slate-200/80 overflow-hidden">
      <div className="w-[95%] max-w-6xl mx-auto space-y-12">
        
        {/* Section Header Lockup */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#334155]">
            <span className="w-5 h-[2px] bg-[#FEDA15]" />
            <span>HOW WE WORK</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#334155]">
            A simple,{' '}
            <span className="text-[#334155] underline decoration-[#FEDA15] decoration-4 underline-offset-8">
              accountable process
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#374151] max-w-xl mx-auto leading-relaxed">
            Tailor-made strategy for every brand. A beauty brand can&apos;t be run like an ISP. Here&apos;s how every engagement flows.
          </p>
        </div>

        {/* 4 Horizontal Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="group relative rounded-2xl p-6 sm:p-7 bg-[#F3F4F6] hover:bg-white border border-slate-200/80 hover:border-[#FEDA15] transition-all duration-300 hover:shadow-xl flex flex-col justify-between min-h-[220px]"
            >
              <div className="space-y-3">
                <span className="font-display font-black text-3xl sm:text-4xl text-[#334155]/30 group-hover:text-[#FEDA15] transition-colors">
                  {step.num}
                </span>

                <h3 className="font-display font-bold text-base sm:text-lg text-[#334155]">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Phase {step.num}</span>
                <span className="text-[#334155] font-bold group-hover:text-[#FEDA15] transition-colors">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
