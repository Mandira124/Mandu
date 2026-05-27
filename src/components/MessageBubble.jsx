export function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  const isDE   = message.lang === 'DE'

  return (
    <div
      className="msg-in"
      style={{
        display:        'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        alignItems:     'flex-end',
        gap: 8,
      }}
    >
      {/* Mandu avatar */}
      {!isUser && (
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'rgba(201,168,76,0.12)',
          border: '1px solid rgba(201,168,76,0.32)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 600, color: '#c9a84c',
          fontFamily: 'serif', flexShrink: 0,
        }}>
          M
        </div>
      )}

      {/* Bubble */}
      <div style={{
        maxWidth: '76%',
        padding: '10px 14px 8px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '4px 18px 18px 18px',
        background: isUser
          ? 'rgba(201,168,76,0.13)'
          : 'rgba(22,37,22,0.92)',
        border: isUser
          ? '1px solid rgba(201,168,76,0.22)'
          : '1px solid rgba(255,255,255,0.05)',
        fontSize: 14.5,
        lineHeight: 1.6,
        color: isUser ? '#f0ead8' : '#e4ddc9',
      }}>
        {message.content}

        <div style={{
          marginTop: 5,
          display: 'flex',
          justifyContent: isUser ? 'flex-end' : 'flex-start',
        }}>
          <span style={{
            fontSize: 9.5,
            letterSpacing: '0.09em',
            color: isDE
              ? 'rgba(201,168,76,0.45)'
              : 'rgba(74,160,100,0.45)',
            fontWeight: 500,
          }}>
            {message.lang}
          </span>
        </div>
      </div>

      {/* User avatar */}
      {isUser && (
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'rgba(201,168,76,0.1)',
          border: '1px solid rgba(201,168,76,0.22)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, fontWeight: 600, color: 'rgba(240,234,216,0.6)',
          flexShrink: 0,
        }}>
          Du
        </div>
      )}
    </div>
  )
}
