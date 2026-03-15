import React, { useState, useMemo } from 'react'
import type { PortEntry, SortField, SortDirection } from '../types/port'
import { PortRow, GRID } from './PortRow'
import { KillConfirmDialog } from './KillConfirmDialog'

interface Props {
  ports: PortEntry[]
  onKill: (pid: number) => Promise<void>
}

interface ColDef {
  label: string
  field: SortField
  style?: React.CSSProperties
}

const COLUMNS: ColDef[] = [
  { label: 'Proto',   field: 'protocol' },
  { label: 'Port',    field: 'localPort' },
  { label: 'Local',   field: 'localAddress' },
  { label: 'Remote',  field: 'remoteAddress' },
  { label: 'State',   field: 'state' },
  { label: 'PID',     field: 'pid' },
  { label: 'Process', field: 'processName' },
]

export function PortTable({ ports, onKill }: Props) {
  const [sortField, setSortField] = useState<SortField>('localPort')
  const [sortDir, setSortDir] = useState<SortDirection>('asc')
  const [killTarget, setKillTarget] = useState<PortEntry | null>(null)

  const sorted = useMemo(() => {
    return [...ports].sort((a, b) => {
      const av = a[sortField]
      const bv = b[sortField]
      let cmp: number
      if (typeof av === 'number' && typeof bv === 'number') {
        cmp = av - bv
      } else {
        cmp = String(av).localeCompare(String(bv))
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [ports, sortField, sortDir])

  function handleHeaderClick(field: SortField) {
    if (field === sortField) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  async function handleKillConfirm(pid: number) {
    setKillTarget(null)
    await onKill(pid)
  }

  if (ports.length === 0) {
    return (
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        color: 'var(--text-muted)', gap: '12px'
      }}>
        <div style={{ fontSize: '40px' }}>🔌</div>
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)' }}>No connections found</div>
        <div style={{ fontSize: '13px' }}>Try changing your filters or refreshing</div>
      </div>
    )
  }

  return (
    <>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: GRID,
          padding: '0 16px',
          height: '34px',
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          alignItems: 'center',
          flexShrink: 0,
          gap: '8px'
        }}>
          {COLUMNS.map(col => (
            <div
              key={col.field}
              onClick={() => handleHeaderClick(col.field)}
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.6px',
                textTransform: 'uppercase',
                color: sortField === col.field ? 'var(--accent)' : 'var(--text-muted)',
                cursor: 'pointer',
                userSelect: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'color 0.15s'
              }}
            >
              {col.label}
              {sortField === col.field && (
                <span style={{ fontSize: '10px' }}>
                  {sortDir === 'asc' ? '↑' : '↓'}
                </span>
              )}
            </div>
          ))}
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.6px',
            textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Action
          </div>
        </div>

        {/* Rows */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {sorted.map((entry, i) => (
            <PortRow
              key={`${entry.protocol}-${entry.localPort}-${entry.pid}-${entry.localAddress}`}
              entry={entry}
              onKillClick={setKillTarget}
              even={i % 2 === 0}
            />
          ))}
        </div>
      </div>

      {killTarget && (
        <KillConfirmDialog
          entry={killTarget}
          onConfirm={handleKillConfirm}
          onCancel={() => setKillTarget(null)}
        />
      )}
    </>
  )
}
