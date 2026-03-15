import { useState, useMemo } from 'react'
import type { PortEntry, FilterState } from '../types/port'

export function useFilter(ports: PortEntry[]) {
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    protocol: 'ALL',
    stateFilter: 'ALL'
  })

  const filteredPorts = useMemo(() => {
    const search = filter.search.toLowerCase()
    return ports.filter(p => {
      if (filter.protocol !== 'ALL' && p.protocol !== filter.protocol) return false
      if (filter.stateFilter !== 'ALL' && p.state !== filter.stateFilter) return false
      if (search) {
        const haystack = [
          p.processName, String(p.localPort), p.localAddress,
          p.remoteAddress, String(p.remotePort), p.state, String(p.pid)
        ].join(' ').toLowerCase()
        if (!haystack.includes(search)) return false
      }
      return true
    })
  }, [ports, filter])

  return { filteredPorts, filter, setFilter }
}
