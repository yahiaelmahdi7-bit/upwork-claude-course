// options.js — edit the user's saved phrases.
//
// State is held in chrome.storage.local (not localStorage — service workers
// can't see localStorage). Each phrase is { id, label, text }.

const phrasesEl = document.getElementById("phrases");
const addBtn = document.getElementById("add");
const saveBtn = document.getElementById("save");
const statusEl = document.getElementById("status");

let phrases = [];

async function load() {
  const stored = await chrome.storage.local.get("phrases");
  phrases = stored.phrases ?? [];
  render();
}

function render() {
  phrasesEl.innerHTML = "";
  for (const p of phrases) {
    const row = document.createElement("div");
    row.className = "phrase-row";
    row.innerHTML = `
      <input type="text" placeholder="Label" data-id="${p.id}" data-field="label">
      <textarea placeholder="Phrase text" data-id="${p.id}" data-field="text"></textarea>
      <div class="row-actions">
        <button data-id="${p.id}" data-action="delete">Delete</button>
      </div>
    `;
    row.querySelector('[data-field="label"]').value = p.label ?? "";
    row.querySelector('[data-field="text"]').value = p.text ?? "";
    phrasesEl.appendChild(row);
  }
}

phrasesEl.addEventListener("input", (e) => {
  const id = e.target.dataset.id;
  const field = e.target.dataset.field;
  if (!id || !field) return;
  const phrase = phrases.find((p) => p.id === id);
  if (phrase) phrase[field] = e.target.value;
});

phrasesEl.addEventListener("click", (e) => {
  if (e.target.dataset.action === "delete") {
    phrases = phrases.filter((p) => p.id !== e.target.dataset.id);
    render();
  }
});

addBtn.addEventListener("click", () => {
  phrases.push({ id: crypto.randomUUID(), label: "New phrase", text: "" });
  render();
});

saveBtn.addEventListener("click", async () => {
  // Drop empty rows so saved state stays clean.
  phrases = phrases.filter((p) => (p.label ?? "").trim() || (p.text ?? "").trim());
  await chrome.storage.local.set({ phrases });
  statusEl.textContent = "Saved.";
  setTimeout(() => (statusEl.textContent = ""), 2000);
});

load();
