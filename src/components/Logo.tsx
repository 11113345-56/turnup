import { Zap } from 'lucide-react'

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <div
      className="rounded-xl bg-gradient-to-br from-violet-500 to-cyanx-400 flex items-center justify-center shadow-glow shrink-0"
      style={{ width: size, height: size }}
    >
      <Zap
        className="text-white"
        fill="currentColor"
        size={size * 0.55}
        strokeWidth={0}
      />
    </div>
  )
}
