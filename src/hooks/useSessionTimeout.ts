import { useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const TIMEOUT_MS = 2 * 60 * 1000 // 2 minutes

/**
 * Protects everything under /dashboard: if the person leaves the tab/app
 * for 2+ minutes (visibility hidden) or is simply inactive for 2 minutes
 * while the tab is open, they're sent back to Sign In on return.
 *
 * Call this once, at the top level (inside App.tsx), so it isn't reset by
 * page-to-page navigation between dashboard routes.
 */
export default function useSessionTimeout() {
  const navigate = useNavigate()
  const location = useLocation()
  const hiddenAtRef = useRef<number | null>(null)
  const timerRef = useRef<number | null>(null)

  const isProtected = location.pathname.startsWith('/dashboard')

  useEffect(() => {
    if (!isProtected) {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      return
    }

    const goToSignIn = () => navigate('/signin')

    const resetTimer = () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(goToSignIn, TIMEOUT_MS)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        hiddenAtRef.current = Date.now()
      } else if (hiddenAtRef.current) {
        const elapsed = Date.now() - hiddenAtRef.current
        hiddenAtRef.current = null
        if (elapsed >= TIMEOUT_MS) {
          goToSignIn()
        } else {
          resetTimer()
        }
      }
    }

    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart']
    activityEvents.forEach((e) => window.addEventListener(e, resetTimer))
    document.addEventListener('visibilitychange', handleVisibility)

    resetTimer()

    return () => {
      activityEvents.forEach((e) => window.removeEventListener(e, resetTimer))
      document.removeEventListener('visibilitychange', handleVisibility)
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isProtected])
}