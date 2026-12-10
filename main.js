// main.js - the "main process" of Electron.
// It runs in Node.js, creates the app window and is allowed to do
// things the web page itself can't: start programs, read files, etc.

const { app, BrowserWindow, ipcMain } = require("electron");
const { spawn } = require("child_process");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 860,
    minWidth: 1000,
    minHeight: 640,
    backgroundColor: "#0d1117",
    title: "Hockey Station",
    webPreferences: {
      // preload.js is the only bridge between the page and Node.js
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true, // security: page can't touch Node directly
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(__dirname, "renderer", "index.html"));
}

// Runs a Python script from /backend and returns what it prints (as JSON).
// This is how the whole app will talk to Python: data, stats, video analysis.
function runPython(scriptName, args = []) {
  return new Promise((resolve, reject) => {
    const pythonCmd = process.platform === "win32" ? "python" : "python3";
    const scriptPath = path.join(__dirname, "backend", scriptName);
    const proc = spawn(pythonCmd, [scriptPath, ...args]);

    let output = "";
    let errors = "";
    proc.stdout.on("data", (chunk) => (output += chunk));
    proc.stderr.on("data", (chunk) => (errors += chunk));

    proc.on("error", () =>
      reject(new Error("Python not found. Is it installed and on PATH?"))
    );
    proc.on("close", (code) => {
      if (code !== 0) return reject(new Error(errors || `Python exited with code ${code}`));
      try {
        resolve(JSON.parse(output));
      } catch {
        reject(new Error("Python did not return valid JSON: " + output));
      }
    });
  });
}

// The page asks "python:ping" -> we run hello.py and send back the result.
ipcMain.handle("python:ping", () => runPython("hello.py"));

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
