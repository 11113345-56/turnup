import { ShieldCheck, Briefcase } from 'lucide-react'

export default function VerifyBadgeCard() {
  return (
    <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
      <div className="bg-gradient-to-br from-slate-900 to-violet-950 px-6 py-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
            <Briefcase size={22} />
          </div>
          <div>
            <h3 className="font-extrabold text-lg leading-snug">Get more bookings</h3>
            <p className="text-white/60 text-sm mt-1">
              Verified providers get 3x more booking requests from organisers.
            </p>
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button className="flex-1 flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 rounded-xl py-2.5 text-sm font-semibold transition-colors">
            <ShieldCheck size={16} />
            Get Verified — UGX 15,000
          </button>
        </div>
      </div>
    </div>
  )
}