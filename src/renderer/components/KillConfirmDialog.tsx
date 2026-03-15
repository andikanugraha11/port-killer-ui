import React, { useEffect } from 'react'
import type { PortEntry } from '../types/port'

interface Props {
  entry: PortEntry
  onConfirm: (pid: number) => void
  onCancel: () => void
}

export function KillConfirmDialog({ entry, onConfirm, onCancel }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel()
      if (e.key === 'Enter') onConfirm(entry.pid)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [entry.pid, onConfirm, onCancel])

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        {/* Warning icon */}
        <div style={{
          width: '48px', height: '48px',
          background: 'var(--danger-dim)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '22px', marginBottom: '16px'
        }}>⚠</div>

        <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '8px', color: 'var(--text)' }}>
          Kill Process?
        </h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '13px' }}>
          This will forcefully terminate the following process:
        </p>

        {/* Process info card */}
        <div style={{
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '14px 16px',
          marginBottom: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '12px', width: '80px' }}>Process</span>
            <span style={{ fontWeight: 700, color: 'var(--text)', fontFamily: 'monospace' }}>
              {entry.processName}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '12px', width: '80px' }}>PID</span>
            <span style={{ fontFamily: 'monospace', color: 'var(--text)' }}>{entry.pid}</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '12px', width: '80px' }}>Port</span>
            <span style={{ fontFamily: 'monospace', color: 'var(--accent)', fontWeight: 600 }}>
              :{entry.localPort}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '12px', width: '80px' }}>Protocol</span>
            <span className={`badge badge-${entry.protocol.toLowerCase()}`}>{entry.protocol}</span>
          </div>
        </div>

        <p style={{
          fontSize: '12px', color: 'var(--danger)',
          marginBottom: '24px', lineHeight: 1.5,
          padding: '8px 12px', background: 'var(--danger-dim)',
          borderRadius: 'var(--radius-sm)'
        }}>
          Any unsaved work in this process will be lost. This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            onClick={onCancel}
            style={{
              padding: '8px 20px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: 600,
              transition: 'all 0.15s'
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.borderColor = 'var(--text-muted)'
              ;(e.target as HTMLElement).style.color = 'var(--text)'
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.borderColor = 'var(--border)'
              ;(e.target as HTMLElement).style.color = 'var(--text-muted)'
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(entry.pid)}
            style={{
              padding: '8px 20px',
              background: 'var(--danger)',
              border: 'none',
              borderRadius: 'var(--radius)',
              color: 'white',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: 600,
              transition: 'filter 0.15s'
            }}
            onMouseEnter={e => (e.target as HTMLElement).style.filter = 'brightness(1.15)'}
            onMouseLeave={e => (e.target as HTMLElement).style.filter = 'none'}
          >
            Kill Process
          </button>
        </div>
      </div>
    </div>
  )
}
