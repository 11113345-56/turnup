import { useState } from 'react'

// Friends celebrating together, hands up, colorful party lighting
const IMG =
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80'

export default function CrowdScene() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className="w-full h-full bg-gradient-to-br from-violet-700 via-ink-800 to-ink-900" />
  }

  return (
    <img
      src={IMG}
      alt="Friends laughing and celebrating together at a campus event"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
      loading="lazy"
    />
  )
}
