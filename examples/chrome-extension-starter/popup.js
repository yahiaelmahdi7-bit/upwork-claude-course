// popup.js — runs when the user clicks the toolbar icon.
//
// On click of a phrase, we use chrome.scripting.executeScript to inject the
// phrase into whatever element is currently focused on the active tab.
// This is the MV3 way — `chrome.tabs.executeScript` from V2 no longer exists.

const list = document.getElementById("phrase-list");
const optionsLink = document.getElementById("open-options");

async function render() {
  const { phrases = [] } = await chrome.storage.local.get("phrases");

  if (phrases.length === 0) {
    list.innerHTML = `<li class="empty">No phrases yet. <a href="#" id="add-first">Add one →</a></li>`;
    document.getElementById("add-first").addEventListener("click", openOptions);
    return;
  }

  list.innerHTML = "";
  for (const p of phrases) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "phrase";
    btn.innerHTML = `<div class="label"></div><div class="preview"></div>`;
    btn.querySelector(".label").textContent = p.label;
    btn.querySelector(".preview").textContent = p.text;
    btn.addEventListener("click", () => insertPhrase(p.text));
    li.appendChild(btn);
    list.appendChild(li);
  }
}

async function insertPhrase(text) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (toInsert) => {
      const el = document.activeElement;
      if (!el) return false;
      if (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && el.type === "text")) {
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;
        el.value = el.value.slice(0, start) + toInsert + el.value.slice(end);
        el.selectionStart = el.selectionEnd = start + toInsert.length;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        return true;
      }
      if (el.isContentEditable) {
        document.execCommand("insertText", false, toInsert);
        return true;
      }
      return false;
    },
    args: [text],
  });

  window.close();
}

function openOptions(e) {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
}

optionsLink.addEventListener("click", openOptions);
render();
