import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { getPortList, killProcess } from './portScanner'

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 800,
    minHeight: 500,
    frame: false,
    backgroundColor: '#0f1117',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false
    }
  })

  if (process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// IPC: fetch port list
ipcMain.handle('ports:getAll', async () => {
  try {
    const data = await getPortList()
    return { success: true, data }
  } catch (err: any) {
    return { success: false, error: err.message || String(err) }
  }
})

// IPC: kill process by PID
ipcMain.handle('ports:kill', async (_event, pid: number) => {
  try {
    await killProcess(pid)
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || String(err) }
  }
})

// IPC: custom window controls
ipcMain.on('win:minimize', () => BrowserWindow.getFocusedWindow()?.minimize())
ipcMain.on('win:maximize', () => {
  const w = BrowserWindow.getFocusedWindow()
  if (w) w.isMaximized() ? w.unmaximize() : w.maximize()
})
ipcMain.on('win:close', () => BrowserWindow.getFocusedWindow()?.close())

app.whenReady().then(createWindow)
app.on('window-all-closed', () => app.quit())
