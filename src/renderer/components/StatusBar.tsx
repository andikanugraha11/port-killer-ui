import React, { useState, useEffect } from 'react'

interface Props {
  count: number
  total: number
  lastRefresh: Date | null
  loading: boolean
  autoRefreshMs: number
}

export function StatusBar({ count, total, lastRefresh, loading, autoRefreshMs }: Props) {
  const [countdown, setCountdown] = useState(autoRefreshMs / 1000)

  useEffect(() => {
    if (!lastRefresh) return
    setCountdown(autoRefreshMs / 1000)
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) return autoRefreshMs / 1000
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [lastRefresh, autoRefreshMs])

  const timeStr = lastRefresh
    ? lastRefresh.toLocaleTimeString()
    : '—'

  return (
    <div style={{
      height: '32px',
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: '16px',
      flexShrink: 0,
      fontSize: '12px',
      color: 'var(--text-muted)'
    }}>
      <span>
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{count}</span>
        {count !== total && <span> of {total}</span>}
        <span> connections</span>
      </span>

      <span style={{ color: 'var(--border)' }}>|</span>

      <span>Last refresh: <span style={{ color: 'var(--text)' }}>{timeStr}</span></span>

      {!loading && (
        <>
          <span style={{ color: 'var(--border)' }}>|</span>
          <span>↻ in {countdown}s</span>
        </>
      )}

      {loading && (
        <>
          <span style={{ color: 'var(--border)' }}>|</span>
          <span style={{ color: 'var(--accent)' }}>Fetching...</span>
        </>
      )}

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '12px' }}>
        <span>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%',
            background: 'var(--success)', marginRight: '4px', verticalAlign: 'middle' }} />
          TCP
        </span>
        <span>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%',
            background: '#9b7fe8', marginRight: '4px', verticalAlign: 'middle' }} />
          UDP
        </span>
      </div>
    </div>
  )
}
