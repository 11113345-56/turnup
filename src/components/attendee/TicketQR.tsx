function seedFrom(str: string) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

export default function TicketQR({ seed, size = 120 }: { seed: string; size?: number }) {
  const cells = 9
  const s = seedFrom(seed)
  const cellSize = size / cells

  const filled = Array.from({ length: cells * cells }).map((_, i) => {
    // deterministic pseudo-random per cell, mirrored for a QR-ish look
    const col = i % cells
    const row = Math.floor(i / cells)
    const mirroredCol = col > cells / 2 ? cells - 1 - col : col
    const bit = (s >> ((row * 5 + mirroredCol) % 30)) & 1
    return bit === 1
  })

  const isFinder = (row: number, col: number) =>
    (row < 3 && col < 3) || (row < 3 && col > cells - 4) || (row > cells - 4 && col < 3)

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg bg-white">
      {Array.from({ length: cells }).map((_, row) =>
        Array.from({ length: cells }).map((_, col) => {
          const idx = row * cells + col
          if (isFinder(row, col)) return null
          if (!filled[idx]) return null
          return (
            <rect
              key={idx}
              x={col * cellSize}
              y={row * cellSize}
              width={cellSize}
              height={cellSize}
              fill="#0a0e1a"
            />
          )
        })
      )}
      {/* finder squares, like a real QR code's corner markers */}
      {[
        [0, 0],
        [0, cells - 3],
        [cells - 3, 0]
      ].map(([r, c]) => (
        <g key={`${r}-${c}`}>
          <rect x={c * cellSize} y={r * cellSize} width={cellSize * 3} height={cellSize * 3} fill="#0a0e1a" />
          <rect
            x={c * cellSize + cellSize * 0.6}
            y={r * cellSize + cellSize * 0.6}
            width={cellSize * 1.8}
            height={cellSize * 1.8}
            fill="#fff"
          />
          <rect
            x={c * cellSize + cellSize * 1.1}
            y={r * cellSize + cellSize * 1.1}
            width={cellSize * 0.8}
            height={cellSize * 0.8}
            fill="#0a0e1a"
          />
        </g>
      ))}
    </svg>
  )
}