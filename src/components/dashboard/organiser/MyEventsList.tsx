import { useNavigate } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'

const EVENTS = [
  { title: 'Freshers Block Party', time: 'Sat, 8:00 PM', status: 'Live', tone: 'from-violet-500 to-fuchsia-500' },
  { title: 'Cultural Night — Main Hall', time: 'In 3 days', status: 'Live', tone: 'from-cyan-400 to-sky-500' },
  { title: 'Battle of the DJs', time: 'Next weekend', status: 'Draft', tone: 'from-rose-500 to-pink-500' }
]

const STATUS_STYLES: Record<string, string> = {
  Live: 'bg-emerald-100 text-emerald-700',
  Draft: 'bg-slate-100 text-slate-500'
}

export default function MyEventsList() {
  const navigate = useNavigate()

  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
          <h3 className="font-bold text-slate-900">My Events</h3>
        </div>
        <button
          onClick={() => navigate('/dashboard/organiser/events')}
          className="flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700"
        >
          All
          <ArrowRight size={13} />
        </button>
      </div>
      <div className="divide-y divide-slate-100">
        {EVENTS.map((e) => (
          <button
            key={e.title}
            onClick={() => navigate('/dashboard/organiser/events')}
            className="w-full flex items-center gap-3.5 px-6 py-4 text-left hover:bg-slate-50 transition-colors"
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${e.tone} shrink-0`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 truncate">{e.title}</p>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <Clock size={11} />
                {e.time}
              </p>
            </div>
            <span className={`text-[10px] font-semibold px-2 py-1 rounded-full shrink-0 ${STATUS_STYLES[e.status]}`}>
              {e.status}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}