import { useState, useEffect, useCallback } from 'react'
import type { PortEntry } from '../types/port'

export function usePortData(autoRefreshMs = 5000) {
  const [ports, setPorts] = useState<PortEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null)

  const fetchPorts = useCallback(async () => {
    setLoading(true)
    try {
      const result = await window.portKiller.getPorts()
      if (result.success && result.data) {
        setPorts(result.data)
        setError(null)
        setLastRefresh(new Date())
      } else {
        setError(result.error ?? 'Unknown error fetching ports')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch ports')
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchPorts()
    const interval = setInterval(fetchPorts, autoRefreshMs)
    return () => clearInterval(interval)
  }, [fetchPorts, autoRefreshMs])

  const killProcess = useCallback(async (pid: number): Promise<string | null> => {
    const result = await window.portKiller.killProcess(pid)
    if (result.success) {
      await fetchPorts()
      return null
    }
    return result.error ?? 'Kill failed'
  }, [fetchPorts])

  return { ports, loading, error, lastRefresh, fetchPorts, killProcess }
}
