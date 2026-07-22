import { useNavigate } from 'react-router-dom'
import { CalendarPlus, BarChart3, Handshake, HelpCircle, UserCog } from 'lucide-react'

const ACTIONS = [
  {
    icon: CalendarPlus,
    title: 'Create Event',
    subtitle: 'Publish a new listing',
    bg: 'bg-violet-50',
    fg: 'text-violet-600',
    to: '/dashboard/organiser/create-event'
  },
  {
    icon: BarChart3,
    title: 'Ticket Analytics',
    subtitle: 'Sales & attendance',
    bg: 'bg-sky-50',
    fg: 'text-sky-600',
    to: '/dashboard/organiser/analytics'
  },
  {
    icon: Handshake,
    title: 'Service Providers',
    subtitle: 'Book catering, decor & more',
    bg: 'bg-amber-50',
    fg: 'text-amber-600',
    to: '/dashboard/organiser/providers'
  },
  {
    icon: HelpCircle,
    title: 'Raise Support Ticket',
    subtitle: 'Get help from admin',
    bg: 'bg-slate-50',
    fg: 'text-slate-500',
    to: '/dashboard/organiser/support'
  },
  {
    icon: UserCog,
    title: 'My Profile',
    subtitle: 'Update your details',
    bg: 'bg-emerald-50',
    fg: 'text-emerald-600',
    to: '/dashboard/organiser/profile'
  }
]

export default function OrganiserQuickActions() {
  const navigate = useNavigate()

  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
        <h3 className="font-bold text-slate-900">Quick Actions</h3>
      </div>
      <div className="p-3 flex flex-col gap-2">
        {ACTIONS.map((a) => (
          <button
            key={a.title}
            onClick={() => navigate(a.to)}
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left transition-all hover:brightness-95 ${a.bg}`}
          >
            <a.icon size={18} className={a.fg} />
            <div>
              <p className={`text-sm font-semibold ${a.fg}`}>{a.title}</p>
              <p className="text-xs text-slate-500">{a.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}