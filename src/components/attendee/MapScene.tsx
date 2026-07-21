import { motion } from 'framer-motion'

interface Pin {
  name: string
  x: number // 0-100, % across
  y: number // 0-100, % down
  color: string
}

const PINS: Pin[] = [
  { name: 'Sam', x: 30, y: 35, color: '#a78bfa' },
  { name: 'Trevor', x: 62, y: 25, color: '#22d3ee' },
  { name: 'Nia', x: 45, y: 65, color: '#f472b6' },
  { name: 'Kato', x: 75, y: 60, color: '#facc15' }
]

export default function MapScene() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-50 via-slate-50 to-violet-50 border border-slate-100">
      {/* stylized street grid, purely decorative */}
      <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 400 300">
        {[60, 140, 220, 300].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#c7d2fe" strokeWidth="2" />
        ))}
        {[50, 120, 190, 260].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#c7d2fe" strokeWidth="2" />
        ))}
      </svg>

      {/* you, at center */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <motion.div
          className="w-4 h-4 rounded-full bg-violet-600 border-2 border-white shadow-lg"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="mt-1 text-[10px] font-semibold text-violet-700 bg-white/80 px-1.5 py-0.5 rounded-full">
          You
        </span>
      </div>

      {/* friend pins */}
      {PINS.map((p) => (
        <div
          key={p.name}
          className="absolute flex flex-col items-center"
          style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div
            className="w-8 h-8 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[11px] font-bold text-white"
            style={{ backgroundColor: p.color }}
          >
            {p.name.charAt(0)}
          </div>
          <span className="mt-1 text-[10px] font-medium text-slate-600 bg-white/80 px-1.5 py-0.5 rounded-full whitespace-nowrap">
            {p.name}
          </span>
        </div>
      ))}
    </div>
  )
}