# Project context for Claude Code

## What this is
Hockey Station: an Electron desktop app (HTML/CSS/JS renderer) with a Python backend.
Goal: combine live NHL API data, own video clips (NHL highlights + ATSE Graz games) and own
tagging/analysis, with an AI assistant on top. Roadmap is in README.md (7 weeks).

## Who I am
Emma, Informatik student at HTBLA Kaindorf (Austria). I know TypeScript/JS (WMC), Java, SQL (DBI)
and some Python. New to Electron, pandas, computer vision. I want to build fast AND understand
everything, because this is my career portfolio (sports performance analytics).

## How to work with me
- Build one roadmap step at a time. Don't start the next step until I say so.
- After each change, explain in a few sentences: what changed, why, and how the parts connect.
- At the end of each step, give me ONE small change to make myself (no code given), then check it.
- Keep code simple and readable over clever. Short comments where something isn't obvious.
- Add a short entry to LEARNING_LOG.md after each step (what was built, key concepts).
- Run the app and fix errors yourself before handing back to me.

## Architecture rules
- Renderer never touches Node/Python directly: renderer → preload.js → ipcMain in main.js → backend/*.py
- Each Python script prints exactly ONE JSON object to stdout.
- Data is stored in SQLite (one file in /data), no server.
- NHL data: public NHL web API (api-web.nhle.com). Be polite: cache results, don't spam requests.
- Video: only official highlight clips or own footage. No downloading/recording of streams.
- Player data from ATSE: use jersey numbers, not names, in anything exported or published.
