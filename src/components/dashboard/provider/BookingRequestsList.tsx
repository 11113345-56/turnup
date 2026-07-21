import { Clock } from 'lucide-react'

const REQUESTS = [
  { org: 'Campus Vibes Entertainment', event: 'Freshers Block Party', when: 'Sat, 8:00 PM', status: 'Pending' },
  { org: 'Cultural Society', event: 'Cultural Night — Main Hall', when: 'In 3 days', status: 'Pending' },
  { org: 'DJ Collective UG', event: 'Battle of the DJs', when: 'Next weekend', status: 'Accepted' }
]

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700',
  Accepted: 'bg-emerald-100 text-emerald-700'
}

export default function BookingRequestsList() {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
          <h3 className="font-bold text-slate-900">Booking Requests</h3>
        </div>
      </div>
      <div className="divide-y divide-slate-100">
        {REQUESTS.map((r) => (
          <div key={r.org + r.event} className="flex items-center gap-3.5 px-6 py-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
              {r.org.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 truncate">{r.org}</p>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <Clock size={11} />
                {r.event} · {r.when}
              </p>
            </div>
            <span className={`text-[10px] font-semibold px-2 py-1 rounded-full shrink-0 ${STATUS_STYLES[r.status]}`}>
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}