import React, { useState } from 'react'
import type { PortEntry } from '../types/port'

interface Props {
  entry: PortEntry
  onKillClick: (entry: PortEntry) => void
  even: boolean
}

function getStateBadgeClass(state: string): string {
  const s = state.toLowerCase()
  if (s === 'listen') return 'state-badge state-listen'
  if (s === 'established') return 'state-badge state-established'
  if (s === 'timewait') return 'state-badge state-timewait'
  if (s === 'closewait') return 'state-badge state-closewait'
  return 'state-badge state-other'
}

const COL = {
  proto:   '80px',
  port:    '80px',
  local:   '130px',
  remote:  '160px',
  state:   '120px',
  pid:     '70px',
  process: '1fr',
  action:  '90px'
}

const GRID = `${COL.proto} ${COL.port} ${COL.local} ${COL.remote} ${COL.state} ${COL.pid} ${COL.process} ${COL.action}`

export { GRID }

export function PortRow({ entry, onKillClick, even }: Props) {
  const [hovered, setHovered] = useState(false)
  const [killHovered, setKillHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: GRID,
        alignItems: 'center',
        padding: '0 16px',
        height: '38px',
        background: hovered ? 'var(--surface-hover)' : even ? 'var(--bg)' : 'rgba(255,255,255,0.015)',
        borderBottom: '1px solid rgba(46,50,72,0.4)',
        cursor: 'default',
        transition: 'background 0.1s',
        gap: '8px'
      }}
    >
      {/* Protocol */}
      <div>
        <span className={`badge badge-${entry.protocol.toLowerCase()}`}>
          {entry.protocol}
        </span>
      </div>

      {/* Local Port */}
      <div style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--accent)', fontSize: '13px' }}>
        {entry.localPort}
      </div>

      {/* Local Address */}
      <div style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-muted)',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {entry.localAddress || '—'}
      </div>

      {/* Remote */}
      <div style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-muted)',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {entry.remoteAddress && entry.remotePort
          ? `${entry.remoteAddress}:${entry.remotePort}`
          : '—'}
      </div>

      {/* State */}
      <div>
        {entry.state
          ? <span className={getStateBadgeClass(entry.state)}>{entry.state}</span>
          : <span style={{ color: 'var(--text-disabled)', fontSize: '12px' }}>—</span>
        }
      </div>

      {/* PID */}
      <div style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-muted)' }}>
        {entry.pid}
      </div>

      {/* Process name */}
      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        fontSize: '13px', fontWeight: 500, color: 'var(--text)' }}>
        {entry.processName}
      </div>

      {/* Kill button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onMouseEnter={() => setKillHovered(true)}
          onMouseLeave={() => setKillHovered(false)}
          onClick={e => { e.stopPropagation(); onKillClick(entry) }}
          style={{
            padding: '4px 12px',
            background: killHovered ? 'var(--danger)' : 'transparent',
            border: `1px solid ${killHovered ? 'var(--danger)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-sm)',
            color: killHovered ? 'white' : 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            transition: 'all 0.15s',
            opacity: hovered ? 1 : 0.4
          }}
        >
          Kill
        </button>
      </div>
    </div>
  )
}
