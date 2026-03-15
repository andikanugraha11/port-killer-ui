export interface PortEntry {
  protocol: 'TCP' | 'UDP'
  localAddress: string
  localPort: number
  remoteAddress: string
  remotePort: number
  state: string
  pid: number
  processName: string
}

export type SortField = keyof PortEntry
export type SortDirection = 'asc' | 'desc'

export interface FilterState {
  search: string
  protocol: 'ALL' | 'TCP' | 'UDP'
  stateFilter: string
}

export interface Toast {
  id: number
  message: string
  type: 'success' | 'error'
}

declare global {
  interface Window {
    portKiller: {
      getPorts: () => Promise<{ success: boolean; data?: PortEntry[]; error?: string }>
      killProcess: (pid: number) => Promise<{ success: boolean; error?: string }>
      minimize: () => void
      maximize: () => void
      close: () => void
    }
  }
}
