import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('portKiller', {
  getPorts: () => ipcRenderer.invoke('ports:getAll'),
  killProcess: (pid: number) => ipcRenderer.invoke('ports:kill', pid),
  minimize: () => ipcRenderer.send('win:minimize'),
  maximize: () => ipcRenderer.send('win:maximize'),
  close: () => ipcRenderer.send('win:close')
})
