import { useState } from 'react'
import { Camera, ShieldCheck, Save, Fingerprint } from 'lucide-react'
import AttendeeShell from '../../components/dashboard/AttendeeShell'

export default function Profile() {
  const [form, setForm] = useState({
    fullName: 'Jane Mukasa',
    email: 'jane.mukasa@example.com',
    phone: '+256 700 000 000'
  })
  const [biometricsEnabled, setBiometricsEnabled] = useState(true)

  const update = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }))

  return (
    <AttendeeShell title="My Profile">
      <div className="max-w-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-extrabold text-slate-900">Profile</h2>
          <p className="text-sm text-slate-500 mt-1">Manage your account details</p>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-6 flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-cyanx-400 flex items-center justify-center text-white text-xl font-bold">
              {form.fullName.charAt(0)}
            </div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
              <Camera size={12} className="text-slate-500" />
            </button>
          </div>
          <div>
            <p className="font-bold text-slate-900">{form.fullName}</p>
            <p className="text-xs text-slate-500">TURNUP-2026-0417</p>
            <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ShieldCheck size={11} />
              Identity Verified
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-6 flex flex-col gap-5 mb-6">
          <div>
            <label className="text-xs font-medium text-slate-500">Full Name</label>
            <input
              value={form.fullName}
              onChange={(e) => update({ fullName: e.target.value })}
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">Email Address</label>
            <input
              value={form.email}
              onChange={(e) => update({ email: e.target.value })}
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">Phone Number</label>
            <input
              value={form.phone}
              onChange={(e) => update({ phone: e.target.value })}
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
            />
          </div>

          <button className="mt-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 active:scale-[0.98] transition-all">
            <Save size={16} />
            Save Changes
          </button>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center shrink-0">
              <Fingerprint size={18} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Biometric Sign-In</p>
              <p className="text-xs text-slate-500 mt-0.5">Use fingerprint or face to sign in faster</p>
            </div>
          </div>
          <button
            onClick={() => setBiometricsEnabled((v) => !v)}
            className={`shrink-0 w-11 h-6 rounded-full relative transition-colors ${
              biometricsEnabled ? 'bg-violet-600' : 'bg-slate-200'
            }`}
            aria-label="Toggle biometric sign-in"
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                biometricsEnabled ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>
    </AttendeeShell>
  )
}