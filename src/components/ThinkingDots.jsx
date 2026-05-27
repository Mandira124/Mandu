export function ThinkingDots() {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '2px 0' }}>
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="dot"
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#c9a84c',
          }}
        />
      ))}
    </div>
  )
}
