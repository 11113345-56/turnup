import { useState } from 'react'

// Close-up fingerprint / biometric scan, ties to the "Verified. Secure." theme
const IMG =
  'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?auto=format&fit=crop&w=1000&q=80'

export default function SecureScene() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className="w-full h-full bg-gradient-to-br from-rose-700 via-ink-800 to-ink-900" />
  }

  return (
    <img
      src={IMG}
      alt="Close-up of a fingerprint biometric scan"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
      loading="lazy"
    />
  )
}
