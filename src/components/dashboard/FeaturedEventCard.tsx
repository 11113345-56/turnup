import { useNavigate } from 'react-router-dom'
import { Ticket, Info, Download, Share2, Calendar } from 'lucide-react'

export default function FeaturedEventCard() {
  const navigate = useNavigate()

  return (
    <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
      <div className="bg-gradient-to-br from-slate-900 to-violet-950 px-6 py-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
            <Calendar size={22} />
          </div>
          <div>
            <h3 className="font-extrabold text-lg leading-snug">Freshers Block Party</h3>
            <p className="text-white/60 text-sm mt-1">Main Campus Grounds · Sat, 8:00 PM</p>
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button
            onClick={() => navigate('/dashboard/my-tickets')}
            className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 rounded-xl py-2.5 text-sm font-semibold transition-colors"
          >
            <Ticket size={16} />
            My Ticket
          </button>
          <button
            disabled
            className="flex-1 flex items-center justify-center gap-2 bg-amber-400/50 text-slate-900/50 rounded-xl py-2.5 text-sm font-semibold cursor-default"
          >
            <Info size={16} />
            Event Info
          </button>
        </div>
      </div>

      <div className="bg-slate-50 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/dashboard/my-tickets')}
          className="flex items-center gap-3 text-left"
        >
          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
            <Download size={16} />
          </div>
          <p className="text-sm text-slate-600 leading-tight">
            Download your QR ticket <br className="hidden sm:block" /> and share with your crew
          </p>
        </button>
        <button
          onClick={() => navigate('/dashboard/my-tickets')}
          className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center hover:bg-emerald-200 transition-colors shrink-0"
        >
          <Share2 size={15} />
        </button>
      </div>
    </div>
  )
}