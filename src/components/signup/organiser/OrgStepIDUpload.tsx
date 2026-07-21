import { useRef } from 'react'
import { ArrowRight, ArrowLeft, UploadCloud, RotateCcw, CreditCard } from 'lucide-react'
interface OrganiserFormData {
  idImage?: File
  idImagePreview?: string
  [key: string]: unknown
}

interface Props {
  data: OrganiserFormData
  update: (patch: Partial<OrganiserFormData>) => void
  onNext: () => void
  onBack: () => void
}

export default function OrgStepIDUpload({ data, update, onNext, onBack }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const canContinue = !!data.idImage

  const handleFile = (file: File | undefined) => {
    if (!file) return
    const preview = URL.createObjectURL(file)
    update({ idImage: file, idImagePreview: preview })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
        <CreditCard size={26} className="text-violet-400" />
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-white">Upload your National ID</h2>
        <p className="mt-1.5 text-sm text-white/60 leading-relaxed">
          We'll cross-check the name and NIN on the card against what you entered. Make sure
          all four corners and the text are clear and readable.
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!data.idImagePreview ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-2xl border-2 border-dashed border-white/15 bg-white/5 hover:bg-white/10 hover:border-violet-400 transition-colors py-12 flex flex-col items-center justify-center gap-3"
        >
          <div className="w-12 h-12 rounded-full bg-ink-800 flex items-center justify-center">
            <UploadCloud size={22} className="text-violet-400" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-white/90">Tap to upload or take a photo</p>
            <p className="text-xs text-white/40 mt-1">JPG or PNG, max 10MB</p>
          </div>
        </button>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-white/15">
          <img src={data.idImagePreview} alt="Uploaded National ID" className="w-full max-h-64 object-cover" />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-ink-900/90 backdrop-blur px-3.5 py-2 rounded-full text-xs font-medium text-white shadow-md hover:bg-ink-900 transition-colors"
          >
            <RotateCcw size={14} />
            Retake
          </button>
        </div>
      )}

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
          disabled={!canContinue}
          onClick={onNext}
          className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 text-white font-semibold flex items-center justify-center gap-2 shadow-glow disabled:opacity-40 disabled:shadow-none active:scale-[0.98] transition-all"
        >
          Continue
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}