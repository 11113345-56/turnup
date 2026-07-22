import { useState } from 'react'
import { Search, Star, MessageSquare, ShieldCheck } from 'lucide-react'
import OrganiserShell from '../../components/dashboard/OrganiserShell'

const CATEGORIES = ['All', 'Catering', 'Decor & Styling', 'Photography', 'Sound & DJ', 'Security', 'Transport']

const PROVIDERS = [
  { name: 'Kampala Bites Catering', category: 'Catering', rating: 4.8, verified: true, tone: 'from-violet-500 to-fuchsia-500' },
  { name: 'Urban Decor Studio', category: 'Decor & Styling', rating: 4.6, verified: true, tone: 'from-cyan-400 to-sky-500' },
  { name: 'FrameWorks Photography', category: 'Photography', rating: 4.9, verified: false, tone: 'from-amber-400 to-orange-500' },
  { name: 'BassLine Sound & DJ', category: 'Sound & DJ', rating: 4.7, verified: true, tone: 'from-rose-500 to-pink-500' },
  { name: 'SafeGuard Security', category: 'Security', rating: 4.5, verified: true, tone: 'from-slate-600 to-slate-800' },
  { name: 'QuickMove Transport', category: 'Transport', rating: 4.3, verified: false, tone: 'from-emerald-500 to-teal-500' }
]

export default function ServiceProviders() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = PROVIDERS.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <OrganiserShell title="Service Providers">
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-slate-900">Find Providers</h2>
        <p className="text-sm text-slate-500 mt-1">Connect with catering, decor, sound, and more for your events</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search providers…"
            className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-violet-400 transition-colors"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
              category === c ? 'bg-violet-600 text-white' : 'bg-white border border-slate-200 text-slate-500 hover:border-violet-300'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <div key={p.name} className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <div className={`h-20 bg-gradient-to-br ${p.tone}`} />
            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-slate-900 text-sm leading-snug">{p.name}</h3>
                {p.verified && <ShieldCheck size={15} className="text-emerald-500 shrink-0 mt-0.5" />}
              </div>
              <p className="text-xs text-slate-500 mt-1">{p.category}</p>
              <div className="flex items-center gap-1 mt-2">
                <Star size={13} className="text-amber-400 fill-amber-400" />
                <span className="text-xs font-medium text-slate-700">{p.rating}</span>
              </div>
              <button className="mt-4 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-violet-50 text-sm font-medium text-violet-600 hover:bg-violet-100 transition-colors">
                <MessageSquare size={14} />
                Contact
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm py-16 text-center">
          <p className="text-slate-400 text-sm">No providers match your search.</p>
        </div>
      )}
    </OrganiserShell>
  )
}