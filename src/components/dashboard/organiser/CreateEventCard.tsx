import { useNavigate } from 'react-router-dom'
import { CalendarPlus, BarChart3 } from 'lucide-react'

export default function CreateEventCard() {
  const navigate = useNavigate()

  return (
    <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
      <div className="bg-gradient-to-br from-slate-900 to-violet-950 px-6 py-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
            <CalendarPlus size={22} />
          </div>
          <div>
            <h3 className="font-extrabold text-lg leading-snug">Ready to host something?</h3>
            <p className="text-white/60 text-sm mt-1">
              Publish an event and start selling tickets in minutes.
            </p>
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button
            onClick={() => navigate('/dashboard/organiser/create-event')}
            className="flex-1 flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 rounded-xl py-2.5 text-sm font-semibold transition-colors"
          >
            <CalendarPlus size={16} />
            Create Event
          </button>
          <button
            onClick={() => navigate('/dashboard/organiser/analytics')}
            className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 rounded-xl py-2.5 text-sm font-semibold transition-colors"
          >
            <BarChart3 size={16} />
            View Analytics
          </button>
        </div>
      </div>
    </div>
  )
}