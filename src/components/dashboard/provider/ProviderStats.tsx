import { ClipboardList, Star, Clock3 } from 'lucide-react'

const STATS = [
  { icon: ClipboardList, label: 'Active Bookings', value: '3', tone: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Star, label: 'Rating', value: '4.8', tone: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: Clock3, label: 'Response Rate', value: '96%', tone: 'text-emerald-600', bg: 'bg-emerald-50' }
]

export default function ProviderStats() {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-5 grid grid-cols-3 gap-3">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col items-center text-center gap-2 py-2">
          <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
            <s.icon size={18} className={s.tone} />
          </div>
          <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
          <p className="text-xs text-slate-500 leading-tight">{s.label}</p>
        </div>
      ))}
    </div>
  )
}