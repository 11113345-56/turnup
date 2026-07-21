import { useState, useEffect } from 'react'

// Default photo — drop your own file at: public/images/auth-background.jpg
const DEFAULT_IMG = '/images/auth-background.jpg'

interface Props {
  variant: 'dark' | 'light'
  image?: string
}

// Fixed to the viewport (not the card), so it's the background for the whole
// tab — visible both inside the framed card and in the page area around it.
export default function AuthBackground({ variant, image }: Props) {
  const [failed, setFailed] = useState(false)
  const light = variant === 'light'
  const src = image ?? DEFAULT_IMG

  // Reset the failed state when the image source changes (e.g. switching
  // the Sign In role tab from Attendee to Organiser), so a new src gets a
  // fresh chance to load instead of staying stuck on the fallback.
  useEffect(() => {
    setFailed(false)
  }, [src])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {!failed && (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      )}
      {failed && (
        <div
          className={`w-full h-full ${
            light
              ? 'bg-gradient-to-br from-indigo-100 via-slate-50 to-violet-100'
              : 'bg-gradient-to-br from-violet-950 via-ink-900 to-ink-950'
          }`}
        />
      )}
      {light ? (
        <div className="absolute inset-0 bg-black/15" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/50 via-ink-900/60 to-ink-900/90" />
      )}
    </div>
  )
}