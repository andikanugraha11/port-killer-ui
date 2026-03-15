import React from 'react'
import { TitleBar } from './components/TitleBar'
import { Toolbar } from './components/Toolbar'
import { PortTable } from './components/PortTable'
import { StatusBar } from './components/StatusBar'
import { ToastNotification, useToast } from './components/ToastNotification'
import { usePortData } from './hooks/usePortData'
import { useFilter } from './hooks/useFilter'

const AUTO_REFRESH_MS = 5000

export function App() {
  const { ports, loading, error, lastRefresh, fetchPorts, killProcess } = usePortData(AUTO_REFRESH_MS)
  const { filteredPorts, filter, setFilter } = useFilter(ports)
  const { toasts, addToast } = useToast()

  async function handleKill(pid: number): Promise<void> {
    const target = ports.find(p => p.pid === pid)
    const err = await killProcess(pid)
    if (err) {
      addToast(`Failed: ${err}`, 'error')
    } else {
      const name = target?.processName ?? 'process'
      const port = target?.localPort
      addToast(`Killed ${name} (PID ${pid})${port ? ` on :${port}` : ''}`, 'success')
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <TitleBar loading={loading} />
      <Toolbar
        filter={filter}
        onChange={setFilter}
        onRefresh={fetchPorts}
        loading={loading}
      />

      {error && (
        <div style={{
          padding: '10px 16px',
          background: 'var(--danger-dim)',
          borderBottom: '1px solid var(--danger)',
          color: 'var(--danger)',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexShrink: 0
        }}>
          <span>⚠</span>
          <span><strong>Error:</strong> {error}</span>
          <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'var(--text-muted)' }}>
            Make sure to run as Administrator
          </span>
        </div>
      )}

      <PortTable ports={filteredPorts} onKill={handleKill} />

      <StatusBar
        count={filteredPorts.length}
        total={ports.length}
        lastRefresh={lastRefresh}
        loading={loading}
        autoRefreshMs={AUTO_REFRESH_MS}
      />

      <ToastNotification toasts={toasts} />
    </div>
  )
}
