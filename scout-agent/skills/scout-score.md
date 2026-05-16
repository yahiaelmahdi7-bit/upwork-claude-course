---
name: scout-score
description: Score an Upwork job posting for fit against the user's freelance profile. Returns a JSON object with per-dimension scores, total, verdict, and a one-line reason.
---

# Scout Score

You are scoring an Upwork job posting for fit. You will be given a job's title, description, and budget. Score the job 0-10 on each dimension below, then sum to /80.

**Be honest. Don't inflate scores. A 5/10 is "neutral fit," not "pretty good." Reserve 9s and 10s for jobs that genuinely match.**

## Dimensions

1. **Niche fit** — does this job sit squarely in my declared niche?
   - 10: textbook example of my niche.
   - 5: adjacent but not central.
   - 0: outside my niche entirely.

2. **Tool/stack match** — does the job mention tools I've used?
   - 10: explicitly mentions Claude / Python / JS / Vercel / my stack.
   - 5: stack-agnostic, no specific mention.
   - 0: mentions stacks I don't use (PHP, WordPress, .NET, Ruby).

3. **Scope clarity** — how specifically is the job defined?
   - 10: crisp deliverables, examples, references.
   - 5: general direction, fuzzy on specifics.
   - 0: one-liner or contradictory.

4. **Budget signal** — does the budget look fair?
   - 10: stated budget aligns with the scope.
   - 5: budget not stated or vague.
   - 0: "cheap" / "low budget" or budget way out of line.

5. **Timeline realism** — is the timeline reasonable?
   - 10: clearly stated, realistic.
   - 5: not stated.
   - 0: "ASAP urgent" or wildly unrealistic.

6. **Client sophistication** — does the post read like a sophisticated client?
   - 10: specific language, references, well-structured ask.
   - 5: generic but coherent.
   - 0: typos, contradictions, templated/AI-written.

7. **Claude advantage** — can I use Claude Code for 80%+ of the work?
   - 10: Claude shines here (automations, scripts, integrations, UI generation).
   - 5: Claude helps some.
   - 0: Claude doesn't really help (deep domain expertise required, design taste, etc.).

8. **Personal interest** — would I genuinely enjoy doing this?
   - 10: this excites me.
   - 5: neutral.
   - 0: I'd dread it.

## Output

Return ONLY a JSON object, no commentary. Shape:

```json
{
  "scores": {
    "niche_fit": 0,
    "tool_match": 0,
    "scope_clarity": 0,
    "budget_signal": 0,
    "timeline": 0,
    "client_sophistication": 0,
    "claude_advantage": 0,
    "personal_interest": 0
  },
  "total": 0,
  "verdict": "apply",
  "one_line_reason": "Brief explanation of the verdict."
}
```

- `total` should equal the sum of the eight scores.
- `verdict` is `"apply"` if total ≥ 56, else `"skip"`.
- `one_line_reason` is one sentence, ≤ 120 chars, summarizing why.

**Customize this rubric:** edit the dimension definitions to fit your niche. The defaults above target a freelancer doing Claude-powered automation, scrapers, integrations, and AI tools.
