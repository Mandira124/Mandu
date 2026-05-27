import { Mic, MicOff, Volume2, Loader2, StopCircle } from 'lucide-react'

export function MicButton({ status, onClick, disabled }) {
  const isListening = status === 'listening'
  const isThinking  = status === 'thinking'
  const isSpeaking  = status === 'speaking'

  const bg = isListening
    ? 'linear-gradient(135deg, #c9a84c 0%, #8b6914 100%)'
    : isSpeaking
    ? 'linear-gradient(135deg, #4aa064 0%, #2a6b40 100%)'
    : 'rgba(201,168,76,0.1)'

  const border = isListening
    ? '2px solid rgba(201,168,76,0.65)'
    : isSpeaking
    ? '2px solid rgba(74,160,100,0.55)'
    : '1.5px solid rgba(201,168,76,0.28)'

  const icon = isThinking  ? <Loader2  size={26} color="rgba(201,168,76,0.7)" className="spin" />
             : isListening ? <MicOff   size={26} color="#0b1a0b" strokeWidth={2} />
             : isSpeaking  ? <StopCircle size={26} color="#fff" strokeWidth={1.8} />
                           : <Mic      size={26} color={disabled ? 'rgba(201,168,76,0.3)' : '#c9a84c'} strokeWidth={1.8} />

  const label = isListening ? 'Recording'
              : isSpeaking  ? 'Speaking — tap to skip'
              : isThinking  ? 'Processing…'
                            : 'Tap to speak'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

        {/* Pulse rings while listening */}
        {isListening && [0, 1].map(i => (
          <div
            key={i}
            className="pulse-ring"
            style={{
              position: 'absolute',
              width: 76, height: 76,
              borderRadius: '50%',
              border: '1.5px solid rgba(201,168,76,0.4)',
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* Glow ring while speaking */}
        {isSpeaking && (
          <div
            className="speak-glow"
            style={{
              position: 'absolute',
              width: 88, height: 88,
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Main button */}
        <button
          onClick={onClick}
          disabled={disabled}
          aria-label={label}
          style={{
            width: 72, height: 72,
            borderRadius: '50%',
            border,
            background: bg,
            cursor: disabled ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.25s ease',
            position: 'relative', zIndex: 1,
            opacity: isThinking ? 0.55 : 1,
            outline: 'none',
          }}
        >
          {icon}
        </button>
      </div>

      <span style={{
        fontSize: 10.5,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: isListening ? '#c9a84c'
             : isSpeaking  ? '#4aa064'
                           : 'rgba(240,234,216,0.25)',
        transition: 'color 0.3s',
        userSelect: 'none',
      }}>
        {label}
      </span>
    </div>
  )
}
