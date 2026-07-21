import { CalendarCheck, Ticket, Wallet } from 'lucide-react'

const STATS = [
  { icon: CalendarCheck, label: 'Live Events', value: '3', tone: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Ticket, label: 'Tickets Sold', value: '412', tone: 'text-cyan-600', bg: 'bg-cyan-50' },
  { icon: Wallet, label: 'Revenue (UGX)', value: '6.2M', tone: 'text-emerald-600', bg: 'bg-emerald-50' }
]

export default function OrganiserStats() {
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