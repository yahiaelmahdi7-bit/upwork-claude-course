# 2.1 — What Claude Code is and why it changes the freelance game

## Why this matters

You've installed Claude Code (Lesson 0.5) and had a first conversation (0.6). Now we go one level deeper. This lesson explains the *mental model* of what Claude Code is — what it can do, what it can't, where it lives in your computer, and what makes it different from every other AI tool. Freelancers who misread Claude Code as a smarter chatbot spend their first three jobs manually fixing things it should have done automatically. Get the mental model right today and you skip that month of pain.

## What you'll learn

- What Claude Code actually is, at the level of "what's it doing to my computer."
- The 5 capabilities that make it different from a chatbot.
- Why this specific tool is the freelance unfair advantage.
- A practical model for what you should and shouldn't expect from it.

## The lesson

### What Claude Code is

Claude Code is a **command-line program** that runs on your computer. When you type `claude` in your terminal, that program starts. It opens a chat interface — but unlike a chatbot, it's plugged into your computer's filesystem and your shell.

When you give Claude Code a task like "build a landing page," here's what it actually does behind the scenes:

1. **Plans** what files it needs to create.
2. **Asks your permission** to create or edit those files.
3. **Reads** any relevant existing files in the project folder.
4. **Writes** new files or **edits** existing ones.
5. **Runs** terminal commands if needed (installing dependencies, starting servers).
6. **Reports back** with what it did.

You watch the whole thing happen in your terminal. You can interrupt at any time with `Ctrl+C`. Nothing happens that you didn't approve.

This is not a chatbot with extra steps. It's a structured agent that has your computer as its workspace.

### The 5 capabilities that make it different

**1. Reading any file in your project.**
You don't paste files into chat. Claude opens them. It can read code, CSVs, markdown, PDFs, screenshots. This alone changes the workflow.

**2. Editing files in place.**
Surgical changes. "Add error handling to the login function" doesn't mean "rewrite the whole file" — Claude makes the specific edit and shows you the diff.

**3. Running terminal commands.**
"Install the requests library." "Run the tests." "Start the dev server." Claude proposes the command, you approve, it runs. Output comes back into the conversation so Claude can see what happened.

**4. Web search and browsing (when enabled).**
Claude Code can look things up on the web for you — current library versions, API docs, recent changes.

**5. MCP servers (covered in Module 3).**
External tools — like Playwright (controls a real browser), Notion, Figma, GitHub, your database — can plug into Claude as extensions. Once installed, Claude can use them like its own hands.

Combine these and you have a junior developer with a laptop, an internet connection, and unlimited patience. That's the unfair advantage.

### Why this changes Upwork

Most freelancers on Upwork in 2026 still work like it's 2018. They open VS Code, manually write code, manually debug, manually test, manually deploy. Claude Code users compress that entire workflow.

A real example pattern:

| Task | Old-school freelancer | Claude Code freelancer |
|---|---|---|
| Scrape 500 product pages | 4-8 hours of careful code | 30 min — generate, run, ship |
| Build a 5-page marketing site | 1-2 days | 2-3 hours |
| Migrate data between two SaaS tools | 1 day | 1-2 hours |
| Debug a broken integration | 2-4 hours | 20-40 min |

Every one of these jobs is being posted on Upwork *today*. The clients don't know there's a tool that does this 5x faster. They will pay you the same as the slow freelancer would have charged. The margin is yours.

This window will close eventually. Every quarter more freelancers learn this. But right now — in 2026 — the gap is huge. You're getting in early. Use the head start.

### What to expect (and what not to)

**Realistic expectations:**

- Claude Code will handle the execution work on most projects — writing code, creating files, running commands, installing dependencies.
- You'll spend your time directing, reviewing, testing, and delivering. That's where judgment comes in.
- You'll get faster as you build muscle memory for the patterns.

**Unrealistic expectations:**

- "I'll just say 'build me an Uber clone' and walk away." No. You need to scope, guide, review.
- "Claude won't make mistakes." It does. Often. That's why you read every output and run the Critique pattern.
- "I don't need to learn anything technical." You don't need to be a developer, but you do need to learn what files are, how to run commands, how to read errors. This module teaches that.

### Where Claude Code lives on your computer

