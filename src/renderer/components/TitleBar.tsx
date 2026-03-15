import React from 'react'

interface Props {
  loading: boolean
}

export function TitleBar({ loading }: Props) {
  return (
    <div style={{
      height: '40px',
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      // @ts-ignore - webkit-specific
      WebkitAppRegion: 'drag',
      userSelect: 'none',
      flexShrink: 0,
      gap: '10px'
    }}>
      {/* App icon placeholder */}
      <div style={{
        width: '20px', height: '20px',
        background: 'linear-gradient(135deg, var(--accent), #7b4fe8)',
        borderRadius: '4px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: '11px', fontWeight: 800, color: 'white'
      }}>P</div>

      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>
        Port Killer
      </span>
      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
        Network Port Manager
      </span>

      {loading && (
        <div style={{
          marginLeft: '8px',
          width: '14px', height: '14px',
          border: '2px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 0.7s linear infinite'
        }} />
      )}

      {/* Window controls */}
      <div style={{
        marginLeft: 'auto',
        display: 'flex',
        gap: '2px',
        // @ts-ignore
        WebkitAppRegion: 'no-drag'
      }}>
        <WinBtn label="−" title="Minimize" action="minimize" />
        <WinBtn label="□" title="Maximize" action="maximize" />
        <WinBtn label="✕" title="Close" action="close" danger />
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function WinBtn({ label, title, action, danger }: {
  label: string; title: string; action: 'minimize' | 'maximize' | 'close'; danger?: boolean
}) {
  const [hovered, setHovered] = React.useState(false)
  return (
    <button
      title={title}
      onClick={() => window.portKiller[action]()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '36px', height: '32px',
        border: 'none',
        borderRadius: 'var(--radius-sm)',
        background: hovered ? (danger ? 'var(--danger)' : 'var(--surface-hover)') : 'transparent',
        color: hovered && danger ? 'white' : 'var(--text-muted)',
        cursor: 'pointer',
        fontSize: danger ? '13px' : '16px',
        lineHeight: 1,
        transition: 'background 0.1s, color 0.1s',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >{label}</button>
  )
}
