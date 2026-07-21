import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, CalendarPlus, Image as ImageIcon } from 'lucide-react'
import OrganiserShell from '../../components/dashboard/OrganiserShell'

const CATEGORIES = ['Party', 'Concert', 'Cultural Night', 'Sports', 'Workshop', 'Other']

export default function CreateEvent() {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [cover, setCover] = useState('')
  const [form, setForm] = useState({
    title: '',
    category: CATEGORIES[0],
    description: '',
    date: '',
    time: '',
    venue: '',
    generalPrice: '',
    vipPrice: '',
    capacity: ''
  })
  const [submitting, setSubmitting] = useState(false)

  const update = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }))

  const canPublish = form.title.trim().length > 2 && form.date && form.venue.trim().length > 2

  const handleCover = (file: File | undefined) => {
    if (!file) return
    setCover(URL.createObjectURL(file))
  }

  const handlePublish = () => {
    if (!canPublish) return
    setSubmitting(true)
    // Mock publish — wire up to a real events API later.
    setTimeout(() => navigate('/dashboard/organiser/events'), 900)
  }

  return (
    <OrganiserShell title="Create Event">
      <div className="max-w-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-extrabold text-slate-900">New Event</h2>
          <p className="text-sm text-slate-500 mt-1">
            Fill in the details below — you can edit everything after publishing.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Cover image */}
          <div>
            <label className="text-xs font-medium text-slate-500">Cover Image</label>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleCover(e.target.files?.[0])}
            />
            {!cover ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-1.5 w-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-violet-400 transition-colors py-10 flex flex-col items-center justify-center gap-2"
              >
                <div className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center">
                  <UploadCloud size={20} className="text-violet-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">Upload a cover photo</p>
                <p className="text-xs text-slate-400">Recommended 1200×630px</p>
              </button>
            ) : (
              <div className="mt-1.5 relative rounded-2xl overflow-hidden border border-slate-200">
                <img src={cover} alt="Event cover preview" className="w-full h-48 object-cover" />
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/95 backdrop-blur px-3.5 py-2 rounded-full text-xs font-medium text-slate-700 shadow-md hover:bg-white transition-colors"
                >
                  <ImageIcon size={14} />
                  Change
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500">Event Title</label>
            <input
              value={form.title}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="Freshers Block Party"
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500">Category</label>
            <select
              value={form.category}
              onChange={(e) => update({ category: e.target.value })}
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Tell people what to expect…"
              rows={4}
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-500">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => update({ date: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Time</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => update({ time: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500">Venue</label>
            <input
              value={form.venue}
              onChange={(e) => update({ venue: e.target.value })}
              placeholder="Main Campus Grounds"
              className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-500">General (UGX)</label>
              <input
                type="number"
                value={form.generalPrice}
                onChange={(e) => update({ generalPrice: e.target.value })}
                placeholder="15,000"
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">VIP (UGX)</label>
              <input
                type="number"
                value={form.vipPrice}
                onChange={(e) => update({ vipPrice: e.target.value })}
                placeholder="40,000"
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Capacity</label>
              <input
                type="number"
                value={form.capacity}
                onChange={(e) => update({ capacity: e.target.value })}
                placeholder="500"
                className="mt-1.5 w-full rounded-xl bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={!canPublish || submitting}
            onClick={handlePublish}
            className="mt-2 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 disabled:opacity-40 disabled:shadow-none active:scale-[0.98] transition-all"
          >
            <CalendarPlus size={18} />
            {submitting ? 'Publishing…' : 'Publish Event'}
          </button>
        </div>
      </div>
    </OrganiserShell>
  )
}