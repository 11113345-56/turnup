import { Wallet, Ticket, TrendingUp, Users } from 'lucide-react'
import OrganiserShell from '../../components/dashboard/OrganiserShell'

const SUMMARY = [
  { icon: Wallet, label: 'Total Revenue', value: 'UGX 6.2M', tone: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Ticket, label: 'Tickets Sold', value: '539', tone: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: TrendingUp, label: 'Avg. Ticket Price', value: 'UGX 18,400', tone: 'text-sky-600', bg: 'bg-sky-50' },
  { icon: Users, label: 'Repeat Attendees', value: '31%', tone: 'text-amber-600', bg: 'bg-amber-50' }
]

const EVENT_SALES = [
  { title: 'Freshers Block Party', sold: 210, revenue: 3100000, tone: 'bg-violet-500' },
  { title: 'Cultural Night — Main Hall', sold: 142, revenue: 2000000, tone: 'bg-cyan-500' },
  { title: "Valentine's Mixer", sold: 187, revenue: 1100000, tone: 'bg-amber-500' },
  { title: 'Battle of the DJs', sold: 0, revenue: 0, tone: 'bg-rose-500' }
]

const maxSold = Math.max(...EVENT_SALES.map((e) => e.sold), 1)

export default function TicketAnalytics() {
  return (
    <OrganiserShell title="Ticket Analytics">
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-slate-900">Overview</h2>
        <p className="text-sm text-slate-500 mt-1">Sales performance across all your events</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {SUMMARY.map((s) => (
          <div key={s.label} className="rounded-3xl border border-slate-100 bg-white shadow-sm p-5">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon size={18} className={s.tone} />
            </div>
            <p className="text-xl font-extrabold text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-6">
        <h3 className="font-bold text-slate-900 mb-5">Tickets Sold by Event</h3>
        <div className="flex flex-col gap-5">
          {EVENT_SALES.map((e) => (
            <div key={e.title}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-700">{e.title}</span>
                <span className="text-slate-400 text-xs">
                  {e.sold} tickets · UGX {e.revenue.toLocaleString()}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${e.tone} transition-all duration-500`}
                  style={{ width: `${(e.sold / maxSold) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </OrganiserShell>
  )
}