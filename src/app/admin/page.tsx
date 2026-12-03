import { prisma } from '@/lib/prisma'
import { 
  Puzzle, 
  FileText, 
  Briefcase, 
  Users, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  ArrowUpRight 
} from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const [plugins, posts, caseStudies, services, leads] = await Promise.all([
    prisma.seoPlugin.findMany(),
    prisma.blogPost.findMany(),
    prisma.caseStudy.findMany(),
    prisma.service.findMany(),
    prisma.lead.findMany({ orderBy: { createdAt: 'desc' } }),
  ])

  const connectedPluginsCount = plugins.filter((p) => p.connected).length
  const avgSeoScore = Math.round(
    [...posts.map((p) => p.seoScore), ...caseStudies.map((c) => c.seoScore), ...services.map((s) => s.seoScore)].reduce(
      (a, b) => a + b,
      0
    ) / (posts.length + caseStudies.length + services.length || 1)
  )

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Agency Overview Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time content inventory, lead pipeline, and active SEO plugin connections.
          </p>
        </div>
        <Link
          href="/admin/seo/plugins"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs shadow-md shadow-lime-500/20 transition-transform hover:scale-105"
        >
          <Puzzle className="w-4 h-4" />
          <span>Manage SEO Plugins</span>
        </Link>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="rounded-2xl bg-slate-900/90 border border-white/10 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Average On-Page SEO Health</span>
            <ShieldCheck className="w-4 h-4 text-lime-400" />
          </div>
          <div className="text-3xl font-black text-lime-400 flex items-baseline gap-1">
            {avgSeoScore}<span className="text-sm text-slate-400 font-semibold">/100</span>
          </div>
          <div className="text-[11px] text-emerald-400 font-medium">RankMath/Yoast Engine Verified</div>
        </div>

        <div className="rounded-2xl bg-slate-900/90 border border-white/10 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Connected SEO Plugins</span>
            <Puzzle className="w-4 h-4 text-lime-400" />
          </div>
          <div className="text-3xl font-black text-white">
            {connectedPluginsCount} <span className="text-xs text-slate-400">/ {plugins.length} active</span>
          </div>
          <div className="text-[11px] text-slate-400">GSC, GA4, Semrush, IndexNow</div>
        </div>

        <div className="rounded-2xl bg-slate-900/90 border border-white/10 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Published Content Assets</span>
            <FileText className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-black text-white">
            {posts.length + caseStudies.length + services.length}
          </div>
          <div className="text-[11px] text-slate-400">
            {posts.length} posts • {caseStudies.length} case studies • {services.length} services
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/90 border border-white/10 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Inbound Audit Leads</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-white">
            {leads.length}
          </div>
          <div className="text-[11px] text-emerald-400 font-medium">Active Inbound Pipeline</div>
        </div>

      </div>

      {/* SEO Plugin Status Quick Panel */}
      <div className="rounded-3xl bg-slate-900/70 border border-white/10 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Connectable SEO Plugins &amp; Integrations</h2>
            <p className="text-xs text-slate-400">Manage connections to search engines, analytics, and keyword intelligence</p>
          </div>
          <Link
            href="/admin/seo/plugins"
            className="text-xs font-bold text-lime-400 hover:text-lime-300 flex items-center gap-1"
          >
            <span>Configure All</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {plugins.map((plugin) => (
            <div
              key={plugin.id}
              className="p-4 rounded-2xl bg-slate-950/70 border border-white/5 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-slate-400 font-semibold">{plugin.provider}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      plugin.connected
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {plugin.connected ? 'Connected' : 'Ready'}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-white">{plugin.name}</h3>
              </div>

              <Link
                href="/admin/seo/plugins"
                className="text-[11px] font-semibold text-lime-400 hover:text-lime-300 flex items-center justify-between pt-2 border-t border-slate-900"
              >
                <span>{plugin.connected ? 'Configure Settings' : 'Connect Plugin'}</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Leads Inbox */}
      <div className="rounded-3xl bg-slate-900/70 border border-white/10 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Recent Audit Requests &amp; Leads</h2>
          <Link href="/admin/leads" className="text-xs font-bold text-lime-400 hover:text-lime-300">
            View All Leads ({leads.length})
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-semibold">
                <th className="pb-3">Contact</th>
                <th className="pb-3">Website URL</th>
                <th className="pb-3">Requested Service</th>
                <th className="pb-3">Budget</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {leads.slice(0, 5).map((l) => (
                <tr key={l.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 font-semibold text-white">
                    <div>{l.name}</div>
                    <div className="text-[11px] text-slate-500 font-normal">{l.email} • {l.company || 'N/A'}</div>
                  </td>
                  <td className="py-3 text-lime-400 font-mono text-[11px]">
                    <a href={l.websiteUrl} target="_blank" rel="noreferrer" className="hover:underline">
                      {l.websiteUrl}
                    </a>
                  </td>
                  <td className="py-3">{l.service}</td>
                  <td className="py-3 text-slate-400">{l.budget || 'Not specified'}</td>
                  <td className="py-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-lime-500/10 text-lime-400 border border-lime-500/20">
                      {l.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}
