import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import Logo from '../../components/Logo'
import AuthBackground from '../../components/AuthBackground'
import SignupProgress from '../../components/signup/SignupProgress'
import StepBasicInfo from '../../components/signup/StepBasicInfo'
import StepNin from '../../components/signup/StepNIN'
import StepIDUpload from '../../components/signup/StepIDUpload'
import StepBiometrics from '../../components/signup/StepBiometrics'
import StepVerifying from '../../components/signup/StepVerifying'
import { emptyAttendeeForm, type AttendeeFormData } from '../../components/signup/types'

const LABELS = ['Your Info', 'National ID', 'Upload ID', 'Biometrics', 'Verifying']

export default function AttendeeSignUp() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<AttendeeFormData>(emptyAttendeeForm)

  const update = (patch: Partial<AttendeeFormData>) => setData((d) => ({ ...d, ...patch }))
  const next = () => setStep((s) => Math.min(s + 1, LABELS.length - 1))
  const back = () => (step === 0 ? navigate('/signin') : setStep((s) => s - 1))

  return (
    <div className="mobile-frame bg-radial-glow">
      <AuthBackground variant="dark" />
      <div className="content-col px-6 pt-6 pb-10">
        <div className="flex items-center justify-between">
          <button
            onClick={back}
            className="flex items-center gap-1 text-sm text-white/50 hover:text-white/80 transition-colors"
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <div className="flex items-center gap-2">
            <Logo size={30} />
            <span className="font-extrabold tracking-wide text-sm">TURNUP</span>
          </div>
        </div>

        {step < 4 && (
          <div className="mt-6">
            <SignupProgress step={step} total={4} labels={LABELS} />
          </div>
        )}

        <div className="mt-8 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && <StepBasicInfo data={data} update={update} onNext={next} />}
              {step === 1 && <StepNin data={data} update={update} onNext={next} onBack={back} />}
              {step === 2 && <StepIDUpload data={data} update={update} onNext={next} onBack={back} />}
              {step === 3 && <StepBiometrics data={data} update={update} onNext={next} onBack={back} />}
              {step === 4 && <StepVerifying data={data} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}