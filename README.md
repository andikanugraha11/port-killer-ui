# Port Killer

A Windows desktop application to view all running network ports and kill processes with one click.

![Dark UI with port list and kill buttons](https://placeholder)

## Features

- **Live port list** — Shows all TCP and UDP connections with process name, PID, port, address, and state
- **One-click kill** — Kill any process directly from the UI with a confirmation dialog
- **Auto-refresh** — Port list updates every 5 seconds automatically
- **Search & filter** — Filter by process name, port number, address, protocol (TCP/UDP), or connection state
- **Sortable columns** — Click any column header to sort ascending/descending
- **Dark UI** — Clean developer-style dark theme

## Requirements

- Windows 10 or later (x64)
- Administrator privileges (required to list all ports and kill system processes)

## Installation

Download the latest release from the [Releases](../../releases) page:

- **`Port Killer Setup x.x.x.exe`** — Installer (recommended)
- **`Port Killer x.x.x.exe`** — Portable, no installation needed

## Usage

1. Run as **Administrator** (required for full port visibility and process kill)
2. The port list loads automatically on startup
3. Use the **search box** to filter by process name, port, or address
4. Use **protocol pills** (ALL / TCP / UDP) to filter by protocol
5. Use the **state dropdown** to filter by connection state (Listen, Established, etc.)
6. Click **Kill** on any row to terminate that process
7. Confirm the kill in the dialog that appears
8. Click **↻ Refresh** or wait for auto-refresh (every 5 seconds)

## Build from Source

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- Windows (PowerShell required for port scanning)

### Setup

```bash
git clone <repo-url>
cd port-killer-ui
npm install
```

### Development

```bash
npm run dev
```

Starts Electron with hot-reload for the renderer process.

### Build

```bash
npm run build
```

Compiles TypeScript and bundles the renderer to `out/`.

### Package as Installer

```bash
npm run package
```

Produces Windows installer and portable exe in `release/`.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop shell | [Electron](https://electronjs.org/) |
| UI framework | [React](https://react.dev/) + TypeScript |
| Build tool | [electron-vite](https://electron-vite.org/) + Vite |
| Packaging | [electron-builder](https://www.electron.build/) |
| Port data | PowerShell `Get-NetTCPConnection` / `Get-NetUDPEndpoint` |
| Process kill | PowerShell `Stop-Process -Force` |

## Project Structure

```
src/
  main/
    index.ts          # Electron main process + IPC handlers
    portScanner.ts    # PowerShell port scanning + process kill
  preload/
    index.ts          # Context bridge (secure IPC API)
  renderer/
    App.tsx           # Root component
    components/       # UI components
    hooks/            # usePortData, useFilter
    types/port.ts     # TypeScript interfaces
```

## License

MIT — see [LICENSE](LICENSE)
