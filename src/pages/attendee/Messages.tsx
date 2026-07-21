import { useState } from 'react'
import { Search, Send, Users } from 'lucide-react'
import AttendeeShell from '../../components/dashboard/AttendeeShell'

const CONVERSATIONS = [
  {
    id: 1,
    name: 'Crew · Freshers Block Party',
    isGroup: true,
    lastMessage: 'Trevor: meet by the main gate at 8!',
    time: '2m',
    unread: 2
  },
  {
    id: 2,
    name: 'Sam Okello',
    isGroup: false,
    lastMessage: 'You: sounds good, see you there',
    time: '1h',
    unread: 0
  },
  {
    id: 3,
    name: 'Event Support',
    isGroup: false,
    lastMessage: 'Your ticket has been confirmed ✅',
    time: 'Yesterday',
    unread: 0
  }
]

const THREAD = [
  { fromMe: false, text: "Hey! You still coming tonight?", time: '7:42 PM' },
  { fromMe: true, text: 'Yep, leaving campus now', time: '7:44 PM' },
  { fromMe: false, text: 'meet by the main gate at 8!', time: '7:45 PM' }
]

export default function Messages() {
  const [activeId, setActiveId] = useState(1)
  const [draft, setDraft] = useState('')
  const active = CONVERSATIONS.find((c) => c.id === activeId)!

  return (
    <AttendeeShell title="Messages">
      <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden h-[calc(100vh-160px)] min-h-[480px] flex">
        {/* conversation list */}
        <div className="w-full sm:w-72 border-r border-slate-100 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search messages"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 text-sm outline-none focus:border-violet-400 transition-colors"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {CONVERSATIONS.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left border-b border-slate-50 transition-colors ${
                  activeId === c.id ? 'bg-violet-50' : 'hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${
                    c.isGroup
                      ? 'bg-gradient-to-br from-fuchsia-500 to-violet-500'
                      : 'bg-gradient-to-br from-violet-500 to-cyanx-400'
                  }`}
                >
                  {c.isGroup ? <Users size={16} /> : c.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">{c.name}</p>
                    <span className="text-[10px] text-slate-400 shrink-0">{c.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && (
                  <span className="shrink-0 bg-rose-500 text-white text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* thread */}
        <div className="hidden sm:flex flex-col flex-1 min-w-0">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                active.isGroup
                  ? 'bg-gradient-to-br from-fuchsia-500 to-violet-500'
                  : 'bg-gradient-to-br from-violet-500 to-cyanx-400'
              }`}
            >
              {active.isGroup ? <Users size={14} /> : active.name.charAt(0)}
            </div>
            <p className="text-sm font-semibold text-slate-900">{active.name}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
            {THREAD.map((m, i) => (
              <div key={i} className={`flex ${m.fromMe ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.fromMe
                      ? 'bg-violet-600 text-white rounded-br-md'
                      : 'bg-slate-100 text-slate-800 rounded-bl-md'
                  }`}
                >
                  <p>{m.text}</p>
                  <p className={`text-[10px] mt-1 ${m.fromMe ? 'text-white/60' : 'text-slate-400'}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100 flex items-center gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-violet-400 transition-colors"
            />
            <button
              onClick={() => setDraft('')}
              className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center hover:bg-violet-700 transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </AttendeeShell>
  )
}