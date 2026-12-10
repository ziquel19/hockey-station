# Hockey Station

A desktop app for hockey analytics: live NHL data, own video clips and own analysis in one place.
Built by Emma Jöbstl (HTBLA Kaindorf, Informatik).

## Run it (first time)

1. Install **Node.js LTS** from nodejs.org (includes `npm`).
2. Make sure **Python 3** works: `python --version` in the Command Prompt.
3. Open this folder in VS Code → Terminal → New Terminal:
   ```
   npm install
   npm start
   ```
4. A window opens. Bottom left should turn green: `Python 3.x · time`.
   If it turns red, Python isn't found → reinstall Python with "Add python.exe to PATH" ticked.

## How the app is built

```
Window (renderer/)  ──asks──▶  preload.js  ──▶  main.js  ──runs──▶  backend/*.py
  HTML/CSS/JS                  safe bridge      Electron            Python
  what you see                                  main process        data + analysis
```

| File | What it does |
|---|---|
| `package.json` | Project info, dependencies (Electron), `npm start` command |
| `main.js` | Opens the window, runs Python scripts, returns their results |
| `preload.js` | The only bridge between the page and Node.js (security) |
| `renderer/index.html` | Layout: sidebar + main area |
| `renderer/styles.css` | Design; all colours are variables at the top |
| `renderer/app.js` | Switching views, buttons, calling Python |
| `backend/hello.py` | First Python script: prints one JSON object |

**Rule for Python scripts:** each prints exactly one JSON object. That's the "contract" between Electron and Python.

## Roadmap

- [x] Week 1 – App shell, dark design, Python connection
- [ ] Week 2 – NHL data into SQLite (incl. live games)
- [ ] Week 3 – Dashboard: scores, shot maps, stats
- [ ] Week 4 – Video viewer + event timeline
- [ ] Week 5 – Sync clips to game clock, own tagging
- [ ] Week 6 – AI assistant for questions about the data
- [ ] Week 7 – Polish, installer (.exe), docs