The program itself lives wherever `npm` installed it (you don't need to know where — you just type `claude`).

Each project you work on lives in its own folder, somewhere like `~/claude-projects/[project-name]`. Inside the folder:

- Your project files (HTML, code, configs, whatever).
- A `CLAUDE.md` file (you'll create one in Lesson 2.4) — Claude's brief on the project.
- A `.git` folder (once you set up Git in Lesson 2.6) — version history.

That's the entire universe of one project. Claude operates inside that folder.

## The build step

Open Claude Code in your `first-project` folder from Lesson 0.6. Run this:

```
Show me what's in this folder. Then explain to me what you can and can't do in this folder.
```

Claude will list the files (hello.txt, maybe myself.md) and describe its capabilities in plain English. **Read what it says.** It's effectively telling you the boundaries of this session.

Then ask:

```
What's one thing you'd love to build in this folder if I gave you 30 minutes?
```

Don't take its suggestion yet — but read what it proposes. You'll see the shape of what Claude Code is actually good at.

## Common traps

- **"I want Claude to do something outside this folder."** You'll have to either start it from a different folder, or symlink/move files in. Don't fight the boundary — it's a safety feature.
- **"I'm not going to be a developer though."** Right. And you don't need to be. You're an operator. You direct, review, ship. Claude is your developer.
- **"What if Claude breaks something?"** It can't break much in an isolated project folder. Once you're working in real client code, you use Git (Lesson 2.6) so every change is reversible.

## Check yourself

1. What's the difference between Claude.ai (website) and Claude Code (in your terminal)?
2. Name 3 of the 5 capabilities that make Claude Code different from a chatbot.
3. What does the "unfair advantage" on Upwork actually consist of, in practical terms?

## Next lesson

→ [2.2 — The terminal for non-developers — the only 12 commands you need](02-02-terminal-survival.md)
# 2.2 — The terminal for non-developers: the only 12 commands you need

## Why this matters

The terminal looks scary because developers gatekept it for decades, not because it's actually hard. You need maybe twelve commands to do real work with Claude Code. Everything else is cosplay. This lesson teaches the twelve. After it, the terminal becomes boring in the best way — a tool you reach for without thinking.

## What you'll learn

- The 12 commands that cover 95% of Claude Code-adjacent work.
- How to navigate folders without a file manager.
- How to copy, move, and delete files from the command line.
- The 3 keyboard shortcuts that save the most time.

## The lesson

### The mental model

The terminal is a way to talk to your computer with text instead of clicks. That's it. You're always standing "in" some folder — your **current working directory**. Most commands touch the folder you're standing in, or files inside it.

Your current folder shows up in the prompt (the text before the cursor). Forgot where you are? Run `pwd` to print it.

### The 12 commands

These work on Mac and WSL Ubuntu (Windows). The command-line conventions are nearly identical across both, which is one of the few times Microsoft and Apple agreed on something.

**1. `pwd`** — "print working directory." Where am I right now?

**2. `ls`** — "list" the files in the current folder.
  - `ls -la` shows hidden files (anything starting with `.`) plus details.

**3. `cd`** — "change directory." Move into another folder.
  - `cd ~` goes home (your user folder).
  - `cd ..` goes up one level.
  - `cd ~/claude-projects/first-project` jumps directly there.

**4. `mkdir`** — make a new folder.
  - `mkdir -p ~/projects/new-thing` (the `-p` makes parent folders if they don't exist).

**5. `touch`** — create an empty file.
  - `touch notes.md`

**6. `cat`** — print a file's contents to the terminal.
  - `cat hello.txt`

**7. `cp`** — copy a file.
  - `cp source.txt destination.txt`
  - `cp -r folder1 folder2` (the `-r` copies a whole folder).

**8. `mv`** — move OR rename a file.
  - `mv old-name.txt new-name.txt` renames.
  - `mv file.txt ../other-folder/` moves.

**9. `rm`** — remove a file.
  - `rm file.txt` (no trash bin, no undo — gone).
  - `rm -rf folder/` deletes a folder and everything inside it, recursively. This is the "oops I just deleted three months of work" command. Respect it.

**10. `code .`** — open the current folder in VS Code (if installed).
  Optional, but useful when you want to see all the files Claude is editing in a side panel. You're not writing code in VS Code — you're just watching Claude work. It's the difference between listening to someone describe their edits vs. seeing them live.

**11. `claude`** — start Claude Code in the current folder.

**12. `git status` / `git add` / `git commit`** — saving versions of your work. Full treatment in Lesson 2.6.

That's it. Twelve commands. Everything else is just flags and combinations. You'll use the first six every single day.

### The 3 keyboard shortcuts that matter

**Tab to autocomplete.** Type the first few letters of a file or folder name and press Tab. The terminal fills the rest in. Saves typing, prevents typos, makes you look like you know what you're doing.

**Up arrow to repeat.** Press Up to cycle through previous commands. Run the same thing again without retyping. You'll use this dozens of times a day.

**Ctrl+R to search history.** Press `Ctrl+R`, start typing — the terminal finds the matching command from your history. Press Enter to run, Esc to bail.

Learn these three and the terminal stops feeling like punishment.

### Reading a path

Paths look like `~/claude-projects/first-project/hello.txt`. Here's how to read them:

- `/` is the separator between folders.
- `~` means "my home folder" (e.g., `/Users/yourname/` on Mac, `/home/yourname/` on WSL).
- `.` means "the current folder." Almost never typed explicitly but it appears in errors and configs.
- `..` means "one folder up."

So `~/claude-projects/first-project/hello.txt` reads as: "starting at my home folder, go into `claude-projects`, then `first-project`, then the file `hello.txt`."

### A cheat sheet you can save

Save this somewhere or print it. Copy-paste into a note:

```
WHERE AM I?       pwd
WHAT'S HERE?      ls -la
GO HOME           cd ~
GO UP             cd ..
GO SOMEWHERE      cd <path>
NEW FOLDER        mkdir -p <name>
NEW FILE          touch <name>
READ A FILE       cat <name>
COPY              cp <src> <dst>
MOVE/RENAME       mv <src> <dst>
DELETE FILE       rm <name>
DELETE FOLDER     rm -rf <name>     ⚠️ careful
START CLAUDE      claude
EXIT CLAUDE       /exit
```

## The build step

Open your terminal and run these ten commands in order:

1. Go home: `cd ~`
2. Make a new folder: `mkdir -p ~/claude-projects/terminal-practice`
3. Go into it: `cd ~/claude-projects/terminal-practice`
4. Create three files: `touch a.txt b.txt c.txt`
5. List them: `ls`
6. Rename one: `mv b.txt renamed.txt`
7. Make a subfolder: `mkdir docs`
8. Move a file into it: `mv c.txt docs/`
9. List recursively: `ls -R`
10. Delete the whole practice folder: `cd ~ && rm -rf ~/claude-projects/terminal-practice`

If you did that without panicking, you're done. The terminal is now demystified. Move on.

## Common traps

- **"I'm scared I'll delete something important."** Stay inside `~/claude-projects/` while learning. There's nothing important there. You can't break your computer with `rm` if you're only deleting practice files. The danger is real, but only if you're wandering around system directories typing `rm -rf` at random.
- **"`command not found`."** The program isn't installed, or the terminal can't see it. Close and reopen the terminal. Still broken? Ask Claude in a fresh session.
- **"My prompt is huge and full of color codes." / "My prompt is just `$` and looks boring."** Terminal prompt appearance varies wildly. The commands work the same. Customize it later if you care.
- **"I want to use the GUI file manager instead."** Fine for one-off moves when you're not working with Claude. But for real project work, the terminal is faster. You'll notice after three days.

## Check yourself

1. What's the difference between `cd` and `mkdir`?
2. What does `rm -rf folder/` do, and why is it dangerous?
3. What does pressing Tab do mid-command?

## Next lesson

→ [2.3 — Files, folders, and projects — how Claude Code thinks about your computer](02-03-files-and-projects.md)
# 2.3 — Files, folders, and projects: how Claude Code thinks about your computer

## Why this matters

Most beginners stuff every project into the same folder, lose track of what's where, and end up with a mess that Claude can't navigate. A 5-minute habit — one project = one folder = one Claude session — saves hundreds of hours over a year. Let's build that habit now.

## What you'll learn

- The "one project, one folder" rule and why it matters.
- How to organize your computer so Claude has a clear view.
- A recommended folder structure you'll use forever.
- Why dot-files matter (`.git`, `.gitignore`, `.env`).

## The lesson

### The rule: one project, one folder

A "project" in Claude-land is anything you're working on as a unit. A client landing page. The scout agent we'll build in Module 6. Your portfolio site. Each of these gets its own folder.

When you `cd` into a project folder and start `claude`, Claude treats that folder as its entire world. It can read every file in it, write new files, edit existing ones. But it can't see anything outside that boundary.

This containment gives you two things:

1. **Safety.** Claude can't accidentally touch files in some other project.
2. **Context.** Claude sees only what's relevant to this work. No noise from unrelated code.

### Recommended folder structure

Here's the structure I'd put in place today, before you build anything else:

```
~/claude-projects/
  ├── 01-portfolio/                ← your own portfolio site
  ├── 02-scout-agent/              ← the Upwork scout (Module 6)
  ├── clients/
  │   ├── 2026-05-acme-landing/    ← one folder per client job
  │   ├── 2026-05-bob-scraper/
  │   └── ...
  ├── learning/                    ← throwaway experiments
  │   ├── 2026-05-15-tried-mcp/
  │   └── ...
  └── templates/                   ← reusable starting points
      ├── landing-page-template/
      └── scraper-template/
```

A few principles in there:

- **Top-level numbered for your own projects** (01-, 02-) so they sort.
- **`clients/` folder, then date-prefix each job.** You get a chronological timeline you can scan at a glance.
- **`learning/` for experiments.** Everything you build to practice goes here. Frees you up to throw things away without guilt.
- **`templates/` for reusable starting points.** When you've built three landing pages, save a generalized one as a template. Next job starts at minute zero.

This structure scales from 1 client to 100. You won't outgrow it — I'm still using the same shape I set up in 2019.

### What goes inside a project folder?

A typical project folder for a landing-page job might look like:

```
2026-05-acme-landing/
  ├── CLAUDE.md          ← project brief Claude reads automatically
  ├── README.md          ← human-readable summary
  ├── index.html         ← the actual deliverable
  ├── style.css
  ├── assets/
  │   └── logo.png
  ├── notes/
  │   └── client-call-transcript.md
  ├── .gitignore         ← tells git which files to skip
  └── .git/              ← git's version history (invisible normally)
```

You don't need every one of these for every project. Start small, grow naturally.

### Dot-files: what they are and why you'll see them

Anything starting with `.` is hidden by default. The terminal won't show them with `ls` unless you add `-a`. Your file manager might hide them too.

Important ones you'll encounter:

- **`.git/`** — where git stores all your version history. Don't edit its contents directly. Just know it's there.
- **`.gitignore`** — a text file listing things git should ignore (secret keys, build artifacts, etc.).
- **`.env`** — environment variables and secrets (API keys, passwords). Should always be in `.gitignore` so it never gets pushed to GitHub.
- **`CLAUDE.md`** — actually NOT a dot-file (no dot), but functionally similar — a config file Claude reads automatically. Visible by design.

### Where NOT to put your projects

- **Desktop.** Desktops accumulate clutter. You'll lose things.
- **Downloads.** Same problem — it's a dumping ground, not a filing system.
- **iCloud Drive (Mac).** iCloud sync mid-edit can corrupt files, especially `.git/` folders. Keep dev work outside iCloud.
- **OneDrive (Windows).** Same corruption risk from background sync.
- **Network drives.** Slow + file-locking issues.

Keep projects in a plain local folder under your home directory (`~/`). Fast, safe, no sync weirdness.

## The build step

Set up your folder structure now. Just run:

```
mkdir -p ~/claude-projects/{01-portfolio,02-scout-agent,clients,learning,templates}
cd ~/claude-projects
ls
```

You should see all 5 folders. Empty, but ready.

Now move your existing `first-project` from Lesson 0.6 into `learning/`:

```
mv ~/claude-projects/first-project ~/claude-projects/learning/2026-05-first-claude-session
```

Confirm it's there:

```
ls ~/claude-projects/learning/
```

You've just done your first folder cleanup. Welcome to organized life.

## Common traps

- **"I'll just keep one big folder for everything."** You'll regret it by month 2. Multiple folders is free — use them.
- **"I want a nested structure six levels deep."** Resist. Three levels deep is the max for anything you want to find without archaeology.
- **"Should I use spaces in folder names?"** No. Use hyphens or underscores. Spaces break some scripts and are annoying to type in the terminal. `2026-05-acme-landing` good. `2026 05 Acme Landing` bad.

## Check yourself

1. Why is "one project, one folder" a rule worth following?
2. What goes in `templates/` vs `clients/`?
3. Why shouldn't you put projects in iCloud Drive?

## Next lesson

→ [2.4 — CLAUDE.md — teaching Claude about your project once, forever](02-04-claude-md.md)
# 2.4 — CLAUDE.md — teaching Claude about your project once, forever

## Why this matters

Claude has amnesia (Lesson 1.1). Every new session starts blank. The fix is CLAUDE.md — a single markdown file in your project that Claude reads automatically when you start a session. It's your project's persistent brief. Without it, you re-explain everything every morning. With it, Claude wakes up already briefed.

## What you'll learn

- What CLAUDE.md is and how Claude uses it.
- What to put in it (and what not to).
- A reusable template you can copy.
- How to use `/init` to bootstrap one automatically.
- Project CLAUDE.md vs. global CLAUDE.md.

## The lesson

### What it is

`CLAUDE.md` is a plain markdown file you put at the root of your project. When you start Claude Code in that folder, the file is automatically loaded into Claude's context — meaning Claude reads it before doing anything else. It's essentially Claude's job description for this project.

### What to put in it

Good CLAUDE.md content (per project):

1. **What this project is.** One paragraph. The goal, the audience, the deliverable.
2. **The tech stack.** What languages, frameworks, libraries are used or should be used.
3. **Conventions and style.** "All filenames are kebab-case." "Use Tailwind, not custom CSS." "No external dependencies unless approved."
4. **Important context.** "The client is non-technical, so commit messages should be plain English." "The deadline is Friday." "Avoid the `requests` library — use `httpx`."
5. **What's done, what's left.** A quick status snapshot. Update at end of each session.
6. **Gotchas.** "Don't restart the Postgres container — it loses data." "The login flow breaks on Safari, don't touch it yet."

### What NOT to put in it

- **Secrets.** Never. API keys, passwords, tokens. Use `.env` for those.
- **Long copy-pasted documentation.** Link to it instead, or point Claude at a docs folder.
- **Every micro-decision you've ever made.** Keep it focused on what's load-bearing.

A great CLAUDE.md is 50-200 lines. If it's 800 lines, it's bloated.

### A reusable template (battle-tested)

Copy this. Adapt per project. This template is the one used in the worked-example client engagement in `research/worked-example-client-engagement.md` — it survives a real contract.

```markdown
# Project: [Name]

## What this is
[One paragraph — what we're building, for whom, and what success looks like.]

## Status (as of YYYY-MM-DD)
**Done:**
- [bullets — concrete completed work]

**In progress:**
- [what's actively being worked on this session]

**Next:**
- [the very next 1-3 things, in order]

**Blocked:**
- [anything waiting on the client or external action]

## Acceptance criteria
The project is "done" when ALL of these are true:
- [Verifiable criterion 1]
- [Verifiable criterion 2]
- [Verifiable criterion 3]

(If these aren't clear, you can't tell when you're finished. Get them in the SOW before building.)

## Tech stack
- **Language(s):** [e.g., Python 3.12 ONLY — client runs 3.11, do not use 3.12-specific syntax.]
- **Frameworks:** [e.g., none — vanilla HTML/CSS/JS. No Tailwind. No React.]
- **Hosting:** [e.g., Vercel Hobby tier. Free.]
- **Dependencies:** [list, with versions]
- **What we explicitly do NOT use:** [e.g., jQuery, Selenium, anything requiring a paid SaaS.]

## Conventions
- **File naming:** kebab-case for files, snake_case for Python identifiers.
- **Code style:** [e.g., 2-space indent, double quotes for strings.]
- **Commit style:** [e.g., "feat: ...", "fix: ...". Short imperative.]
- **Comments:** only where the WHY isn't obvious. Don't narrate the code.
- **Always prefer:** editing existing files over creating new ones; small surgical changes over rewrites.
- **Never:** add a dependency without checking with me; commit `.env`; push directly to main.

## Client / context
- **Client:** [name + role + technical level — "Lina, non-technical founder"]
- **Tone of voice** (for any client-facing copy): [e.g., warm, direct, no jargon.]
- **Deadlines:** [hard date if any]
- **Communication:**
  - All client comms via Upwork until contract is closed.
  - Daily one-line update from me regardless of progress.
  - Response time: under 2 hours during 9am-6pm UTC+4.
- **What this client cares about most:** [the one thing — "reliability over features"]

## Out of scope (so we don't quietly drift into it)
- [Explicit list of things the client has asked about but we're NOT including]
- [Anything that came up in scoping that got deferred to "phase 2"]

## Gotchas (things that will trip you up if you don't know)
- [e.g., the client's last freelancer used a Zapier code step with custom JS — we're replacing it, but the logic needs to be preserved exactly.]
- [e.g., the Klaviyo API rate-limits at 250 events/sec — implement retry-with-backoff.]
- [Anything that already broke once during this project]

## Verification policy
- Use `/verify` (CoVe) for any code involving:
  - External API integrations (signatures, auth, payload shapes)
  - Cryptographic operations
  - Anything involving money or PII
- Always read the actual provider docs before writing the integration code.

## How I work
- I'm a Claude Code operator, not a developer. I read every output before sending to clients.
- Show me the plan before doing anything destructive.
- Push back if you think I'm asking for something dumb. "Are you sure you want to X because Y?" is welcome.
- When I say "commit," that's a git commit with a meaningful message.

## End-of-session ritual
Before I close the session:
1. Update the Status section above with what changed.
2. Update the Gotchas section with anything new we learned.
3. Make sure there's a fresh git commit.
```

That's the working template. Copy that into a new `CLAUDE.md` in any project folder and Claude is briefed enough to be productive from message one.

### `/init` — auto-bootstrap

Claude Code has a slash command that creates a CLAUDE.md for you based on whatever's already in the project folder. Run it inside Claude Code:

```
/init
```

It scans your files, asks you a few questions, and produces a starter CLAUDE.md. Useful when you inherit a project or want a quick scaffold.

You'll always want to edit what it generates — `/init` is a starting point, not a finished file.

### Project-level vs. global CLAUDE.md

There are two CLAUDE.md files Claude can read:

- **Global** — at `~/.claude/CLAUDE.md`. Loaded into *every* Claude Code session, no matter what folder. Use this for instructions that apply to you personally, not a specific project.
- **Project** — at `./CLAUDE.md` (root of your project folder). Loaded for sessions in that folder.

Both load. Project-level wins on conflicts.

**What to put in the global one** (eventually — not on day one):

- Your name, role, and how you prefer to work.
- Common shortcuts and habits.
- Tools you always use.

Example global snippet:

```markdown
# About me

I'm a freelancer building things on Upwork using Claude Code. I'm not a developer; I'm an operator. I read every output. Push back when you think I'm wrong.

# Defaults

- Default language for new scripts: Python.
- Default web stack: vanilla HTML/CSS/JS, no build tools.
- Default style: keep it minimal, no over-engineering.
- Always show me the plan before doing anything destructive.

# Voice

When writing copy for me, default to direct, conversational, no clichés.
```

Don't make the global file too long. Save the project-specific stuff for project files.

### When Claude starts getting weird, hit `/clear`

A practical note that pairs with CLAUDE.md. After an hour or two in the same Claude Code session, you may notice Claude forgetting earlier instructions, mixing up which file is which, or producing more generic answers than it did at the start. That's the working memory filling up. The fix is one command:

```
/clear
```

It wipes the conversation. CLAUDE.md still loads, so the project context is intact — but the noise from the previous hour is gone. Use `/clear` between distinct tasks ("I just finished the landing page, now let me write the SOW") and any time the quality drops. It's not a punishment; it's hygiene.

One related habit: don't paste huge files into chat. Save them in the project and tell Claude "read X.txt." Pasted content sits in the conversation forever and eats the same memory. Files on disk can be re-read on demand.

### When CLAUDE.md doesn't help

CLAUDE.md is for *persistent* context. It's not for:

- Today's task-specific instructions (those go in the prompt).
- Long reference material (use a docs/ folder and tell Claude to read it).
- Anything that changes more than once a week (you'll fall behind on updates).

## The build step

Two things.

**1. Create a global CLAUDE.md.** In your terminal:

```
mkdir -p ~/.claude
touch ~/.claude/CLAUDE.md
```

Open the file (`code ~/.claude/CLAUDE.md` if you have VS Code, or your text editor of choice) and paste a starter — using the "About me" template above. Edit it to be true for you.

**2. Create a project CLAUDE.md.** Go to a project folder (e.g., your portfolio folder). Create `CLAUDE.md` using the longer template above. Adapt it to that specific project.

Then start Claude Code in that folder:

```
cd ~/claude-projects/01-portfolio
claude
```

Type:

```
What do you know about this project? Summarize what's in CLAUDE.md.
```

Claude should reply with a clean summary. **That's CLAUDE.md doing its job.** You didn't have to explain anything.

## Common traps

- **"I made CLAUDE.md once and forgot about it."** Keep it living. End-of-session updates take 2 minutes and prevent drift.
- **"I put secrets in CLAUDE.md."** Don't. Move them to `.env` immediately. CLAUDE.md often ends up in git history, which can leak.
- **"My CLAUDE.md got huge."** Split it. Move detailed sub-areas into `docs/` files and reference them from CLAUDE.md: "For database conventions, read docs/db.md when needed."
- **"Claude isn't following my CLAUDE.md."** Either the session got long enough that the file scrolled out of working memory (Claude's "amnesia," covered in Lesson 1.1), or the instructions in it are too vague. Tighten the rules; restart the session.

## Check yourself

1. Where does CLAUDE.md live, and when does Claude read it?
2. What should never go in CLAUDE.md?
3. What's the difference between the global CLAUDE.md and a project's CLAUDE.md?

## Next lesson

→ [2.5 — Permission modes — auto-accept, ask, and when to actually trust Claude](02-05-permission-modes.md)
# 2.5 — Permission modes: auto-accept, ask, and when to actually trust Claude

## Why this matters

By default, Claude Code asks before doing anything — every file edit, every command, every web fetch. Safe but slow. There are faster modes that let Claude work autonomously. Knowing when to use which mode is the difference between "Claude makes me approve 90 prompts in an hour" and "Claude builds a feature while I go make coffee."

## What you'll learn

- The 3 permission modes you'll use day-to-day.
- When to use each one.
- The "danger zone" mode and the only scenarios it's appropriate for.
- How to set defaults so you're not constantly toggling.

## The lesson

### The 3 modes you'll actually use

**1. Ask (default).** Claude proposes every action. You hit Enter to approve. Use this when:
- You're feeling out what Claude will try in a brand new session.
- You're working in client production code and want a sanity check before each change.
- You don't 100% trust where Claude is going.

**2. Accept Edits.** Claude can edit files in the project without asking, but still asks for commands and web fetches. This is where you spend most of your time mid-build — you've established the direction, Claude is iterating on files, and you don't need to approve every comma placement.

Toggle with `Shift+Tab` inside Claude Code.

**3. Plan mode.** Claude can read files and plan, but cannot edit or run anything until you approve the plan. Use this for big tasks where you want to see the strategy before any work begins — Claude shows you what it *would* do, you say yes or redirect, then it executes.

Toggle with `Shift+Tab` (cycles through modes).

Look at the visible indicator in the Claude Code UI before you start a big task. It'll show the current mode — usually a small label like "ask" or "auto-accept" at the bottom of the window.

### The danger zone: `--dangerously-skip-permissions`

When you start Claude with this flag:

```
claude --dangerously-skip-permissions
```

Claude does **everything** without asking. Edits files. Runs commands. Installs packages. Calls APIs. All silent. All trusted. Claudemaxxing.org calls this "yolo mode," and the name fits — it's how autonomous loops work, because you can't have a 6-hour Ralph loop if Claude is waiting for permission every 90 seconds.

**When it's appropriate:**

- Inside a **sandboxed** environment (a Docker container, a VM, an isolated cloud sandbox).
- For the Ralph autonomous loops we cover in Lesson 3.5.
- For the scout agent in Module 6 (running on a schedule).
- For throwaway experiments in `~/claude-projects/learning/` where you don't care if files get nuked.

**When it's never appropriate:**

- In your real client project folders. Don't.
- In any folder containing things you can't lose.
- On a machine where Claude can reach the rest of your filesystem (Mac/WSL aren't sandboxed).

Even within autonomous loops, smart freelancers run them inside a **git repo** (Lesson 2.6) so every change is recoverable. The danger of yolo mode is bounded by git's ability to roll back.

### How to set defaults

Most people don't bother with permanent defaults — they just toggle live with `Shift+Tab` as they work. But if you want to see or change your settings:

- `/config` shows your current settings.
- `Shift+Tab` cycles through Ask → Accept Edits → Plan → Ask.
- You can edit `~/.claude/settings.json` to set permanent defaults.

The standard pattern: start in **Ask** mode, toggle to **Accept Edits** mid-task once you're confident in the direction.

### What "approving" actually approves

When Claude asks to run a command, look at the command. Read it. Don't reflexively press Enter just because Claude proposed it.

Safe approval: `npm install lodash`. You know what this does.

Suspicious approval: `rm -rf ~/important-folder`. Do NOT approve this even by accident. Hit `n` or Escape.

Claude is usually right but isn't infallible. Reading commands takes 5 seconds and saves catastrophes.

### Sandboxes (a peek ahead)

Eventually you'll want to run Claude in something more isolated than your laptop — especially for autonomous loops. Options:

- **Docker container** — sandboxed environment on your machine.
- **Vercel Sandbox** — cloud sandbox built specifically for AI agent execution.
- **A separate user account on your laptop** — lighter isolation.
- **A throwaway VM** — heaviest isolation.

We won't cover sandbox setup in this course beyond the concept. For Module 6's scout agent, we'll keep it simple and run locally with safety limits.

## The build step

Open Claude Code in your portfolio folder. Run through the cycle:

1. `Shift+Tab` once. Look at the indicator — you should be in Accept Edits mode now.
2. Ask Claude to: `add a contact section to index.html with my email address`. Watch it edit the file without asking. (It'll still ask for any commands.)
3. `Shift+Tab` again. You're in Plan mode.
4. Ask Claude to: `add an FAQ section.` Claude proposes a plan but doesn't execute. Read the plan. Say "looks good, do it" — now Claude executes.
5. `Shift+Tab` to cycle back to Ask.

You've now used all 3 modes and felt the difference. That muscle memory is more useful than knowing the theory.

## Common traps

- **"I'll just yolo everything from day one."** No. Wait until you have git and a habit of reviewing diffs. Yolo mode + no git = potential for tears.
- **"Approving everything is slow."** Yes — that's why Accept Edits exists. Toggle into it mid-build.
- **"Claude did something I didn't expect."** Hit `Ctrl+C` to stop. Read what happened. Revert with git (next lesson). Lower the trust level.
- **"Where's the indicator that shows the mode?"** Bottom of the Claude Code UI — usually a small label like "auto-accept" or "plan." If you can't find it, run `/config`.

## Check yourself

1. What does `Shift+Tab` do inside Claude Code?
2. When is `--dangerously-skip-permissions` actually appropriate?
3. Why does running yolo mode inside a git repo bound the risk?

## Next lesson

→ [2.6 — Git in one page: saving your work without breaking it](02-06-git-basics.md)
# 2.6 — Git in one page: saving your work without breaking it

## Why this matters

Git is a time machine for your project. Every time you save a "version," you can rewind to it later. This is what lets you take risks (try a refactor, let Claude yolo, experiment) without fear. If anything breaks, you roll back. Without git, you live in fear of breaking things. With git, you ship faster because the floor is set.

## What you'll learn

- What git is, in plain English.
- The 5 commands you'll use 95% of the time.
- How to push your work to GitHub for free backups + a portfolio.
- The two failure modes you'll hit and how to recover.

## The lesson

### What git is

Git is a program that takes snapshots of your project folder. Each snapshot is called a **commit**. You can have hundreds of commits in a project. Each commit has:

- A unique ID.
- A message you wrote ("added contact form," "fixed footer bug").
- The exact state of every file at that moment.

You can travel between commits. Roll back. Branch off. Compare. It's how every developer in the world manages code, and it's how Claude Code expects to work.

For our purposes, git does three big things:

1. **Saves versions** so you can roll back when something goes wrong.
2. **Tracks what changed** so you can review Claude's edits before committing.
3. **Backs up to GitHub** so you have a copy if your laptop dies.

### Install git (if needed)

**Mac:** Already installed if you ran the Homebrew setup in 0.5. Otherwise: `brew install git`.

**WSL Ubuntu:** `sudo apt install -y git`.

Confirm: `git --version` should print a version.

### Configure git once

Tell git who you are (only need to do this once per machine):

```
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Use the email tied to your GitHub account. This becomes part of commit history.

### The 5 commands you'll use

**`git init`** — start tracking this folder with git.
Run once per project. Creates a hidden `.git/` folder.

**`git status`** — what's changed since the last commit.
Shows which files are new, modified, or deleted. Read this constantly.

**`git add <file>`** — stage a file for the next commit.
`git add .` stages everything in the current folder.

**`git commit -m "message"`** — save a snapshot with a description.
Always write meaningful messages. "fix" is bad. "fix: contact form was missing email field" is good.

**`git log`** — show the history of commits.
`git log --oneline` for a compact view.

That's it. 95% of your daily git use.

### The full beginner workflow

In a new project folder:

```
git init
# ...do work...
git status                      # see what changed
git add .                       # stage everything
git commit -m "initial setup"   # save snapshot
# ...more work...
git status
git add .
git commit -m "added landing page"
# ...etc
```

Commit often. After every meaningful chunk of work — a feature added, a bug fixed, a chapter finished. Not after every keystroke, but more often than you think.

A good rule of thumb: **if you'd be sad to lose this 30 minutes of work, commit.**

### Connecting to GitHub

GitHub stores your git history online. It's free for personal projects.

**Setup once:**
1. Go to `github.com`, sign in.
2. Click the `+` icon in top-right, "New repository."
3. Name it (e.g., `my-portfolio`). Make it Public or Private.
4. **Do NOT initialize with a README** — leave it empty.
5. After creating, GitHub shows you commands. Copy them.

**Connect your local project:**

```
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

First time you push, GitHub will ask for credentials. Use a **personal access token** (Settings → Developer Settings → Personal Access Tokens → Generate) as your password.

**After first push:**

```
git add .
git commit -m "my changes"
git push
```

That's it. Your code is now backed up online.

### Rolling back

Things will break. Here's how you recover.

**"I want to undo the last commit but keep my changes."**

```
git reset --soft HEAD~1
```

The commit is undone, your changes are still in the folder.

**"I want to nuke uncommitted changes and go back to the last commit."**

```
git checkout .
```

Or, more aggressively:

```
git reset --hard HEAD
```

⚠️ This deletes uncommitted work. Only use when you're sure.

**"I want to see what changed since the last commit."**

```
git diff
```

Shows a colored diff: red lines removed, green lines added.

**"I broke everything 3 commits ago and want to time-travel."**

```
git log --oneline
# Find the commit ID you want, e.g., abc1234
git checkout abc1234
```

You're now at that point in history. To stay there as your new state, branch off; to go back to latest:

```
git checkout main
```

### `.gitignore` — files git should ignore

A text file at the root of your project. Each line is a pattern. Common entries:

```
node_modules/
.env
.DS_Store
*.log
dist/
build/
```

You always want `.env` in here. Always. Never let secrets get committed.

Create it:

```
touch .gitignore
```

Then edit it (e.g., `code .gitignore`) and paste a starter set.

### How this pairs with Claude

The workflow:

1. Commit before letting Claude do big edits.
2. Let Claude work.
3. `git diff` to review what Claude actually changed.
4. If it's good, commit. If not, `git checkout .` to throw it away and try again.

This is what makes Accept Edits and yolo mode safe to use. Every change is reversible.

## The build step

Pick a project folder (e.g., your portfolio). Run:

```
cd ~/claude-projects/01-portfolio
git init
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo ".DS_Store" >> .gitignore
git add .
git commit -m "initial project setup"
git log --oneline
```

You should see one commit in the log. Welcome to git.

Now connect it to GitHub:

1. Create an empty repo on GitHub called `my-portfolio` or whatever.
2. Follow the connect-and-push steps above.

Once it works, **make a change, commit, push.** Go look at GitHub. Your change is there.

This loop — change, commit, push — is the rhythm of every development project from here on.

## Common traps

- **"I forgot to `git init` before I started working."** No problem. Init now. Everything in the folder is "new" and gets committed as one big initial state.
- **"My commit messages are all 'updated stuff.'"** Yes, that's the universal beginner mistake. The future you who needs to debug something will hate present you. Take 10 seconds and write what changed.
- **"I committed `.env` by accident."** Ugh. You have to rewrite history. Ask Claude: "Help me remove .env from git history." Then **change every secret in that file** because it's been exposed.
- **"Push failed: rejected."** Means your local is behind GitHub's version. Pull first: `git pull --rebase origin main`. Then push again.

## Check yourself

1. What does `git commit` actually save?
2. Why is `.gitignore` important — and what must always be in it?
3. What's the rollback command for "throw away uncommitted changes"?

## Next lesson

→ [2.7 — Reading errors without panicking](02-07-reading-errors.md)
# 2.7 — Reading errors without panicking: the 5 patterns

## Why this matters

Errors look terrifying. They're long, red, full of file paths, and seem to be in a language only developers can read. They aren't. Once you know the 5 patterns, you skim the wall of text, spot the line that matters, and tell Claude what it says. Claude usually fixes it. Total time: under a minute.

## What you'll learn

- What an error message actually contains (it's almost always the same shape).
- The 5 most common error types you'll see.
- The "give it to Claude" workflow that solves 95% of them.
- When to stop trying and rephrase the request.

## The lesson

### The shape of an error

Every error has 2-3 parts:

1. **The summary line.** One sentence. This is the error message. Usually at the top OR bottom of the wall of text.
2. **The stack trace.** A list of file paths and line numbers showing the chain of function calls that led to the error.
3. **Sometimes — a hint.** The interpreter might suggest what to try.

You only need to read the **summary line** and the **first line of the stack trace**. That's it. Skip everything else.

### Example — a Python error

```
Traceback (most recent call last):
  File "/Users/you/projects/scraper/main.py", line 14, in <module>
    soup = BeautifulSoup(html, "html.parser")
NameError: name 'BeautifulSoup' is not defined
```

You read:

- Summary line (bottom): `NameError: name 'BeautifulSoup' is not defined`.
- First stack line: `main.py, line 14`.

Translation: in `main.py` at line 14, the code tried to use something called `BeautifulSoup` that hasn't been defined. (Almost certainly: forgot to `import` it.)

### The 5 most common patterns

**1. "X is not defined" / "X is not a function" / "cannot find X"**

Something is being used that doesn't exist or wasn't imported. Most common cause: missing `import` statement, typo in name, or the library isn't installed.

**Fix:** Tell Claude. "Got this error: [paste]. Probably missing import." Claude adds the import.

**2. "X is not iterable" / "X has no attribute Y" / "TypeError"**

You're treating a value as something it isn't. E.g., treating `None` as a list, treating a number as text.

**Fix:** Tell Claude what variable might be the issue. Claude usually adds a check or fixes upstream.

**3. "Connection refused" / "ECONNREFUSED" / "Could not connect"**

A network call failed. Probably a server that's not running, wrong URL, or firewall blocking.

**Fix:** Check if the thing you're connecting to is running. For a local server, did you start it? For an external service, is your internet on? Is the URL correct?

**4. "Permission denied" / "EACCES" / "Operation not permitted"**

You don't have permission to do that operation. Often because you're trying to write to a system folder, or a file is locked.

**Fix:** If it's a `pip` or `npm install`, prefix with `sudo` (or stay in a user folder). If it's a file, check ownership.

**5. "Module not found" / "package not installed"**

A library your code wants doesn't exist on your machine.

**Fix:** Install it. The error usually tells you which library. `pip install <name>` for Python, `npm install <name>` for JS.

### The "give it to Claude" workflow

This is the procedure for any error you don't immediately recognize:

1. **Copy the entire error.** Including the stack trace.
2. **Paste it into Claude.** No need to explain — Claude reads it.
3. **Tell Claude what you were doing.** "I was running `npm start` when this happened."
4. **Ask:** "What's the most likely cause and how do I fix it?"

This works for 95% of errors. Claude has seen every error in existence and recognizes patterns instantly.

### What to do when Claude's fix doesn't work

Sometimes the fix breaks something else, or doesn't fix anything. Then:

1. **Don't accept more fixes blindly.** Stop, think.
2. **Ask Claude to explain what the error means and what likely caused it.** Understanding it leads to better fixes.
3. **Use the Critique pattern.** "You proposed fix X. What's the most likely way that fix is wrong?"
4. **Roll back with git** (`git checkout .`) and try a different approach.

A loop of "Claude fixes, breaks more, fixes, breaks more" usually means you need to step back, not keep pushing.

### Reading errors in different ecosystems

Whatever language or tool — Python, JavaScript, shell scripts, Node, web frameworks — errors follow the same shape. Top or bottom line is the message. Stack is the breadcrumb. Don't be intimidated by 80-line stack traces. They're not asking you to read 80 lines.

### A tip: full-screen the error in your terminal

Some terminals truncate long lines. If an error looks cut off:

- Scroll back in your terminal (mouse wheel or `Cmd+F` on Mac).
- Or pipe the output to a file: `command-that-errors > error.log 2>&1`, then `cat error.log`.

Claude reads the full thing better than you do — give it the full thing.

## The build step

Cause an error on purpose. In Claude Code:

```
Write a small Python script called broken.py that uses the requests library to fetch a URL but DON'T add the import statement. The script should just have one line: response = requests.get("https://example.com")
```

Then run it:

```
python broken.py
```

You'll see a `NameError: name 'requests' is not defined`.

Now copy the error and paste it back to Claude:

```
Got this error when I ran broken.py: [paste the full error]
What's wrong and how do I fix it?
```

Watch Claude diagnose and fix it. Notice that you didn't need to know what was wrong — you needed to know how to ask.

That's the whole skill.

## Common traps

- **"This error is too long, I'll just paste the first 5 lines."** Paste the whole thing. The line that matters might be anywhere.
- **"I don't want to bother Claude with errors."** That's literally what it's for. Faster than Stack Overflow, more accurate than guessing.
- **"Claude says the fix worked but the error came back."** It's a different layer of the issue. Iterate. Or — better — paste the new error and treat it as new.
- **"I should learn to debug myself instead of relying on Claude."** Eventually, yes. For now, leverage. You're shipping client work, not interviewing for a developer job.

## Check yourself

1. Which line of an error message is usually the most important?
2. What's the workflow when you don't recognize an error?
3. When should you stop accepting Claude's fixes and step back?

## Next lesson

→ [2.8 — Your first real build: a personal landing page in 30 minutes](02-08-first-real-build.md)
# 2.8 — Your first real build: a personal landing page in 30 minutes

## Why this matters

This is the lesson where it gets real. You're going to use everything from Modules 0-2 to build an actual landing page for yourself. It serves three purposes: (a) you experience the full Claude Code workflow, (b) you produce something you'll genuinely use (your portfolio URL goes in your Upwork profile), and (c) you stop feeling like a beginner. By the end of this lesson, you've shipped a thing.

## What you'll learn

- The end-to-end Claude Code workflow on a real project.
- How to brief Claude well at the start of a build.
- How to iterate efficiently (use the Iterator pattern from 1.5).
- How to deploy a static site for free.
- How to feel the difference between "watching tutorials" and "shipping."

## The lesson

### The brief: what you're building

A one-page personal portfolio:

- Hero with your name, what you do, a "Hire me on Upwork" button.
- A short "What I build" section (you'll list 3-5 things even if hypothetical — landing pages, scrapers, AI automations, etc.).
- A short "Recent work" section (we'll fill this with placeholders for now; you'll swap real projects in after Module 4).
- A contact section with your email + LinkedIn + Upwork URL.
- Clean, modern design. Mobile-friendly.
- Plain HTML/CSS. No JS. No frameworks. Easy to host.

By the end, this is deployed to a live URL you can put on your Upwork profile.

### Step 1 — Set up the project (5 min)

```
mkdir -p ~/claude-projects/01-portfolio
cd ~/claude-projects/01-portfolio
git init
echo ".DS_Store" > .gitignore
claude
```

In Claude:

```
/init
```

It scans the empty folder, asks questions, and creates a starter `CLAUDE.md`. Open it up (`code CLAUDE.md` from a separate terminal, or edit in your editor of choice) and replace its content with this brief:

```markdown
# Portfolio site

## What this is
A one-page personal portfolio for [YOUR NAME], who is a freelancer specializing in Claude-powered automation, scrapers, landing pages, and small AI tools. Used to link from Upwork profile and signal credibility to clients.

## Stack
- Single HTML file with inline CSS. No JS. No build tools. Deployed via Vercel free tier.

## Style
- Modern, minimal, slightly playful. Inspired by indie hacker portfolios. Generous whitespace. One accent color.
- Mobile-first. Looks great on phone and desktop.
- Sans-serif body, slightly bigger font sizes than default. ~18px body.

## Conventions
- All filenames kebab-case.
- All copy in a direct, conversational voice. No "passionate." No "results-driven." No "I am writing to express..."

## Sections (in order)
1. Hero — name + 1-line pitch + CTA to Upwork.
2. What I build — 4 bullets with mini-descriptions.
3. Recent work — 3 placeholder project cards.
4. About — 2 paragraphs.
5. Contact — email, LinkedIn, Upwork links.

## How I work
- Show me a plan before doing anything big.
- I'll iterate on copy after you draft.
- Push back if anything sounds AI-generic.
```

Fill in your actual name. Adapt freely.

### Step 2 — Generate the first draft (10 min)

Back in Claude Code:

```
Read CLAUDE.md. Then build the landing page in a single index.html with inline CSS. Use [pick one: deep green / warm orange / cobalt blue] as the accent. Add subtle hover states on buttons and links. Make sure it looks great on mobile (max-width container, responsive font sizes). Output: only the HTML file. No extra files.
```

Claude generates `index.html`. Open it in your browser:

```
open index.html
```

(Mac. On WSL2: `wslview index.html` opens it in your default Windows browser. If `wslview` is missing: `sudo apt install wslu`.)

You'll have a draft. The layout will work, the structure will be right, but the headlines will feel generic, the spacing will be a bit cramped, and the colors might be too timid. That's normal — iteration is where you make it yours.

### Step 3 — Iterate (10 min)

Use the Iterator pattern from Lesson 1.4. Some prompts that you'll find yourself using:

- "Make the hero headline punchier. Currently it's [paste]. Try 3 alternatives."
- "The 'What I build' section is too dry. Make each bullet a one-liner with a tiny bit of personality."
- "On mobile, the spacing feels cramped between sections. Loosen it."
- "Use a slightly heavier weight for headlines — they're getting lost."
- "The colors are too pastel. Push the accent more saturated."

Each prompt = 30 seconds of typing + 10 seconds of generation + 30 seconds of reviewing. You'll do 5-10 of these. The page gets noticeably better each time.

When you like it, commit:

```
# in a separate terminal
cd ~/claude-projects/01-portfolio
git add .
git commit -m "first draft of portfolio"
```

### Step 4 — Deploy for free (5 min)

The easiest free way to put this on the internet is **Vercel**.

1. Go to `vercel.com`, sign in with your GitHub account.
2. Create a new project, "Import" — but since we haven't pushed to GitHub yet, we'll use the CLI route.
3. Install the Vercel CLI globally: `npm install -g vercel`.
4. From your project folder: `vercel`. Follow the prompts. Defaults are fine.
5. Vercel uploads the folder and gives you a URL like `your-portfolio-xyz.vercel.app`. Click it. Your site is live.

Optional: connect a custom domain (~$12/year via Namecheap or Cloudflare). Module 8 covers this.

### Step 5 — Push to GitHub (5 min)

For backups + a portfolio URL:

1. Create a new repo on GitHub called `portfolio` (or `my-name`).
2. Connect and push:
   ```
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

Done. Your portfolio is now in three places: your laptop, GitHub (source), Vercel (live).

## The build step

The whole lesson IS the build step. Do all five steps above. Don't skip the deploy. Don't skip pushing to GitHub. Don't skip the iteration.

When you're done, you should have:

- [ ] A live URL you can share.
- [ ] Source code on GitHub.
- [ ] A `CLAUDE.md` that briefs Claude on this project.
- [ ] Git history with at least 2-3 commits.

Send the live URL to a friend. See how it looks on their phone. Make 2-3 more tweaks. Commit. Push. Re-deploy (Vercel auto-deploys when you push to GitHub, so it's just `git push` from here on).

## Common traps

- **"It doesn't look right and I don't know how to describe what's wrong."** Be more concrete. Take a screenshot. Tell Claude "the spacing between hero and 'What I build' is too tight — like 30px when it should be 80px." Describe in concrete units, not vibes.
- **"Vercel deploy failed."** Read the error. Paste to Claude. 95% of the time it's a missing config file or a typo.
- **"I want fancier features — animations, scroll effects, etc."** Resist for now. Get a clean v1 live. Add fancy later. Shipped > perfect.
- **"My version doesn't look as good as the screenshots in tutorials."** That's because tutorials show you peak output. Your v1 is fine. v3 is better. v10 is great. Keep iterating.

## Check yourself

1. What's in the CLAUDE.md for this project?
2. What does `vercel` (the command) actually do?
3. Why are you putting this URL on your Upwork profile later?

## Next lesson

→ Module 3 begins: [3.1 — What "Claude Maxxing" means and why most freelancers don't do it](03-01-what-is-claude-maxxing.md)
