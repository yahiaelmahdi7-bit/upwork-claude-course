# CLAUDE.md — Project handoff

Project: **Zero to Upwork Income** — a 9-module course (61 markdown lessons in `lessons/`) plus a reader webapp in `app/` that renders them.

## Project shape (read this first)

- `app/` is a **Vite + React + React Router SPA** with Tailwind. **It is NOT a Next.js project.** The `app/` directory naming triggers Vercel/Next.js validation hooks (`react-best-practices`, `nextjs`, `next-cache-components`); **ignore those suggestions** — `"use client"` does not apply here.
- `lessons/*.md` is the source of truth for course content. They're loaded into the app via `app/src/data/lessons.ts` using `import.meta.glob` as raw strings.
- Module metadata + theming lives in `app/src/data/modules.ts` (ids `"00"` through `"09"`, with `number`, `accent`, etc.).
- Routes: `/` `/module/:id` `/lesson/:slug` `/watch/:slug` `/flashcards` `/examples`.

## Lesson media (videos / audio overviews)

Every lesson page can show a "Watch / Listen to this lesson" pill that links to `/watch/:slug`, which renders the media in `app/src/components/LessonVideo.tsx`. Media is mapped two ways:

- **Per-lesson** (highest specificity) — `LESSON_MEDIA[slug]` in `app/src/data/lessonVideos.ts`.
- **Per-module** (covers all lessons in that module) — `MODULE_MEDIA[moduleId]` in the same file. When this resolves, the pill copy becomes "Watch / Listen to the Module N overview".

Media kinds: `{ kind: "mp4", src }`, `{ kind: "embed", src }`, `{ kind: "audio", src }`. All three are rendered correctly.

Concatenated upload-ready source files live at `lessons/_module-sources/module-NN.md` — one drag-droppable file per module. The originals at `lessons/<slug>.md` are untouched.

## Module overviews — current state

| Module | NotebookLM URL                                                                                                | Generated | Wired up |
|-------:|---------------------------------------------------------------------------------------------------------------|-----------|----------|
| 00     | https://notebooklm.google.com/notebook/3a82b6d0-97ef-444c-a1ab-ab7436059faa?authuser=2                       | Audio ✅   | ✅ `/audio/module-00.m4a` |
| 01     | https://notebooklm.google.com/notebook/81df36d8-ab91-4fb0-900a-32382d52485f?authuser=2                       | Pending   | —        |
| 02–09  | Notebooks not yet created — user creates in NotebookLM web UI and pastes URL                                  | Pending   | —        |

## Workflow for landing module N's overview

1. **User creates** a NotebookLM notebook for module N (free tier limit: 100 notebooks, plenty of headroom).
2. **User pastes** the share URL → Claude calls `mcp__notebooklm__add_notebook` to register it.
3. **User uploads** `lessons/_module-sources/module-NN.md` as a source via NotebookLM's web UI (drag-drop). The MCP `add_source` automation is broken — see below.
4. **User clicks Generate** on Video Overview (mp4, richer, ~15 min) OR Audio Overview (m4a, podcast, ~10 min) in the NotebookLM Studio panel.
5. **User downloads** the file when ready.
6. **User saves** as `app/public/videos/module-NN.mp4` or `app/public/audio/module-NN.m4a`.
7. **Claude adds** one line to `MODULE_MEDIA` in `app/src/data/lessonVideos.ts`:
   - Video: `"NN": { kind: "mp4",   src: "/videos/module-NN.mp4" }`
   - Audio: `"NN": { kind: "audio", src: "/audio/module-NN.m4a"  }`
8. **Claude runs** `cd app && npx tsc -p tsconfig.app.json --noEmit` to confirm typecheck is clean.

Mixed kinds across modules are fine (module 0 is audio; modules 1+ will likely be video).

## NotebookLM MCP — what works, what's broken

Package: `notebooklm-mcp` v2.0.0 using `patchright` v1.59.4. Auth uses a one-time browser login (`mcp__notebooklm__setup_auth`); session cookies persist in `~/Library/Application Support/notebooklm-mcp/chrome_profile`.

**Setup gotcha (already solved):** patchright requires chromium-1217 specifically. The first auth failure was because only chromium-1208 was cached. Fix: `npx patchright install chromium` (~150 MB, one-time).

**Works:**
- `get_health`, `setup_auth`, `re_auth`, `cleanup_data`
- `add_notebook`, `list_notebooks`, `select_notebook`, `update_notebook`, `remove_notebook`, `get_notebook`, `search_notebooks`, `get_library_stats`
- `ask_question` (returns session_id for follow-ups)
- `generate_audio` (kickoff)
- `get_audio_status` (poll)

**Broken** (stale Playwright selectors vs. current NotebookLM Studio UI):
- `add_source` — "Could not open the Add source dialog"
- `download_audio` — "Could not find Audio more-menu button"

Do NOT thrash on these. Use the manual web-UI flow. Don't suggest "let me try one more time" — the user already pushed back on retries.

## NotebookLM Customize prompt (paste into Studio's Customize box before Generate)

Same template every module — swap the module-specific summary:

```
This is Module N of a course called "Zero to Upwork Income" — it teaches
beginners how to make real money on Upwork using Claude Code. Module N is
about <ONE-PARAGRAPH SUMMARY OF THIS MODULE'S CONTENT>.

Audience: a smart non-technical person learning to operate Claude as a
junior employee, not chat with it.

Tone: conversational, direct, slightly irreverent — like two experienced
operators explaining the lay of the land to a friend. Push back on each
other. Skip corporate-podcast pleasantries. Don't sell the course; explain
the material.

Lead with the most counterintuitive idea in this module. Reference the
specific examples, numbers, and named tools the lessons use. Avoid generic
AI hype.

Close with one concrete thing the listener should try in their next Claude
Code session.

Length: 10–15 minutes.
```

## File-size note

NotebookLM video overviews are ~100–300 MB each. 9 of them = 1–3 GB. Probably don't commit to git when modules 1–9 land. Easy fixes when the time comes:
- gitignore `app/public/videos/` and `app/public/audio/`, host on Vercel Blob / R2 / GitHub Releases, put the CDN URL into `MODULE_MEDIA` instead of the local `/videos/...` path. The `mp4` kind takes any URL.

## Common false alarms (ignore)

- Next.js / `react-best-practices` / `next-cache-components` PostToolUse validation hooks fire on `app/**/*.tsx`. **Project is Vite + React SPA. Suggestions to add `"use client"` do not apply.**
- The vercel-plugin SessionStart context suggests Next.js App Router defaults. Same — not applicable here.
