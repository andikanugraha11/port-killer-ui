import { execFile } from 'child_process'
import { promisify } from 'util'

const execFileAsync = promisify(execFile)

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

// Single PowerShell invocation — fetches TCP + UDP + process names in one call.
// Get-Process called once into a hashtable to avoid per-port lookups.
const PS_SCRIPT = `
$ErrorActionPreference = 'SilentlyContinue'
$stateMap = @{1='Closed';2='Listen';3='SynSent';4='SynReceived';5='Established';6='FinWait1';7='FinWait2';8='CloseWait';9='Closing';10='LastAck';11='TimeWait';12='DeleteTCB';100='Bound'}
$procs = @{}
Get-Process | ForEach-Object { $procs[[int]$_.Id] = $_.Name }
$tcp = Get-NetTCPConnection | ForEach-Object {
  [PSCustomObject]@{
    proto='TCP'; localAddr=$_.LocalAddress; localPort=[int]$_.LocalPort
    remoteAddr=$_.RemoteAddress; remotePort=[int]$_.RemotePort
    state=if($stateMap.ContainsKey([int]$_.State)){$stateMap[[int]$_.State]}else{'Unknown'}
    pid=[int]$_.OwningProcess
    name=if($procs.ContainsKey([int]$_.OwningProcess)){$procs[[int]$_.OwningProcess]}else{'N/A'}
  }
}
$udp = Get-NetUDPEndpoint | ForEach-Object {
  [PSCustomObject]@{
    proto='UDP'; localAddr=$_.LocalAddress; localPort=[int]$_.LocalPort
    remoteAddr=''; remotePort=0; state=''
    pid=[int]$_.OwningProcess
    name=if($procs.ContainsKey([int]$_.OwningProcess)){$procs[[int]$_.OwningProcess]}else{'N/A'}
  }
}
$result = @()
if ($tcp) { $result += @($tcp) }
if ($udp) { $result += @($udp) }
$result | ConvertTo-Json -Compress -Depth 3
`.trim()

export async function getPortList(): Promise<PortEntry[]> {
  const { stdout } = await execFileAsync('powershell.exe', [
    '-NonInteractive', '-NoProfile', '-Command', PS_SCRIPT
  ], { windowsHide: true, maxBuffer: 10 * 1024 * 1024 })

  if (!stdout || !stdout.trim()) return []

  const raw = JSON.parse(stdout.trim())
  const entries = Array.isArray(raw) ? raw : [raw]

  return entries.map((r: any) => ({
    protocol: r.proto as 'TCP' | 'UDP',
    localAddress: r.localAddr || '',
    localPort: r.localPort || 0,
    remoteAddress: r.remoteAddr || '',
    remotePort: r.remotePort || 0,
    state: r.state || '',
    pid: r.pid || 0,
    processName: r.name || 'N/A'
  }))
}

export async function killProcess(pid: number): Promise<void> {
  await execFileAsync('powershell.exe', [
    '-NonInteractive', '-NoProfile', '-Command',
    `Stop-Process -Id ${pid} -Force -ErrorAction Stop`
  ], { windowsHide: true })
}
