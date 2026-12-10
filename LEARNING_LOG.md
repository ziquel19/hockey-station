# Learning log

## Week 1 – App shell

**Built:** Electron window with sidebar, 5 views, dark design, Python connection check.

**Key concepts:**
- **Electron = 2 processes.** `main.js` (Node.js, can do system things) and the renderer (the web page, sandboxed).
- **IPC (inter-process communication).** The page calls `window.station.pingPython()` → `ipcRenderer.invoke` → `ipcMain.handle` in main.js. Like a function call between two programs.
- **preload.js + contextIsolation.** Security: the page only gets the functions we explicitly hand over.
- **spawn.** main.js starts Python as a separate program and reads what it prints (stdout).
- **JSON as contract.** Python prints JSON, JavaScript parses it. Same idea as a REST API, just local.
- **CSS variables.** All colours in `:root`, change once → whole app changes.

**My own change:** _(write here what you changed yourself)_

**Questions I still have:**
-
