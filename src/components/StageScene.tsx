import { useState } from 'react'

// Concert crowd silhouettes with hands up against stage lights
const IMG =
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80'

export default function StageScene() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className="w-full h-full bg-gradient-to-br from-cyan-700 via-ink-800 to-ink-900" />
  }

  return (
    <img
      src={IMG}
      alt="Crowd with hands raised at a concert, stage lights overhead"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
      loading="lazy"
    />
  )
}
