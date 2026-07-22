import { useState } from 'react'
import { LifeBuoy, Send, ChevronDown } from 'lucide-react'
import OrganiserShell from '../../components/dashboard/OrganiserShell'

const FAQS = [
  { q: 'How long does event approval take?', a: 'Most events are reviewed and approved within 24 hours of submission.' },
  { q: 'When do I receive ticket sales revenue?', a: 'Payouts are processed weekly, every Monday, direct to your registered mobile money account.' },
  { q: 'Can I edit an event after publishing?', a: 'Yes — go to My Events, select the event, and update any details except the date within 48 hours of the event.' }
]

export default function Support() {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [sent, setSent] = useState(false)

  const canSend = subject.trim().length > 2 && message.trim().length > 5

  return (
    <OrganiserShell title="Support">
      <div className="max-w-2xl">
        <div className="mb-6 flex items-center gap-2">
          <LifeBuoy size={20} className="text-violet-600" />
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Support</h2>
            <p className="text-sm text-slate-500">We usually respond within a few hours</p>
          </div>
        </div>

        {sent ? (
          <div className="rounded-3xl border border-slate-100 bg-white shadow-sm py-14 text-center px-6">
            <p className="text-lg font-bold text-slate-900">Ticket submitted</p>
            <p className="text-sm text-slate-500 mt-2">
              We've received your message and will get back to you at your registered email.
            </p>
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-6 flex flex-col gap-5 mb-6">
            <div>
              <label className="text-xs font-medium text-slate-500">Subject</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Payout hasn't arrived"
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Describe the issue…"
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all resize-none"
              />
            </div>
            <button
              disabled={!canSend}
              onClick={() => setSent(true)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 disabled:opacity-40 disabled:shadow-none active:scale-[0.98] transition-all"
            >
              <Send size={16} />
              Submit Ticket
            </button>
          </div>
        )}

        <h3 className="font-bold text-slate-900 mb-3 text-sm">Frequently Asked</h3>
        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          {FAQS.map((f, i) => (
            <div key={f.q} className={i > 0 ? 'border-t border-slate-100' : ''}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-medium text-slate-800">{f.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-slate-400 transition-transform shrink-0 ${openFaq === i ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === i && <p className="px-5 pb-4 text-sm text-slate-500 leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </OrganiserShell>
  )
}