import {
  LayoutDashboard,
  Ticket,
  Radar,
  MessageSquare,
  Bell,
  UserCog,
  HelpCircle,
  BookOpen,
  LogOut,
  CalendarPlus,
  BarChart3,
  Handshake,
  Briefcase,
  ClipboardList,
  Star
} from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import Logo from '../Logo'

type Role = 'attendee' | 'organiser' | 'provider'

interface NavItem {
  icon: any
  label: string
  badge?: number
  to?: string // omit for features not built yet — renders as a visual-only item
}

const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  attendee: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
    { icon: Ticket, label: 'My Tickets', to: '/dashboard/my-tickets' },
    { icon: Radar, label: 'Party Radar', to: '/dashboard/party-radar' },
    { icon: MessageSquare, label: 'Messages', badge: 2, to: '/dashboard/messages' },
    { icon: Bell, label: 'Notifications', to: '/dashboard/notifications' }
  ],
  organiser: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard/organiser' },
    { icon: CalendarPlus, label: 'Create Event', to: '/dashboard/organiser/create-event' },
    { icon: Ticket, label: 'My Events', to: '/dashboard/organiser/events' },
    { icon: BarChart3, label: 'Ticket Analytics', to: '/dashboard/organiser/analytics' },
    { icon: Handshake, label: 'Service Providers', to: '/dashboard/organiser/providers' },
    { icon: MessageSquare, label: 'Messages', badge: 2, to: '/dashboard/organiser/messages' },
    { icon: Bell, label: 'Notifications', to: '/dashboard/organiser/notifications' }
  ],
  provider: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard/provider' },
    { icon: Briefcase, label: 'My Listing' },
    { icon: ClipboardList, label: 'Booking Requests', badge: 3 },
    { icon: Star, label: 'Reviews' },
    { icon: MessageSquare, label: 'Messages', badge: 1 },
    { icon: Bell, label: 'Notifications' }
  ]
}

const ACCOUNT_BY_ROLE: Record<Role, NavItem[]> = {
  attendee: [
    { icon: UserCog, label: 'My Profile', to: '/dashboard/profile' },
    { icon: HelpCircle, label: 'Support', to: '/dashboard/support' },
    { icon: BookOpen, label: 'Guide', to: '/dashboard/guide' }
  ],
  organiser: [
    { icon: UserCog, label: 'My Profile', to: '/dashboard/organiser/profile' },
    { icon: HelpCircle, label: 'Support', to: '/dashboard/organiser/support' },
    { icon: BookOpen, label: 'Guide', to: '/dashboard/organiser/guide' }
  ],
  provider: [
    { icon: UserCog, label: 'My Profile' },
    { icon: HelpCircle, label: 'Support' },
    { icon: BookOpen, label: 'Guide' }
  ]
}

interface Props {
  userName: string
  userId: string
  role: Role
  onNavigate?: () => void
}

export default function SidebarContent({ userName, userId, role, onNavigate }: Props) {
  const navigate = useNavigate()
  const location = useLocation()
  const items = NAV_BY_ROLE[role]

  const go = (to?: string) => {
    if (!to) return
    navigate(to)
    onNavigate?.()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 pt-6 pb-5 flex items-center gap-2.5 border-b border-white/10">
        <Logo size={34} />
        <div>
          <p className="text-white font-extrabold leading-tight">TURNUP</p>
          <span className="text-[10px] font-semibold tracking-wide text-violet-300 bg-violet-500/20 px-2 py-0.5 rounded-full inline-block mt-1 uppercase">
            {role}
          </span>
        </div>
      </div>

      <div className="px-6 py-5 flex items-center gap-3 border-b border-white/10">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500 to-cyanx-400 flex items-center justify-center text-white font-bold">
          {userName.charAt(0)}
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{userName}</p>
          <p className="text-white/40 text-xs">ID: {userId}</p>
        </div>
      </div>

      <nav className="px-3 pt-4 flex-1 overflow-y-auto">
        <p className="px-3 text-[11px] font-semibold tracking-wide text-white/30 mb-1">MAIN</p>
        {items.map((item) => {
          const active = item.to ? location.pathname === item.to : false
          return (
            <button
              key={item.label}
              onClick={() => go(item.to)}
              disabled={!item.to}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-white/10 text-white'
                  : item.to
                  ? 'text-white/60 hover:bg-white/5 hover:text-white'
                  : 'text-white/30 cursor-default'
              }`}
            >
              <span className="flex items-center gap-3">
                <item.icon size={18} />
                {item.label}
              </span>
              {item.badge && (
                <span className="bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}

        <p className="px-3 text-[11px] font-semibold tracking-wide text-white/30 mb-1 mt-5">
          ACCOUNT
        </p>
        {ACCOUNT_BY_ROLE[role].map((item) => (
          <button
            key={item.label}
            onClick={() => go(item.to)}
            disabled={!item.to}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
              item.to ? 'text-white/60 hover:bg-white/5 hover:text-white' : 'text-white/30 cursor-default'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4">
        <button
          onClick={() => go('/signin')}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-rose-300 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  )
}