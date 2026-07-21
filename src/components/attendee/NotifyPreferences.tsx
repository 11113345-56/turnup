import { Bell } from 'lucide-react'

interface Props {
  notifyOnBuy: boolean
  notifyOnCheckIn: boolean
  onToggleBuy: () => void
  onToggleCheckIn: () => void
}

export default function NotifyPreferences({
  notifyOnBuy,
  notifyOnCheckIn,
  onToggleBuy,
  onToggleCheckIn
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <Bell size={15} className="text-violet-600" />
        <h3 className="font-bold text-slate-900 text-sm">Notify Me</h3>
      </div>

      <ToggleRow
        label="A friend buys a ticket"
        sub="Get a push notification when someone in your contacts is going"
        checked={notifyOnBuy}
        onChange={onToggleBuy}
      />
      <div className="h-px bg-slate-100 my-3" />
      <ToggleRow
        label="A friend checks in"
        sub="Get notified the moment a friend arrives at an event"
        checked={notifyOnCheckIn}
        onChange={onToggleCheckIn}
      />
    </div>
  )
}

function ToggleRow({
  label,
  sub,
  checked,
  onChange
}: {
  label: string
  sub: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
      </div>
      <button
        onClick={onChange}
        className={`shrink-0 w-11 h-6 rounded-full relative transition-colors ${
          checked ? 'bg-violet-600' : 'bg-slate-200'
        }`}
        aria-label={`Toggle ${label}`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  )
}