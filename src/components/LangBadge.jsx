import { Languages } from 'lucide-react'

export function LangBadge({ lang }) {
  const isDE = lang === 'DE'
  return (
    <div style={{
      padding: '4px 13px',
      borderRadius: 20,
      background: isDE ? 'rgba(201,168,76,0.13)' : 'rgba(74,160,100,0.12)',
      border:     `1px solid ${isDE ? 'rgba(201,168,76,0.35)' : 'rgba(74,160,100,0.35)'}`,
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.1em',
      color: isDE ? '#c9a84c' : '#4aa064',
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      transition: 'all 0.4s ease',
      userSelect: 'none',
    }}>
      <Languages size={11} />
      {lang}
    </div>
  )
}
