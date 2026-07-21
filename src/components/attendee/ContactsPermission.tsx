import { Users, ShieldCheck } from 'lucide-react'

export default function ContactsPermission({ onGrant }: { onGrant: () => void }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm py-14 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center mx-auto mb-4">
        <Users size={26} className="text-violet-600" />
      </div>
      <h3 className="text-lg font-bold text-slate-900">Find friends already on TurnUp</h3>
      <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
        Party Radar checks your contacts against TurnUp users to show you who's going, who's
        checked in, and who's nearby. We never post or message your contacts without asking.
      </p>
      <button
        onClick={onGrant}
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/20 active:scale-[0.98] transition-all"
      >
        <Users size={16} />
        Allow Contacts Access
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
        <ShieldCheck size={13} />
        You can revoke this anytime in Settings
      </p>
    </div>
  )
}