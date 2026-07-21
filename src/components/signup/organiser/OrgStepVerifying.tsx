import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle2, ArrowRight } from 'lucide-react'
export interface OrganiserFormData {
  fullName: string
  orgName?: string
  [key: string]: unknown
}

export default function OrgStepVerifying({ data }: { data: OrganiserFormData }) {
  const [done, setDone] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="flex flex-col items-center text-center gap-6 py-6">
      {!done ? (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-full border-4 border-white/15 border-t-violet-400"
          />
          <div>
            <h2 className="text-xl font-extrabold text-white">Verifying your identity</h2>
            <p className="mt-2 text-sm text-white/60 max-w-xs">
              Matching your name and NIN against your uploaded ID. This usually takes a few
              seconds.
            </p>
          </div>
          <div className="w-full max-w-xs flex flex-col gap-2 text-left">
            <VerifyRow label="Name match" done />
            <VerifyRow label="NIN format" done />
            <VerifyRow label="ID document quality" done={false} />
          </div>
        </>
      ) : (
        <>
          <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">
              You're verified, {data.fullName.split(' ')[0] || 'there'}!
            </h2>
            <p className="mt-2 text-sm text-white/60 max-w-xs">
              {data.orgName || 'Your organisation'} is ready on TurnUp. Sign in to set up your
              first event.
            </p>
          </div>
          <div className="w-full max-w-xs rounded-xl bg-amber-400/10 border border-amber-400/20 px-4 py-3 text-left">
            <p className="text-xs text-amber-300 leading-relaxed">
              A one-time UGX 55,000 organiser registration fee applies before you can publish
              events — you'll be prompted for this after signing in.
            </p>
          </div>
          <button
            onClick={() => navigate('/signin')}
            className="w-full max-w-xs py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 text-white font-semibold flex items-center justify-center gap-2 shadow-glow active:scale-[0.98] transition-all"
          >
            Continue to Sign In
            <ArrowRight size={18} />
          </button>
        </>
      )}
    </div>
  )
}

function VerifyRow({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3">
      <span className="text-sm text-white/70">{label}</span>
      {done ? (
        <CheckCircle2 size={16} className="text-emerald-400" />
      ) : (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Loader2 size={16} className="text-violet-400" />
        </motion.div>
      )}
    </div>
  )
}