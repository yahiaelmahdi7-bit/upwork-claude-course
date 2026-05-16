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
