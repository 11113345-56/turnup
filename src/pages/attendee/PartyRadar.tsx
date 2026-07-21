import { useState } from 'react'
import { Radar, Users, UserPlus, MessageCircle, ShieldCheck, Ticket, UserCheck } from 'lucide-react'
import AttendeeShell from '../../components/dashboard/AttendeeShell'
import ContactsPermission from '../../components/attendee/ContactsPermission'
import RadarModeSelector, { type RadarMode } from '../../components/attendee/RadarModeSelector'
import MapScene from '../../components/attendee/MapScene'
import NotifyPreferences from '../../components/attendee/NotifyPreferences'

const GOING = [
  { name: 'Sam Okello', event: 'Freshers Block Party', when: 'Sat, 8:00 PM' },
  { name: 'Trevor K.', event: 'Cultural Night — Main Hall', when: 'In 3 days' },
  { name: 'Nia Auma', event: 'Freshers Block Party', when: 'Sat, 8:00 PM' }
]

const CHECKED_IN = [
  { name: 'Sam Okello', event: 'Freshers Block Party', since: '12 min ago' },
  { name: 'Kato B.', event: 'Freshers Block Party', since: '40 min ago' }
]

const CREW = ['Sam Okello', 'Trevor K.', 'Kato B.']

export default function PartyRadar() {
  const [contactsGranted, setContactsGranted] = useState(false)
  const [mode, setMode] = useState<RadarMode>('going')
  const [notifyOnBuy, setNotifyOnBuy] = useState(true)
  const [notifyOnCheckIn, setNotifyOnCheckIn] = useState(true)

  return (
    <AttendeeShell title="Party Radar">
      <div className="mb-6 flex items-center gap-2">
        <Radar size={20} className="text-violet-600" />
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Party Radar</h2>
          <p className="text-sm text-slate-500">See where your people are, your way</p>
        </div>
      </div>

      {!contactsGranted ? (
        <ContactsPermission onGrant={() => setContactsGranted(true)} />
      ) : (
        <div className="flex flex-col gap-5 lg:gap-6">
          <RadarModeSelector mode={mode} onChange={setMode} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
              {mode === 'nearby' && (
                <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-4">
                  <MapScene />
                </div>
              )}

              {mode === 'going' && (
                <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                  <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                    <Ticket size={15} className="text-violet-600" />
                    <h3 className="font-bold text-slate-900">Going / Bought Tickets</h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {GOING.map((p) => (
                      <div key={p.name + p.event} className="flex items-center gap-3.5 px-6 py-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyanx-400 flex items-center justify-center text-white text-sm font-bold shrink-0">
                          {p.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-900 truncate">{p.name}</p>
                          <p className="text-xs text-slate-400">
                            Going to {p.event} · {p.when}
                          </p>
                        </div>
                        <button className="shrink-0 text-xs font-semibold text-violet-600 hover:text-violet-700 px-3 py-1.5 rounded-lg hover:bg-violet-50 transition-colors">
                          + Crew
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mode === 'checked-in' && (
                <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                  <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                    <UserCheck size={15} className="text-emerald-600" />
                    <h3 className="font-bold text-slate-900">Checked In Right Now</h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {CHECKED_IN.map((p) => (
                      <div key={p.name + p.event} className="flex items-center gap-3.5 px-6 py-4">
                        <div className="relative shrink-0">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyanx-400 flex items-center justify-center text-white text-sm font-bold">
                            {p.name.charAt(0)}
                          </div>
                          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-900 truncate">{p.name}</p>
                          <p className="text-xs text-slate-400">
                            At {p.event} · checked in {p.since}
                          </p>
                        </div>
                        <button className="shrink-0 text-xs font-semibold text-violet-600 hover:text-violet-700 px-3 py-1.5 rounded-lg hover:bg-violet-50 transition-colors">
                          + Crew
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <NotifyPreferences
                notifyOnBuy={notifyOnBuy}
                notifyOnCheckIn={notifyOnCheckIn}
                onToggleBuy={() => setNotifyOnBuy((v) => !v)}
                onToggleCheckIn={() => setNotifyOnCheckIn((v) => !v)}
              />
            </div>

            <div className="flex flex-col gap-5 lg:gap-6">
              {/* your crew */}
              <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Users size={15} className="text-fuchsia-500" />
                    <h3 className="font-bold text-slate-900">Your Crew</h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{CREW.length}</span>
                </div>
                <div className="p-4 flex flex-col gap-2">
                  {CREW.map((name) => (
                    <div key={name} className="flex items-center gap-3 px-2 py-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                        {name.charAt(0)}
                      </div>
                      <p className="text-sm font-medium text-slate-700">{name}</p>
                    </div>
                  ))}
                  <button className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-slate-200 text-sm font-medium text-slate-500 hover:border-violet-300 hover:text-violet-600 transition-colors">
                    <UserPlus size={15} />
                    Add to Crew
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-50 text-sm font-medium text-violet-600 hover:bg-violet-100 transition-colors">
                    <MessageCircle size={15} />
                    Crew Chat
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-5 flex items-start gap-2.5">
                <ShieldCheck size={17} className="text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 leading-relaxed">
                  Only mutual TurnUp contacts can see your activity. Turn off Radar anytime from
                  here — it never runs in the background without your say.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </AttendeeShell>
  )
}