# Zero to Upwork Income — Claude Edition

A free, no-signup, interactive course on using Claude to earn freelance income
on Upwork. 10 modules, 61 lessons, working code examples you can ship the
same week.

**Read it online:** _populated by GitHub Pages once the first deploy lands._

## What's in here

- **`lessons/`** — the 61 lesson markdown files. The source of truth.
- **`app/`** — a Vite + React + Tailwind reader that renders the lessons,
  with progress tracking, flashcards, search, and a print-friendly layout.
- **`examples/`** — six working starter projects referenced from the course:
  landing page template, web scraper + email digest, Chrome extension (MV3),
  CSV cleaner, invoice generator, and pricing-calculator widget. Each one is
  the architecture you reuse for a real client deliverable.
- **`scout-agent/`** — a Python script that pulls Upwork RSS feeds, scores
  jobs against a personal rubric, and emails you a daily digest. Module 6.2
  walks through it.
- **`research/`** — background notes that fed the course.

## Run locally

    cd app
    npm install
    npm run dev

App boots at `http://localhost:5173/`.

## Deploy

The included GitHub Actions workflow at `.github/workflows/deploy.yml`
builds `app/` and publishes to GitHub Pages on every push to `main`.

For other hosts (Cloudflare Pages, Netlify, Surge, etc.):

    cd app
    npm run build
    # static output lands in app/dist/

Then point your host at `app/dist/` and set up a SPA fallback to
`index.html` for unknown paths (the included `404.html` already covers
GitHub Pages).

## License

Course content (`lessons/`, `examples/`, `research/`) is offered as-is for
personal learning use. The web app code in `app/` is MIT-licensed unless
otherwise noted.
