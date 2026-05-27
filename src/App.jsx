import { useEffect, useRef } from 'react'
import { useMandu }        from './hooks/useMandu'
import { MessageBubble }   from './components/MessageBubble'
import { ThinkingDots }    from './components/ThinkingDots'
import { WaveformBars }    from './components/WaveformBars'
import { MicButton }       from './components/MicButton'
import { LangBadge }       from './components/LangBadge'

export default function App() {
  const { messages, status, liveText, lang, error, supported, toggleMic } = useMandu()

  const isListening = status === 'listening'
  const isThinking  = status === 'thinking'
  const isSpeaking  = status === 'speaking'

  const bottomRef = useRef(null)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, status])

  /* ── Status text shown above mic button ─────── */
  const statusText = () => {
    if (!supported)  return 'Use Chrome or Edge for voice'
    if (isListening && liveText) return liveText
    if (isListening) return 'Listening…'
    if (isThinking)  return 'Thinking…'
    if (isSpeaking)  return 'Mandu is speaking — tap to skip'
    if (error)       return error
    return 'tap mic · speak freely · EN or DE'
  }

  const statusColor = error && !isListening
    ? 'rgba(220,80,80,0.75)'
    : isListening && liveText
    ? '#f0ead8'
    : isSpeaking
    ? 'rgba(74,160,100,0.75)'
    : 'rgba(240,234,216,0.3)'

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100vh', width: '100%',
      background: '#0b1a0b',
      fontFamily: "'DM Sans', system-ui, sans-serif",
      color: '#f0ead8',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Ambient top glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 300,
        background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(201,168,76,0.04) 0%, transparent 100%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ── HEADER ───────────────────────────── */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '13px 22px',
        borderBottom: '1px solid rgba(201,168,76,0.1)',
        background: 'rgba(11,26,11,0.97)',
        backdropFilter: 'blur(12px)',
        position: 'relative', zIndex: 10, flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(201,168,76,0.12)',
            border: '1px solid rgba(201,168,76,0.32)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#c9a84c', fontSize: 15, fontWeight: 600,
            fontFamily: "'Cormorant Garamond', serif",
          }}>M</div>
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 26, fontWeight: 600,
            color: '#c9a84c', letterSpacing: '0.07em',
          }}>mandu</span>
          <span style={{
            fontSize: 10.5, color: 'rgba(240,234,216,0.3)',
            fontWeight: 300, letterSpacing: '0.13em', marginLeft: 2,
          }}>LANGUAGE TUTOR</span>
        </div>

        {/* Right side: waveform + lang badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {isSpeaking && <WaveformBars color="#4aa064" />}
          <LangBadge lang={lang} />
        </div>
      </header>

      {/* ── MESSAGES ─────────────────────────── */}
      <div style={{
        flex: 1, overflowY: 'auto',
        padding: '18px 14px 8px',
        display: 'flex', flexDirection: 'column', gap: 10,
        position: 'relative', zIndex: 1,
      }}>
        {messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isThinking && (
          <div className="msg-in" style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: 'rgba(201,168,76,0.12)',
              border: '1px solid rgba(201,168,76,0.32)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 600, color: '#c9a84c',
              fontFamily: 'serif', flexShrink: 0,
            }}>M</div>
            <div style={{
              padding: '12px 16px',
              borderRadius: '4px 18px 18px 18px',
              background: 'rgba(22,37,22,0.92)',
              border: '1px solid rgba(255,255,255,0.05)',
            }}>
              <ThinkingDots />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── STATUS BAR ───────────────────────── */}
      <div style={{
        minHeight: 34,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 24px',
        position: 'relative', zIndex: 5,
      }}>
        {isSpeaking ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <WaveformBars color="rgba(74,160,100,0.7)" barCount={5} />
            <span style={{ fontSize: 12, color: 'rgba(74,160,100,0.7)', letterSpacing: '0.05em' }}>
              Speaking…
            </span>
            <WaveformBars color="rgba(74,160,100,0.7)" barCount={5} />
          </div>
        ) : (
          <span
            className={isListening && !liveText ? 'blink' : ''}
            style={{
              fontSize: 12.5, textAlign: 'center',
              color: statusColor,
              fontStyle: (!isListening && !isSpeaking && !error) ? 'italic' : 'normal',
              letterSpacing: '0.04em',
              transition: 'color 0.3s',
              maxWidth: 340,
            }}
          >
            {statusText()}
          </span>
        )}
      </div>

      {/* ── MIC CONTROLS ─────────────────────── */}
      <div style={{
        padding: '10px 24px 26px',
        display: 'flex', justifyContent: 'center',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        background: 'rgba(11,26,11,0.96)',
        position: 'relative', zIndex: 10, flexShrink: 0,
      }}>
        <MicButton
          status={status}
          onClick={toggleMic}
          disabled={isThinking || !supported}
        />
      </div>
    </div>
  )
}
