import { useNavigate } from 'react-router-dom'
import { Menu, Bell } from 'lucide-react'

interface Props {
  title: string
  onMenuClick: () => void
  notifCount?: number
  notifTo?: string
}

export default function TopBar({ title, onMenuClick, notifCount = 0, notifTo }: Props) {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-slate-100 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-extrabold text-slate-900">{title}</h1>
      </div>

      <button
        onClick={() => notifTo && navigate(notifTo)}
        className="relative w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
        aria-label="Notifications"
      >
        <Bell size={18} />
        {notifCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
            {notifCount}
          </span>
        )}
      </button>
    </div>
  )
}