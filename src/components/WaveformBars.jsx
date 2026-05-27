const HEIGHTS = [0.4, 0.75, 1.0, 0.8, 0.5, 0.9, 0.55]

export function WaveformBars({ color = '#4aa064', barCount = 7 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 26 }}>
      {HEIGHTS.slice(0, barCount).map((h, i) => (
        <div
          key={i}
          className="wave-bar"
          style={{
            width: 3,
            height: `${h * 22}px`,
            borderRadius: 2,
            background: color,
            animationDuration: `${0.68 + i * 0.07}s`,
            animationDelay:    `${i * 0.06}s`,
          }}
        />
      ))}
    </div>
  )
}
