// app.js - the "renderer": everything that happens inside the window.
// It can only talk to Python through window.station (defined in preload.js).

// What each view shows for now. Later weeks replace these with real screens.
const views = {
  dashboard: {
    title: "Dashboard",
    cards: [
      { label: "Games stored", value: "0", text: "Week 2: NHL data download" },
      { label: "Clips", value: "0", text: "Week 4: video viewer" },
      { label: "Own tags", value: "0", text: "Week 5: sync + tagging" },
    ],
  },
  games: { title: "Games", cards: [{ label: "Coming in week 2", text: "Live and past NHL games from the API, saved in SQLite." }] },
  video: { title: "Video", cards: [{ label: "Coming in week 4", text: "Load a clip, play it, see the event timeline." }] },
  tagging: { title: "Tagging", cards: [{ label: "Coming in week 5", text: "Sync clips to the game clock and add your own tags." }] },
  assistant: { title: "AI assistant", cards: [{ label: "Coming in week 6", text: "Ask questions about your data in plain language." }] },
};

// Draws the cards of one view into the main area.
function showView(name) {
  const view = views[name];
  document.getElementById("view-title").textContent = view.title;

  const content = document.getElementById("view-content");
  content.innerHTML = "";
  for (const card of view.cards) {
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `
      <h2>${card.label}</h2>
      ${card.value !== undefined ? `<div class="value">${card.value}</div>` : ""}
      ${card.text ? `<p>${card.text}</p>` : ""}
    `;
    content.appendChild(el);
  }

  // Highlight the active sidebar button
  document.querySelectorAll(".nav-item").forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.view === name)
  );
}

// Asks main.js to run hello.py and shows the result in the sidebar.
async function checkPython() {
  const status = document.getElementById("python-status");
  const text = status.querySelector(".status-text");
  text.textContent = "Python: checking…";
  status.className = "status";

  try {
    const result = await window.station.pingPython();
    status.classList.add("ok");
    text.textContent = `Python ${result.python_version} · ${result.time}`;
  } catch (err) {
    status.classList.add("error");
    text.textContent = "Python: not connected";
    console.error(err);
  }
}

// Wire up the buttons
document.querySelectorAll(".nav-item").forEach((btn) =>
  btn.addEventListener("click", () => showView(btn.dataset.view))
);
document.getElementById("ping-btn").addEventListener("click", checkPython);

// Start
showView("dashboard");
checkPython();
