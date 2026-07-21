import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import SidebarContent from './SidebarContent'

interface Props {
  open: boolean
  onClose: () => void
  userName: string
  userId: string
  role: 'attendee' | 'organiser' | 'provider'
}

// Mobile-only overlay drawer. On lg+ screens the sidebar is shown permanently
// instead (see StaticSidebar), so this never renders there.
export default function SideDrawer({ open, onClose, userName, userId, role }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 w-[300px] bg-gradient-to-b from-ink-900 to-violet-950 z-50 flex flex-col"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-4 text-white/50 hover:text-white transition-colors z-10"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            <SidebarContent userName={userName} userId={userId} role={role} onNavigate={onClose} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}