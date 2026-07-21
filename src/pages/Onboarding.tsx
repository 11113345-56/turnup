import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles, Radar, Fingerprint } from 'lucide-react'
import CrowdScene from '../components/CrowdScene'
import StageScene from '../components/StageScene'
import SecureScene from '../components/SecureScene'

const SLIDES = [
  {
    scene: CrowdScene,
    icon: Sparkles,
    iconBg: 'from-violet-500 to-fuchsia-500',
    titleA: 'Campus Events,',
    titleB: 'Unleashed',
    titleBColor: 'text-violet-400',
    body: 'Discover the hottest shows, block parties, and cultural nights happening on and around your campus — all in one place.'
  },
  {
    scene: StageScene,
    icon: Radar,
    iconBg: 'from-cyan-400 to-sky-500',
    titleA: 'Party Radar',
    titleB: 'Finds Your Crew',
    titleBColor: 'text-cyanx-400',
    body: 'At any event, tap the radar to find who\u2019s nearby. Connect with your people, build your crew, and unlock exclusive perks together.'
  },
  {
    scene: SecureScene,
    icon: Fingerprint,
    iconBg: 'from-rose-500 to-pink-500',
    titleA: 'Verified.',
    titleB: 'Secure. Yours.',
    titleBColor: 'text-rose-400',
    body: 'Your ticket is an encrypted QR code. Your ID is biometrically verified. Campus-grade trust with nightlife-level energy.'
  }
]

export default function Onboarding() {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()
  const slide = SLIDES[index]
  const Scene = slide.scene
  const Icon = slide.icon
  const isLast = index === SLIDES.length - 1

  const handleNext = () => {
    if (isLast) {
      navigate('/signin')
    } else {
      setIndex((i) => i + 1)
    }
  }

  return (
    <div className="mobile-frame bg-ink-900 bg-radial-glow">
      <div className="content-col px-6 pt-6 pb-8">
      <div className="flex justify-end">
        <button
          onClick={() => navigate('/signin')}
          className="text-sm text-white/50 hover:text-white/80 transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="mt-4 flex-1 flex flex-col">
        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-ink-800">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Scene />
            </motion.div>
          </AnimatePresence>

          <div
            className={`absolute bottom-4 left-4 w-11 h-11 rounded-full bg-gradient-to-br ${slide.iconBg} flex items-center justify-center shadow-lg`}
          >
            <Icon size={20} className="text-white" strokeWidth={2} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <h2 className="text-3xl font-extrabold leading-tight">
              {slide.titleA}
              <br />
              <span className={slide.titleBColor}>{slide.titleB}</span>
            </h2>
            <p className="mt-4 text-white/60 leading-relaxed">{slide.body}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex-1" />

        <div className="flex gap-2 mt-8">
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-violet-500' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 font-semibold flex items-center justify-center gap-2 shadow-glow active:scale-[0.98] transition-transform"
        >
          {isLast ? "Let's Go" : 'Next'}
          <ArrowRight size={18} />
        </button>
      </div>
      </div>
    </div>
  )
}
