# Digest email template (reference)

The actual rendering lives in `send_digest.py` for HTML control. This file is a written-down version of what the email should communicate, so you can tweak the script intentionally rather than by accident.

## Subject line
`[Scout] YYYY-MM-DD — N top, M total`

## Body shape

1. **Header counts.** "3 ready-to-apply, 2 borderline, 8 skipped."
2. **Top section.** Each top-scoring job gets:
   - Score (e.g., `[68/80]`)
   - Title (link to Upwork)
   - One-line reason
   - Draft proposal in a monospace block, easy to copy
3. **Borderline section.** Just titles + reasons. No drafts (saves token cost).
4. **No "skipped" detail in the email** — it's in `state/digest.json` if you want to audit.

## What NOT to put in the email
- Don't include the full job description. The link goes back to Upwork — read it there.
- Don't include client identifiers beyond what's in the public job post.
- Don't store these emails forever — they accumulate.

## When the digest is empty
If `top` and `borderline` are both empty, the email just says "Nothing today. See logs if curious." This keeps the morning routine consistent.
