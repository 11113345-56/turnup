import { motion } from 'framer-motion'

interface Blip {
  name: string
  angle: number // degrees
  distance: number // 0-1, fraction of radius
  color: string
}

const BLIPS: Blip[] = [
  { name: 'Sam', angle: 20, distance: 0.35, color: '#a78bfa' },
  { name: 'Trevor', angle: 100, distance: 0.6, color: '#22d3ee' },
  { name: 'Nia', angle: 200, distance: 0.45, color: '#f472b6' },
  { name: 'Kato', angle: 280, distance: 0.75, color: '#facc15' }
]

export default function RadarVisual() {
  const size = 280
  const center = size / 2
  const radius = size / 2 - 20

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <radialGradient id="radarBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={center} cy={center} r={radius} fill="url(#radarBg)" />
        {[0.33, 0.66, 1].map((f) => (
          <circle
            key={f}
            cx={center}
            cy={center}
            r={radius * f}
            fill="none"
            stroke="#8b5cf6"
            strokeOpacity="0.15"
            strokeWidth="1"
          />
        ))}

        {/* sweeping pulse rings */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={center}
            cy={center}
            r={20}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="1.5"
            initial={{ r: 20, opacity: 0.6 }}
            animate={{ r: radius, opacity: 0 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: i * 1 }}
          />
        ))}

        {/* you, at the center */}
        <circle cx={center} cy={center} r={8} fill="#7c3aed" />
        <circle cx={center} cy={center} r={8} fill="none" stroke="#fff" strokeWidth="2" />

        {/* friends */}
        {BLIPS.map((b) => {
          const rad = (b.angle * Math.PI) / 180
          const x = center + Math.cos(rad) * radius * b.distance
          const y = center + Math.sin(rad) * radius * b.distance
          return (
            <g key={b.name}>
              <motion.circle
                cx={x}
                cy={y}
                r={6}
                fill={b.color}
                initial={{ scale: 0.8 }}
                animate={{ scale: [0.8, 1.15, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <text x={x} y={y - 12} textAnchor="middle" fontSize="10" fill="#475569" fontWeight={600}>
                {b.name}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}