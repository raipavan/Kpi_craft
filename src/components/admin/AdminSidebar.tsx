import Link from 'next/link'
import Image from 'next/image'
import { 
  LayoutDashboard, 
  Puzzle, 
  FileText, 
  Briefcase, 
  Target, 
  Users, 
  Settings, 
  ExternalLink,
  ShieldCheck,
  Search,
  LogOut
} from 'lucide-react'

export function AdminSidebar() {
  const navItems = [
    { label: 'Dashboard Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'SEO Plugins & Hub', href: '/admin/seo/plugins', icon: Puzzle, highlight: true },
    { label: 'Blog & Articles', href: '/admin/blog', icon: FileText },
    { label: 'Case Studies', href: '/admin/case-studies', icon: Briefcase },
    { label: 'Services Manager', href: '/admin/services', icon: Target },
    { label: 'Lead Inquiries', href: '/admin/leads', icon: Users },
    { label: 'Site & Brand Settings', href: '/admin/settings', icon: Settings },
  ]

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800/80 min-h-screen flex flex-col justify-between p-4 shrink-0">
      <div className="space-y-6">
        
        {/* Brand header */}
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-9 h-9 rounded-xl bg-[#334155] border border-slate-800 flex items-center justify-center shadow-md p-1">
            <Image
              src="/images/logo.png"
              alt="KPI Kraft Logo"
              width={28}
              height={28}
              className="object-contain"
            />
          </div>
          <div>
            <div className="font-extrabold text-sm text-white tracking-tight">KPI Kraft CMS</div>
            <div className="text-[10px] text-[#FEDA15] font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FEDA15]"></span>
              SEO Engine Active
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  item.highlight
                    ? 'bg-lime-500/10 text-lime-400 border border-lime-500/20 hover:bg-lime-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${item.highlight ? 'text-lime-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

      </div>

      {/* Bottom quick actions */}
      <div className="space-y-2 pt-4 border-t border-slate-900">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <form action="/api/auth/logout" method="POST">
          <button
            type="submit"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </form>
      </div>
    </aside>
  )
}
