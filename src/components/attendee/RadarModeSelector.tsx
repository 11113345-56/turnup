import { Ticket, UserCheck, MapPinned } from 'lucide-react'

export type RadarMode = 'going' | 'checked-in' | 'nearby'

const MODES: { id: RadarMode; icon: any; label: string; desc: string }[] = [
  {
    id: 'going',
    icon: Ticket,
    label: 'Bought Tickets / Going',
    desc: 'Contacts with a ticket to an upcoming event'
  },
  {
    id: 'checked-in',
    icon: UserCheck,
    label: 'Checked In',
    desc: 'Contacts currently at an event right now'
  },
  {
    id: 'nearby',
    icon: MapPinned,
    label: 'Around Me',
    desc: 'See friends nearby on a live map'
  }
]

export default function RadarModeSelector({
  mode,
  onChange
}: {
  mode: RadarMode
  onChange: (m: RadarMode) => void
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {MODES.map((m) => (
        <button
          key={m.id}
          onClick={() => onChange(m.id)}
          className={`text-left rounded-2xl border p-4 transition-all ${
            mode === m.id
              ? 'border-violet-500 bg-violet-50 shadow-sm'
              : 'border-slate-200 bg-white hover:border-violet-200'
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${
              mode === m.id ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500'
            }`}
          >
            <m.icon size={16} />
          </div>
          <p className={`text-sm font-semibold ${mode === m.id ? 'text-violet-700' : 'text-slate-800'}`}>
            {m.label}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 leading-snug">{m.desc}</p>
        </button>
      ))}
    </div>
  )
}