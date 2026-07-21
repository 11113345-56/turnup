import { useNavigate } from 'react-router-dom'
import { Plus, Clock, MapPin, Ticket } from 'lucide-react'
import OrganiserShell from '../../components/dashboard/OrganiserShell'

const EVENTS = [
  {
    title: 'Freshers Block Party',
    venue: 'Main Campus Grounds',
    time: 'Sat, 8:00 PM',
    status: 'Live',
    sold: 210,
    capacity: 500,
    revenue: '3.1M',
    tone: 'from-violet-500 to-fuchsia-500'
  },
  {
    title: 'Cultural Night — Main Hall',
    venue: 'Main Hall',
    time: 'In 3 days',
    status: 'Live',
    sold: 142,
    capacity: 300,
    revenue: '2.0M',
    tone: 'from-cyan-400 to-sky-500'
  },
  {
    title: 'Battle of the DJs',
    venue: 'Amphitheatre',
    time: 'Next weekend',
    status: 'Draft',
    sold: 0,
    capacity: 400,
    revenue: '0',
    tone: 'from-rose-500 to-pink-500'
  },
  {
    title: "Valentine's Mixer",
    venue: 'Student Lounge',
    time: 'Ended',
    status: 'Ended',
    sold: 187,
    capacity: 200,
    revenue: '1.1M',
    tone: 'from-amber-400 to-orange-500'
  }
]

const STATUS_STYLES: Record<string, string> = {
  Live: 'bg-emerald-100 text-emerald-700',
  Draft: 'bg-slate-100 text-slate-500',
  Ended: 'bg-slate-100 text-slate-400'
}

export default function MyEvents() {
  const navigate = useNavigate()

  return (
    <OrganiserShell title="My Events">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Your Events</h2>
          <p className="text-sm text-slate-500 mt-1">{EVENTS.length} total · manage and track every listing</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/organiser/create-event')}
          className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-violet-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-violet-600/20 active:scale-[0.98] transition-all"
        >
          <Plus size={16} />
          Create Event
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EVENTS.map((e) => (
          <div
            key={e.title}
            className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden"
          >
            <div className={`h-24 bg-gradient-to-br ${e.tone} relative`}>
              <span
                className={`absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[e.status]}`}
              >
                {e.status}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-slate-900">{e.title}</h3>
              <div className="mt-2 flex flex-col gap-1 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} />
                  {e.time}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} />
                  {e.venue}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Ticket size={14} className="text-violet-500" />
                  {e.sold}/{e.capacity} sold
                </div>
                <span className="font-semibold text-slate-900">UGX {e.revenue}</span>
              </div>

              <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-violet-400"
                  style={{ width: `${Math.min(100, (e.sold / e.capacity) * 100)}%` }}
                />
              </div>

              <button
                onClick={() => navigate('/dashboard/organiser/analytics')}
                className="mt-4 w-full py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-violet-300 hover:text-violet-600 transition-colors"
              >
                View Analytics
              </button>
            </div>
          </div>
        ))}
      </div>
    </OrganiserShell>
  )
}