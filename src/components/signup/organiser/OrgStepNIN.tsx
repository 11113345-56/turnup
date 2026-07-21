import { ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react'

type OrganiserFormData = {
  nin: string
  [key: string]: unknown
}

interface Props {
  data: OrganiserFormData
  update: (patch: Partial<OrganiserFormData>) => void
  onNext: () => void
  onBack: () => void
}

export default function OrgStepNIN({ data, update, onNext, onBack }: Props) {
  const canContinue = data.nin.trim().length >= 10

  return (
    <div className="flex flex-col gap-6">
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
        <ShieldCheck size={26} className="text-violet-400" />
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-white">Verify your identity</h2>
        <p className="mt-1.5 text-sm text-white/60 leading-relaxed">
          Organisers run real, paid events on TurnUp, so we verify every account against a
          National Identification Number to keep the platform trustworthy.
        </p>
      </div>

      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (canContinue) onNext()
        }}
      >
        <div>
          <label className="text-xs text-white/50">National ID Number (NIN)</label>
          <input
            value={data.nin}
            onChange={(e) => update({ nin: e.target.value.toUpperCase() })}
            placeholder="CM XXXXXXXXXXXX"
            maxLength={20}
            className="mt-1.5 w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm tracking-wide text-white placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors"
          />
          <p className="mt-2 text-xs text-white/40">
            Found on your National ID card, just below your photo.
          </p>
        </div>

        <div className="flex gap-3 mt-2">
          <button
            type="button"
            onClick={onBack}
            className="py-4 px-5 rounded-2xl border border-white/15 text-white/70 font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="submit"
            disabled={!canContinue}
            className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 text-white font-semibold flex items-center justify-center gap-2 shadow-glow disabled:opacity-40 disabled:shadow-none active:scale-[0.98] transition-all"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </div>
  )
}