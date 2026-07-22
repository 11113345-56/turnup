import { useNavigate } from 'react-router-dom'
import { MessageSquare, Radar, HelpCircle, UserCog, Ticket } from 'lucide-react'

const ACTIONS = [
  {
    icon: MessageSquare,
    title: 'Messages',
    subtitle: 'Chat with your crew',
    bg: 'bg-indigo-50',
    fg: 'text-indigo-600',
    to: '/dashboard/messages'
  },
  {
    icon: Ticket,
    title: 'My Tickets',
    subtitle: 'View & share QR codes',
    bg: 'bg-sky-50',
    fg: 'text-sky-600',
    to: '/dashboard/my-tickets'
  },
  {
    icon: Radar,
    title: 'Party Radar',
    subtitle: 'Find who’s nearby',
    bg: 'bg-amber-50',
    fg: 'text-amber-600',
    to: '/dashboard/party-radar'
  },
  {
    icon: HelpCircle,
    title: 'Raise Support Ticket',
    subtitle: 'Get help from admin',
    bg: 'bg-slate-50',
    fg: 'text-slate-500',
    to: '/dashboard/support'
  },
  {
    icon: UserCog,
    title: 'My Profile',
    subtitle: 'Update your details',
    bg: 'bg-emerald-50',
    fg: 'text-emerald-600',
    to: '/dashboard/profile'
  }
]

export default function QuickActions() {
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
            onClick={() => a.to && navigate(a.to)}
            disabled={!a.to}
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left transition-all ${a.bg} ${
              a.to ? 'hover:brightness-95' : 'opacity-50 cursor-default'
            }`}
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