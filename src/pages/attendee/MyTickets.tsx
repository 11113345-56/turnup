import { useState } from 'react'
import { Download, Share2, MapPin, Clock } from 'lucide-react'
import AttendeeShell from '../../components/dashboard/AttendeeShell'
import TicketQR from '../../components/attendee/TicketQR'

const TICKETS = {
  upcoming: [
    {
      id: 'TKT-2026-8841',
      title: 'Freshers Block Party',
      venue: 'Main Campus Grounds',
      date: 'Sat, 8:00 PM',
      type: 'General',
      tone: 'from-violet-500 to-fuchsia-500'
    },
    {
      id: 'TKT-2026-8842',
      title: 'Cultural Night — Main Hall',
      venue: 'Main Hall',
      date: 'In 3 days',
      type: 'VIP',
      tone: 'from-cyan-400 to-sky-500'
    }
  ],
  past: [
    {
      id: 'TKT-2026-7710',
      title: "Valentine's Mixer",
      venue: 'Student Lounge',
      date: 'Used · 2 weeks ago',
      type: 'General',
      tone: 'from-amber-400 to-orange-500'
    }
  ]
}

export default function MyTickets() {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')
  const tickets = TICKETS[tab]

  return (
    <AttendeeShell title="My Tickets">
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-slate-900">Your Tickets</h2>
        <p className="text-sm text-slate-500 mt-1">Show the QR code at the gate to check in</p>
      </div>

      <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 mb-6">
        {(['upcoming', 'past'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              tab === t ? 'bg-violet-600 text-white' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tickets.length === 0 ? (
        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm py-16 text-center">
          <p className="text-slate-400 text-sm">No {tab} tickets yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tickets.map((t) => (
            <div key={t.id} className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
              <div className={`h-20 bg-gradient-to-br ${t.tone} relative flex items-end px-5 pb-3`}>
                <span className="text-white text-[10px] font-semibold bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">
                  {t.type}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-slate-900">{t.title}</h3>
                <div className="mt-2 flex flex-col gap-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {t.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={12} />
                    {t.venue}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-center bg-slate-50 rounded-2xl p-4">
                  <TicketQR seed={t.id} size={128} />
                </div>
                <p className="text-center text-[11px] text-slate-400 mt-2 tracking-wide">{t.id}</p>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-violet-300 hover:text-violet-600 transition-colors">
                    <Download size={14} />
                    Download
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-violet-300 hover:text-violet-600 transition-colors">
                    <Share2 size={14} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AttendeeShell>
  )
}