'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ShieldCheck, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('admin@kpicraft.agency')
  const [password, setPassword] = useState('kpicraft2026')
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (res.ok) {
        router.push('/admin')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const fillDemo = () => {
    setEmail('admin@kpicraft.agency')
    setPassword('kpicraft2026')
  }

  return (
    <div className="min-h-screen bg-[#070a10] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl glass-panel p-8 sm:p-10 border border-white/10 space-y-8">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-lime-400 text-slate-950 font-black text-2xl flex items-center justify-center mx-auto shadow-lg shadow-lime-500/20">
            K
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">KPI Craft Admin CMS</h1>
          <p className="text-xs text-slate-400">Sign in to manage agency content &amp; connect SEO plugins</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
              />
            </div>
          </div>

          {status === 'error' && (
            <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
              Invalid admin credentials. Please try again.
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-xs transition-all shadow-md shadow-lime-500/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{status === 'loading' ? 'Signing In...' : 'Sign In to Admin CMS'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Helper Button */}
        <div className="pt-4 border-t border-slate-800 text-center space-y-2">
          <p className="text-[11px] text-slate-500">Local Development Credentials</p>
          <button
            type="button"
            onClick={fillDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-lime-400" />
            <span>Fill Demo Credentials (admin@kpicraft.agency)</span>
          </button>
        </div>

      </div>
    </div>
  )
}
