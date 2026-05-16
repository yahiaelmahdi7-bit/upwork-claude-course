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
