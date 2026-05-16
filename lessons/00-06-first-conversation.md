# 0.6 — Your first conversation with Claude Code

## Why this matters

You've installed it. Now you need the muscle memory of *using* it. This lesson is short and 100% hands-on — by the end, you'll have created a project folder, had a real conversation, and watched Claude write its first file on your computer. This is the moment "AI" stops being a thing you read about and becomes a thing you use to build stuff.

## What you'll learn

- How to create a project folder and start Claude Code inside it.
- The two most important UI conventions of Claude Code.
- How to give Claude permission to do things.
- What it feels like when Claude writes its first file for you.

## The lesson

### Step 1 — Make a project folder

Every Claude Code session lives inside a folder on your computer. That folder is the "project." Claude will only see and edit files inside that folder (unless you give it broader access). This is a safety boundary — Claude can't accidentally mess with your Documents folder or system files.

Open your terminal and run:

**Mac:**
```
mkdir -p ~/claude-projects/first-project
cd ~/claude-projects/first-project
```

**Windows (WSL Ubuntu):**
```
mkdir -p ~/claude-projects/first-project
cd ~/claude-projects/first-project
```

**Windows (PowerShell, native install):**
```
mkdir $HOME\claude-projects\first-project
cd $HOME\claude-projects\first-project
```

(Once you're inside WSL Ubuntu, Mac and WSL commands are basically the same. PowerShell uses Windows-style paths but the idea is identical.)

`mkdir -p` creates the folder. `cd` "changes directory" into it. Your terminal prompt should now show `first-project` somewhere in it — that's how you know you're inside.

### Step 2 — Start Claude Code in this folder

```
claude
```

That's it. One word, press Enter. Claude Code starts and treats the folder you're in as the project root. Everything Claude reads, writes, or edits in this session lives inside this folder.

### Step 3 — Have your first real conversation

Type this into the Claude Code prompt and press Enter:

```
Hi Claude. I'm doing a course on Claude Code. Can you create a file called hello.txt in this folder, with a one-paragraph message welcoming me to my new freelance career? Make it warm and a little funny.
```

Claude will respond, then propose to create the file. It'll show you exactly what it's about to write. Press Enter (or "y") to approve.

The file is now on your computer. Not in the cloud, not in a chat history — on your actual machine.

To check: open a new terminal tab, type `cat hello.txt` (Mac/WSL) or open the folder in your file manager. The file exists. Claude put it there.

**This is the entire game.** From now on, you're going to be giving Claude tasks like "build me a landing page" or "write a Python script that scrapes this site" — and Claude will create, edit, and run real files. Same mechanic, way bigger ambitions.

### Step 4 — Two UI things to know

**Permission prompts.** Whenever Claude wants to do something potentially impactful (create/edit a file, run a command, fetch a URL), it asks you first. You'll see prompts like:

- "Create file `hello.txt`?" — press Enter to approve.
- "Run command `npm install`?" — press Enter to approve.

There's also a mode that auto-approves stuff so you don't have to keep pressing Enter. We cover that in Lesson 2.5 (Permission Modes). For now, the manual approval is good — it's training you to actually *read* what Claude wants to do before it does it.

**Slash commands.** Anything you type starting with `/` is a command, not a message. The big ones:

- `/help` — shows you all available commands.
- `/exit` — exits Claude Code.
- `/clear` — clears the conversation and starts fresh (more on this in 1.4).
- `/init` — creates a CLAUDE.md file (more on this in 2.4).

Try `/help` now. Skim what's there. Don't memorize — you'll learn them by use.

### Step 5 — Exit cleanly

When you're done playing around:

```
/exit
```

Or `Ctrl+C` twice. That's it.

## The build step

Do exactly what's described above. Create the folder. Run Claude. Ask it to create `hello.txt`. Approve. Confirm the file exists. That's the baseline.

Then, for bonus practice, try this:

```
Now create a second file called myself.md. Inside, write a profile of me based on what you know so far: I'm taking a course to start freelancing on Upwork using Claude. I'm new to AI and coding. Make a few guesses about what I want to learn and what I'm afraid of. Don't be too generic.
```

Read what it writes. Edit the prompt if it misses the mark. **This is your first taste of how Claude treats you like a collaborator, not a search engine.** It's making inferences about you based on context — that's what makes it useful for client work later.

## Common traps

- **"Claude can't see files I created outside this folder."** Correct. By design. The folder is the project root. If you want it to see something else, copy that file into the folder or start Claude from the parent folder next time. Don't fight the boundary — use it.
- **"I approved a command and now something weird is happening."** `Ctrl+C` interrupts whatever Claude is doing. You can always stop it mid-stream. Claude doesn't run away from you.
- **"It's slow."** Sometimes the first response in a session takes 5-10 seconds while Claude loads the project. Subsequent responses are faster. If it's *really* slow every time, your internet might be the bottleneck, not Claude.
- **"I want to be on Mac/Windows but I keep mixing up the terminals."** Pick one terminal app and stick with it. Confusion comes from switching between PowerShell, CMD, and WSL randomly. Pick WSL Ubuntu on Windows; pick the default Terminal on Mac. Stop switching.

## Check yourself

1. How does Claude Code know which folder is "your project"?
2. What's the difference between a slash command and a regular message?
3. What did you ask Claude to create in this lesson, and where did it save it?

## Next lesson

→ Module 1 begins: [1.1 — Mental model: Claude is not Google](01-01-mental-model.md)
