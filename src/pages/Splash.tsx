import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

export default function Splash() {
  const navigate = useNavigate()
  const [shakeDone, setShakeDone] = useState(false)

  useEffect(() => {
    const shakeTimer = setTimeout(() => setShakeDone(true), 650)
    const navTimer = setTimeout(() => navigate('/onboarding'), 3000)
    return () => {
      clearTimeout(shakeTimer)
      clearTimeout(navTimer)
    }
  }, [navigate])

  return (
    <div className="mobile-frame bg-ink-900 items-center justify-center relative">
      {/* ambient stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white/40"
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              top: `${(i * 53) % 100}%`,
              left: `${(i * 31) % 100}%`,
              opacity: 0.3 + (i % 5) * 0.1
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center">
        {/* pulsing radar rings */}
        <div className="absolute inset-0 flex items-center justify-center -z-0">
          {[0, 0.6, 1.2].map((delay) => (
            <span
              key={delay}
              className="absolute w-24 h-24 rounded-full border border-violet-500/40 animate-pulse-ring"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>

        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 to-cyanx-400 flex items-center justify-center shadow-glow relative z-10">
          <Zap size={44} className="text-white" fill="currentColor" strokeWidth={0} />
        </div>

        <motion.h1
          className="mt-8 text-4xl font-extrabold tracking-wide relative z-10"
          animate={!shakeDone ? { x: [0, -10, 0, 10, 0] } : { x: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          TURNUP
        </motion.h1>

        <p className="mt-2 text-sm text-white/50 tracking-wide relative z-10">
          your campus. your scene.
        </p>
      </div>

      <div className="absolute bottom-14 w-24 h-1 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 to-cyanx-400"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 3, ease: 'linear' }}
        />
      </div>
    </div>
  )
}
