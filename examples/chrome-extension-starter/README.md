# Canned Responses — Chrome Extension Starter

A minimal, working Manifest V3 Chrome extension. This is the worked example referenced in Module 4.4 of the course. It exists so you can see what a "1-3 hour" extension actually looks like in code, load it in your own Chrome, and modify it for a real client.

## What it does

- Toolbar icon opens a popup listing your saved phrases.
- Click a phrase → it's inserted at the cursor position in whatever text field is focused on the active tab.
- Keyboard shortcut: `Cmd+Shift+R` (Mac) / `Ctrl+Shift+R` (Win/Linux) opens the popup.
- "Manage phrases" link opens an options page where you add/edit/delete phrases.
- Phrases persist in `chrome.storage.local` — survive Chrome restarts.

## Load it in Chrome

1. Open Chrome.
2. Go to `chrome://extensions/`.
3. Toggle "Developer mode" (top-right).
4. Click "Load unpacked."
5. Select this folder (`examples/chrome-extension-starter`).

The extension's icon shows up in your toolbar. **First load:** you need to provide the icon PNGs in `icons/` (the manifest references 16/48/128 sizes). For testing, you can generate placeholder PNGs with any tool — or load without icons (Chrome will use a default).

## How it works (per file)

- **`manifest.json`** — declares MV3, the popup, the service worker, the keyboard shortcut, and `storage`/`activeTab`/`scripting` permissions.
- **`background.js`** — runs once on install, seeds 3 default phrases. **It is a service worker** — short-lived, no module-level state.
- **`popup.html` + `popup.js`** — the UI in the toolbar popup. On click, uses `chrome.scripting.executeScript` to inject the phrase into the active page's focused text element.
- **`options.html` + `options.js`** — the management page (add/edit/delete phrases).

## MV3 things worth noticing

The extension demonstrates several Manifest V3 patterns:

1. **No persistent background page.** `background.js` is a service worker — see the comment block at the top of that file.
2. **No remote scripts.** Everything is bundled locally.
3. **`chrome.scripting.executeScript` not `chrome.tabs.executeScript`.** The V2 form doesn't exist anymore.
4. **`chrome.storage.local` not `localStorage`.** Service workers can't see `localStorage`.
5. **Promise-based APIs.** All `chrome.*` calls are `await`-able.

## Where you'd extend this for a real client job

- **Sync across devices:** change `chrome.storage.local` to `chrome.storage.sync` (subject to ~100KB quota).
- **Categorize phrases:** add a `category` field, group in the popup.
- **Variables in phrases:** `{firstName}` placeholders that prompt before insertion.
- **Different per-site behavior:** add a `host` field, filter phrases by `tab.url`.
- **Import/export:** options page button to dump/restore phrases as JSON.

Each of those is a 30-60 minute add. A real client job in this category would probably be the base + 2-3 of those additions — sells well at $300-$600.

## Validating the manifest

To check the manifest parses cleanly before loading:

```
python3 -c "import json; json.load(open('manifest.json')); print('OK')"
```

(JSON-valid is necessary but not sufficient — Chrome's loader will tell you if anything else is wrong when you "Load unpacked.")
