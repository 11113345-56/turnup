interface Props {
  step: number
  total: number
  labels: string[]
}

export default function SignupProgress({ step, total, labels }: Props) {
  return (
    <div>
      <div className="flex items-center gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className="flex-1 flex items-center gap-2">
            <div
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                i <= step ? 'bg-violet-500' : 'bg-white/15'
              }`}
            />
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs font-medium text-white/50">
        Step {step + 1} of {total} — {labels[step]}
      </p>
    </div>
  )
}