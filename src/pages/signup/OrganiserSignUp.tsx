import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import Logo from '../../components/Logo'
import AuthBackground from '../../components/AuthBackground'
import SignupProgress from '../../components/signup/SignupProgress'
import OrgStepBasicInfo from '../../components/signup/organiser/OrgStepBasicInfo'
import OrgStepNIN from '../../components/signup/organiser/OrgStepNIN'
import OrgStepIDUpload from '../../components/signup/organiser/OrgStepIDUpload'
import OrgStepBiometrics from '../../components/signup/organiser/OrgStepBiometrics'
import OrgStepVerifying from '../../components/signup/organiser/OrgStepVerifying'
import { emptyOrganiserForm, type OrganiserFormData } from '../../components/signup/organiser/types'

const LABELS = ['Your Info', 'National ID', 'Upload ID', 'Biometrics', 'Verifying']

export default function OrganiserSignUp() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<OrganiserFormData>(emptyOrganiserForm)

  const update = (patch: Partial<OrganiserFormData>) => setData((d) => ({ ...d, ...patch }))
  const next = () => setStep((s) => Math.min(s + 1, LABELS.length - 1))
  const back = () => (step === 0 ? navigate('/signin') : setStep((s) => s - 1))

  return (
    <div className="mobile-frame bg-radial-glow">
      <AuthBackground variant="dark" image="/images/auth-background-organiser.jpg" />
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

        <div className="mt-2">
          <span className="text-[10px] font-semibold tracking-wide text-violet-300 bg-violet-500/20 px-2 py-0.5 rounded-full inline-block">
            ORGANISER SIGN UP
          </span>
        </div>

        {step < 4 && (
          <div className="mt-4">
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
              {step === 0 && <OrgStepBasicInfo data={data} update={update} onNext={next} />}
              {step === 1 && <OrgStepNIN data={data as any} update={update as any} onNext={next} onBack={back} />}
              {step === 2 && <OrgStepIDUpload data={data as any} update={update} onNext={next} onBack={back} />}
              {step === 3 && <OrgStepBiometrics data={data as any} update={update} onNext={next} onBack={back} />}
              {step === 4 && <OrgStepVerifying data={data as any} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}