// preload.js - the safe bridge between the web page (renderer) and main.js.
// Only the functions listed here are visible to the page as window.station.

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("station", {
  pingPython: () => ipcRenderer.invoke("python:ping"),
});
