import { Ticket, MessageSquare, ShieldCheck, TrendingUp, Bell } from 'lucide-react'
import OrganiserShell from '../../components/dashboard/OrganiserShell'

const NOTIFICATIONS = [
  {
    icon: Ticket,
    tone: 'bg-violet-50 text-violet-600',
    title: '12 new tickets sold',
    body: 'Freshers Block Party — in the last hour',
    time: '20m ago',
    unread: true
  },
  {
    icon: MessageSquare,
    tone: 'bg-indigo-50 text-indigo-600',
    title: 'Kampala Bites Catering replied',
    body: '"We can do 300 plates for Saturday"',
    time: '1h ago',
    unread: true
  },
  {
    icon: ShieldCheck,
    tone: 'bg-emerald-50 text-emerald-600',
    title: 'Event approved',
    body: 'Cultural Night — Main Hall is now live',
    time: '3h ago',
    unread: false
  },
  {
    icon: TrendingUp,
    tone: 'bg-amber-50 text-amber-600',
    title: 'Sales milestone reached',
    body: 'Freshers Block Party crossed 200 tickets sold',
    time: 'Yesterday',
    unread: false
  }
]

export default function OrganiserNotifications() {
  return (
    <OrganiserShell title="Notifications">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Notifications</h2>
          <p className="text-sm text-slate-500 mt-1">Sales, messages, and event updates</p>
        </div>
        <button className="text-xs font-semibold text-violet-600 hover:text-violet-700">Mark all as read</button>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden max-w-2xl">
        <div className="divide-y divide-slate-100">
          {NOTIFICATIONS.map((n, i) => (
            <div key={i} className={`flex items-start gap-3.5 px-6 py-4 ${n.unread ? 'bg-violet-50/40' : ''}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${n.tone}`}>
                <n.icon size={17} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">{n.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{n.body}</p>
                <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
              </div>
              {n.unread && <span className="w-2 h-2 rounded-full bg-violet-500 shrink-0 mt-1.5" />}
            </div>
          ))}
        </div>
      </div>

      {NOTIFICATIONS.length === 0 && (
        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm py-16 text-center">
          <Bell size={24} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">You're all caught up.</p>
        </div>
      )}
    </OrganiserShell>
  )
}