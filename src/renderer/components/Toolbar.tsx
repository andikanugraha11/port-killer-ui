import React from 'react'
import type { FilterState } from '../types/port'

interface Props {
  filter: FilterState
  onChange: (f: FilterState) => void
  onRefresh: () => void
  loading: boolean
}

const PROTOCOLS = ['ALL', 'TCP', 'UDP'] as const
const STATES = ['ALL', 'Listen', 'Established', 'TimeWait', 'CloseWait', 'SynSent', 'SynReceived', 'FinWait1', 'FinWait2', 'Closing', 'LastAck', 'Bound', 'Closed']

export function Toolbar({ filter, onChange, onRefresh, loading }: Props) {
  return (
    <div style={{
      padding: '10px 16px',
      display: 'flex',
      gap: '10px',
      alignItems: 'center',
      borderBottom: '1px solid var(--border)',
      flexShrink: 0,
      flexWrap: 'wrap',
      background: 'var(--surface)'
    }}>
      {/* Search input */}
      <div style={{ position: 'relative', flex: '1 1 200px', minWidth: '180px' }}>
        <span style={{
          position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)',
          color: 'var(--text-muted)', fontSize: '13px', pointerEvents: 'none'
        }}>🔍</span>
        <input
          type="text"
          placeholder="Search process, port, address..."
          value={filter.search}
          onChange={e => onChange({ ...filter, search: e.target.value })}
          style={{
            width: '100%',
            padding: '8px 12px 8px 32px',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text)',
            fontSize: '13px',
            outline: 'none',
            transition: 'border-color 0.15s'
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
      </div>

      {/* Protocol pills */}
      <div style={{ display: 'flex', gap: '4px' }}>
        {PROTOCOLS.map(p => (
          <button
            key={p}
            onClick={() => onChange({ ...filter, protocol: p })}
            style={{
              padding: '6px 14px',
              border: `1px solid ${filter.protocol === p ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: '20px',
              background: filter.protocol === p ? 'var(--accent)' : 'transparent',
              color: filter.protocol === p ? 'white' : 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 600,
              transition: 'all 0.15s'
            }}
          >{p}</button>
        ))}
      </div>

      {/* State filter */}
      <select
        value={filter.stateFilter}
        onChange={e => onChange({ ...filter, stateFilter: e.target.value })}
        style={{
          padding: '7px 10px',
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          color: 'var(--text)',
          fontSize: '13px',
          cursor: 'pointer',
          outline: 'none'
        }}
      >
        {STATES.map(s => (
          <option key={s} value={s} style={{ background: 'var(--surface)' }}>
            {s === 'ALL' ? 'All States' : s}
          </option>
        ))}
      </select>

      {/* Refresh button */}
      <button
        onClick={onRefresh}
        disabled={loading}
        style={{
          padding: '7px 18px',
          background: 'var(--accent)',
          border: 'none',
          borderRadius: 'var(--radius)',
          color: 'white',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '13px',
          fontWeight: 600,
          opacity: loading ? 0.6 : 1,
          transition: 'opacity 0.15s, transform 0.1s',
          whiteSpace: 'nowrap'
        }}
        onMouseDown={e => { if (!loading) (e.target as HTMLElement).style.transform = 'scale(0.97)' }}
        onMouseUp={e => (e.target as HTMLElement).style.transform = 'scale(1)'}
      >
        {loading ? '↻ Refreshing' : '↻ Refresh'}
      </button>
    </div>
  )
}
