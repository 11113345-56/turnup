import { useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
interface OrganiserFormData {
  orgName: string
  fullName: string
  email: string
  phone: string
  password: string
}

interface Props {
  data: OrganiserFormData
  update: (patch: Partial<OrganiserFormData>) => void
  onNext: () => void
}

export default function OrgStepBasicInfo({ data, update, onNext }: Props) {
  const [showPassword, setShowPassword] = useState(false)

  const canContinue =
    data.orgName.trim().length > 1 &&
    data.fullName.trim().length > 1 &&
    /^\S+@\S+\.\S+$/.test(data.email) &&
    data.phone.trim().length >= 9 &&
    data.password.length >= 6

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (canContinue) onNext()
      }}
    >
      <div>
        <label className="text-xs text-white/50">Organisation / Event Brand Name</label>
        <input
          value={data.orgName}
          onChange={(e) => update({ orgName: e.target.value })}
          placeholder="e.g. Campus Vibes Entertainment"
          className="mt-1.5 w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors"
        />
      </div>

      <div>
        <label className="text-xs text-white/50">Full Name</label>
        <input
          value={data.fullName}
          onChange={(e) => update({ fullName: e.target.value })}
          placeholder="Jane Mukasa"
          className="mt-1.5 w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors"
        />
      </div>

      <div>
        <label className="text-xs text-white/50">Email Address</label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => update({ email: e.target.value })}
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors"
        />
      </div>

      <div>
        <label className="text-xs text-white/50">Phone Number</label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => update({ phone: e.target.value })}
          placeholder="+256 700 000 000"
          className="mt-1.5 w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors"
        />
      </div>

      <div>
        <label className="text-xs text-white/50">Password</label>
        <div className="mt-1.5 relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={data.password}
            onChange={(e) => update({ password: e.target.value })}
            placeholder="At least 6 characters"
            className="w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors pr-11"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={!canContinue}
        className="mt-2 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 text-white font-semibold flex items-center justify-center gap-2 shadow-glow disabled:opacity-40 disabled:shadow-none active:scale-[0.98] transition-all"
      >
        Continue
        <ArrowRight size={18} />
      </button>
    </form>
  )
}