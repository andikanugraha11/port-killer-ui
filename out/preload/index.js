let electron = require("electron");
//#region src/preload/index.ts
electron.contextBridge.exposeInMainWorld("portKiller", {
	getPorts: () => electron.ipcRenderer.invoke("ports:getAll"),
	killProcess: (pid) => electron.ipcRenderer.invoke("ports:kill", pid),
	minimize: () => electron.ipcRenderer.send("win:minimize"),
	maximize: () => electron.ipcRenderer.send("win:maximize"),
	close: () => electron.ipcRenderer.send("win:close")
});
//#endregion
