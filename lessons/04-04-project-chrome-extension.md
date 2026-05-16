# 4.4 — Project 4: A Chrome extension that solves one annoying problem

## Why this matters

Chrome extensions are surprisingly underrated as a service. People will pay $300-$1000 for a tiny custom extension that fixes a single annoyance in their daily workflow. They're fast to build (Claude does most of the work), they're visible (lives in the browser bar), and they make you look impressive to clients. By the end of this lesson, you have one in your portfolio.

## What you'll learn

- The minimum architecture of a Chrome extension (it's smaller than you think).
- How to scaffold one with Claude in 30 minutes.
- A real example: "Auto-fill my standard email signature on any web form."
- How to publish (or just side-load) for clients.
- The kind of jobs that ask for this.

## The lesson

### Chrome extension anatomy

A Chrome extension is just a folder with:

- **`manifest.json`** — declares what the extension is, what it can do, what permissions it needs. Must specify `"manifest_version": 3`.
- **Service worker** (replaces V2's background page) — declared as `"background": { "service_worker": "background.js" }` in the manifest. Runs only when an event triggers it; cannot keep persistent state.
- **`content.js`** (optional) — runs inside web pages.
- **`popup.html` + `popup.js`** (optional) — the little UI that appears when you click the extension icon.
- **`icons/`** — 16x16, 48x48, 128x128 PNG icons.

That's it. You can ship a useful extension with just 3-4 files totaling under 200 lines.

### Manifest V3 — what it requires (and what trips people up)

**Manifest V3 is the current standard** (verified at `developer.chrome.com` 2026-05-15). V2 is being phased out across all Chrome channels; new submissions to the Chrome Web Store must be V3. There are no V4 announcements yet.

The architectural shifts in V3 that bite beginners (and Claude, if you don't pin them in CLAUDE.md):

1. **Service workers replace background pages.** They run on-demand and shut down when idle. **Do not store state in module-level variables** — use `chrome.storage.local` or `chrome.storage.session` instead. State in variables vanishes when the service worker terminates.
2. **No remotely hosted code.** All JS must be bundled in the extension. You cannot `<script src="https://cdn..."></script>` external scripts. This breaks many "use this library from a CDN" patterns Claude might generate from training data.
3. **`webRequest` blocking is gone.** Use `declarativeNetRequest` instead if you want to block/redirect network requests.
4. **Promises instead of callbacks.** Most Chrome APIs are promise-based in V3; mixing V2-style callbacks will break.

**Pin these as project rules in CLAUDE.md** when you build an extension:

```
- Manifest V3 only. Set `"manifest_version": 3` explicitly.
- Background = service worker (not background page).
- No remote scripts; all JS bundled locally.
- Use chrome.storage.local for any state that must survive worker shutdown.
- Use declarativeNetRequest, not webRequest blocking.
- Use promise-based Chrome APIs, not callbacks.
```

This single block prevents 80% of the bugs Claude introduces in extension projects from training data biased toward V2.

### Project: "Auto-canned-response" extension

The scenario: you reply to Upwork messages a lot. Most start with one of three phrases ("Read your post twice…", "Saw your job…", etc.). You want a button that injects your chosen phrase into any text field.

(Same pattern works for customer support agents, recruiters, sales reps — anyone who types similar things repeatedly.)

### A complete working example to learn from

A minimal but real, working extension is at [`examples/chrome-extension-starter/`](../examples/chrome-extension-starter/). The exact "canned responses" extension described in this lesson. Load it in Chrome (`chrome://extensions` → Developer mode → Load unpacked → pick the folder) and you have a working extension to dissect.

It's the right shape: a `manifest.json` (validated MV3), a service-worker `background.js` (with comments explaining the MV3 lifecycle pitfalls), a `popup.html`/`popup.js` pair, an `options.html`/`options.js` pair, and a README explaining what each file does and where you'd extend it for paying clients.

Reading the example *before* asking Claude to scaffold your own is the fastest way to spot when Claude generates outdated V2 patterns. You know what good looks like; you'll notice when the output looks wrong.

### Step 1 — Scaffold it

```
mkdir -p ~/claude-projects/clients/2026-05-canned-responses
cd ~/claude-projects/clients/2026-05-canned-responses
git init
claude
```

CLAUDE.md:

```markdown
# Canned Responses extension

## What this is
A Chrome extension (Manifest V3) that adds a button to any focused text field. Clicking opens a small popup listing my saved phrases. Selecting one injects it into the text field at the cursor position.

## Features (v1)
- Phrases stored in chrome.storage.local.
- Options page (chrome-extension://[id]/options.html) to add/edit/delete phrases.
- Floating button appears when a text input gets focus.
- Keyboard shortcut Cmd+Shift+R (or Ctrl+Shift+R on Win) opens the picker.

## Stack
- Pure JS, no frameworks.
- Manifest V3.
- No external API calls — fully local.

## Avoid
- Manifest V2 (deprecated).
- Excessive permissions in manifest — only what's needed.
- Storing phrases in localStorage (use chrome.storage.local).
```

Tell Claude:

```
Read CLAUDE.md. Build the extension. Output all the necessary files. Use a minimal but clean visual design for the popup and options page. After generating, list the files and explain in 3 lines how I load and test it.
```

Claude generates `manifest.json`, `content.js`, `popup.html`, `popup.js`, `options.html`, `options.js`, plus icons (it'll suggest placeholder PNGs you can replace).

### Step 2 — Load it in Chrome

1. Open Chrome.
2. Go to `chrome://extensions/`.
3. Toggle "Developer mode" (top-right).
4. Click "Load unpacked."
5. Select your project folder.

The extension appears in your toolbar. Click it — popup opens. Add some phrases. Go to any text field on any site. Try injecting.

### Step 3 — Iterate

Things you'll want to fix in v2:

- "The popup is too small."
- "The keyboard shortcut conflicts with something."
- "I want a button to clear the field before inserting."

Use the Iterator pattern. 5-10 cycles and v2 is solid.

### Step 4 — Hand off to a client

Three options:

**A. Publish to the Chrome Web Store.** Requires a $5 one-time developer registration. Takes a day or two of review. Public. Discoverable. Good if you want the extension to also be a marketing tool.

**B. Private hosting via .crx file + private channel.** Generate a .crx, host it on the client's domain. Browser will need them to allow unpacked extensions, slightly annoying.

**C. Side-load.** Easiest. The client loads the unpacked folder just like you did in dev. Works for a single client; not great for distribution.

For Upwork gigs, B or C is usually right. Save publishing for productized SaaS later.

### Pricing

Common Upwork jobs for "build me a Chrome extension that does X":

- Simple (single feature, ~200 lines, no auth): $200-$500.
- Medium (multiple features, some API integration): $500-$1500.
- Complex (sync across devices, OAuth, paid SaaS backend): $1500+.

Build a few simple ones to start. Stay in the "1-3 hour" range until you have 3-5 reps.

### Where these gigs come from

Common Upwork search terms that surface this work:

- "chrome extension"
- "browser extension"
- "modify [SaaS X] interface"
- "auto fill"
- "scraper extension" (these often want an extension that pulls data from a page they're logged into — Playwright won't work because of auth)

Filter for these in your scout agent (Module 6).

## The build step

Build a Chrome extension that scratches your own itch. Some genuinely useful ideas:

- **Highlight repeated phrases** — useful for editors and copy reviewers.
- **One-click summarize this page** — call Claude API with the page text, popup with the summary. Use `claude-haiku-4-5` for the model — low latency and cost are critical when the user is staring at the popup.
- **Save selected text to a Notion page** — useful for researchers.
- **Inject a "convert to USD" badge next to any price on Amazon** — useful for global shoppers.

Pick one. Build it. Use it for a week. Add it to your portfolio.

## Common traps

- **"Manifest V3 won't let me do X."** Check whether you actually need that permission. V3 is stricter on purpose. Most "but I need V2" cases turn out to have a V3 path.
- **"The extension stops working when I close Chrome."** Background scripts in V3 are event-based, not persistent. Design around that.
- **"My icons look bad."** They probably are. Use 128px-base icons designed crisply. Or generate clean ones with an AI image tool and crop.
- **"It works locally but Chrome warns about it being unpacked."** Expected for non-published extensions. Mention this to the client up front.

## Check yourself

1. What's the minimum file set for a Chrome extension?
2. Why must you use Manifest V3?
3. What are three ways to hand a finished extension to a client?

## Next lesson

→ [4.5 — Project 5: A niche AI chatbot trained on a knowledge base](04-05-project-niche-chatbot.md)
