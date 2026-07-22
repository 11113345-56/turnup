import { Ticket, Radar, Users, ShieldCheck, CheckCircle2 } from 'lucide-react'
import AttendeeShell from '../../components/dashboard/AttendeeShell'

const STEPS = [
  {
    icon: Ticket,
    title: 'Find and book an event',
    body: 'Browse campus events, pick your ticket type, and check out — your QR ticket lands in My Tickets instantly.'
  },
  {
    icon: ShieldCheck,
    title: 'Show your QR at the gate',
    body: 'Your ticket is an encrypted QR code, tied to your verified identity — just show your phone at check-in.'
  },
  {
    icon: Radar,
    title: 'Turn on Party Radar',
    body: 'See which contacts bought tickets, are checked in, or are nearby right now — all opt-in, all your choice.'
  },
  {
    icon: Users,
    title: 'Build your crew',
    body: 'Add friends to your crew for the night, chat in one place, and optionally share your location for safety.'
  }
]

export default function Guide() {
  return (
    <AttendeeShell title="Guide">
      <div className="max-w-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-extrabold text-slate-900">Getting Started</h2>
          <p className="text-sm text-slate-500 mt-1">Everything you need to know to make the most of TurnUp</p>
        </div>

        <div className="flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="rounded-3xl border border-slate-100 bg-white shadow-sm p-5 flex gap-4">
              <div className="w-11 h-11 rounded-2xl bg-violet-50 flex items-center justify-center shrink-0">
                <s.icon size={20} className="text-violet-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-violet-500 mb-0.5">STEP {i + 1}</p>
                <h3 className="font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-emerald-50 border border-emerald-100 p-5 flex items-start gap-3">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-sm text-emerald-800 leading-relaxed">
            Still stuck? Head to <span className="font-semibold">Support</span> to raise a ticket
            or check our FAQs.
          </p>
        </div>
      </div>
    </AttendeeShell>
  )
}