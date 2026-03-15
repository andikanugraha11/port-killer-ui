let electron = require("electron");
let path = require("path");
let child_process = require("child_process");
//#region src/main/portScanner.ts
var execFileAsync = (0, require("util").promisify)(child_process.execFile);
var PS_SCRIPT = `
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
`.trim();
async function getPortList() {
	const { stdout } = await execFileAsync("powershell.exe", [
		"-NonInteractive",
		"-NoProfile",
		"-Command",
		PS_SCRIPT
	], {
		windowsHide: true,
		maxBuffer: 10 * 1024 * 1024
	});
	if (!stdout || !stdout.trim()) return [];
	const raw = JSON.parse(stdout.trim());
	return (Array.isArray(raw) ? raw : [raw]).map((r) => ({
		protocol: r.proto,
		localAddress: r.localAddr || "",
		localPort: r.localPort || 0,
		remoteAddress: r.remoteAddr || "",
		remotePort: r.remotePort || 0,
		state: r.state || "",
		pid: r.pid || 0,
		processName: r.name || "N/A"
	}));
}
async function killProcess(pid) {
	await execFileAsync("powershell.exe", [
		"-NonInteractive",
		"-NoProfile",
		"-Command",
		`Stop-Process -Id ${pid} -Force -ErrorAction Stop`
	], { windowsHide: true });
}
//#endregion
//#region src/main/index.ts
function createWindow() {
	const win = new electron.BrowserWindow({
		width: 1100,
		height: 720,
		minWidth: 800,
		minHeight: 500,
		frame: false,
		backgroundColor: "#0f1117",
		webPreferences: {
			preload: (0, path.join)(__dirname, "../preload/index.js"),
			nodeIntegration: false,
			contextIsolation: true,
			sandbox: false
		}
	});
	if (process.env["ELECTRON_RENDERER_URL"]) win.loadURL(process.env["ELECTRON_RENDERER_URL"]);
	else win.loadFile((0, path.join)(__dirname, "../renderer/index.html"));
}
electron.ipcMain.handle("ports:getAll", async () => {
	try {
		return {
			success: true,
			data: await getPortList()
		};
	} catch (err) {
		return {
			success: false,
			error: err.message || String(err)
		};
	}
});
electron.ipcMain.handle("ports:kill", async (_event, pid) => {
	try {
		await killProcess(pid);
		return { success: true };
	} catch (err) {
		return {
			success: false,
			error: err.message || String(err)
		};
	}
});
electron.ipcMain.on("win:minimize", () => electron.BrowserWindow.getFocusedWindow()?.minimize());
electron.ipcMain.on("win:maximize", () => {
	const w = electron.BrowserWindow.getFocusedWindow();
	if (w) w.isMaximized() ? w.unmaximize() : w.maximize();
});
electron.ipcMain.on("win:close", () => electron.BrowserWindow.getFocusedWindow()?.close());
electron.app.whenReady().then(createWindow);
electron.app.on("window-all-closed", () => electron.app.quit());
//#endregion
