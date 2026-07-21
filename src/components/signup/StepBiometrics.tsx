import { useState } from 'react'
import { ArrowRight, ArrowLeft, Fingerprint, CheckCircle2 } from 'lucide-react'
import type { AttendeeFormData } from './types'

interface Props {
  data: AttendeeFormData
  update: (patch: Partial<AttendeeFormData>) => void
  onNext: () => void
  onBack: () => void
}

export default function StepBiometrics({ data, update, onNext, onBack }: Props) {
  const [scanning, setScanning] = useState(false)

  const handleEnable = () => {
    setScanning(true)
    // Simulated capture — wire up to the WebAuthn/passkey API when auth is connected.
    setTimeout(() => {
      setScanning(false)
      update({ biometricsEnabled: true })
    }, 1400)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
        <Fingerprint size={26} className="text-violet-400" />
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-white">Set up biometrics</h2>
        <p className="mt-1.5 text-sm text-white/60 leading-relaxed">
          Sign in faster next time with your fingerprint or face — no password needed.
          You can always turn this off later in settings.
        </p>
      </div>

      <div className="rounded-2xl border border-white/15 bg-white/5 py-10 flex flex-col items-center justify-center gap-4">
        <button
          type="button"
          onClick={handleEnable}
          disabled={scanning || data.biometricsEnabled}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
            data.biometricsEnabled
              ? 'bg-emerald-500'
              : scanning
              ? 'bg-violet-500/30 animate-pulse'
              : 'bg-gradient-to-br from-violet-600 to-violet-400 shadow-glow active:scale-95'
          }`}
        >
          {data.biometricsEnabled ? (
            <CheckCircle2 size={32} className="text-white" />
          ) : (
            <Fingerprint size={32} className="text-white" />
          )}
        </button>
        <p className="text-sm font-medium text-white/70">
          {data.biometricsEnabled
            ? 'Biometrics enabled'
            : scanning
            ? 'Scanning…'
            : 'Tap to enable biometric sign-in'}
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
          type="button"
          onClick={onNext}
          className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 text-white font-semibold flex items-center justify-center gap-2 shadow-glow active:scale-[0.98] transition-all"
        >
          {data.biometricsEnabled ? 'Continue' : 'Skip for now'}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}