import { prisma } from '@/lib/prisma'
import { Briefcase, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AdminCaseStudiesPage() {
  const cases = await prisma.caseStudy.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Case Studies Manager</h1>
          <p className="text-xs text-slate-400 mt-1">
            Portfolio case studies with embedded RankMath/Yoast SEO scores and verified KPI proof metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((c) => (
          <div
            key={c.slug}
            className="rounded-3xl glass-panel p-6 border border-white/10 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-400 font-semibold">{c.clientName}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-lime-400">
                  {c.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white line-clamp-2">{c.title}</h3>
              <p className="mt-2 text-xs text-slate-400 line-clamp-3">{c.summary}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-lime-400 font-mono font-bold">
                SEO Score: {c.seoScore}/100
              </span>
              <Link
                href={`/case-studies/${c.slug}`}
                target="_blank"
                className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1"
              >
                <span>Live View</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
