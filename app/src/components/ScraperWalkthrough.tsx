import { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

// Import the actual scrape.py source
const scrapePySource = import.meta.glob("../../../examples/scraper-template/scrape.py", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const SCRAPE_PY = Object.values(scrapePySource)[0] || "";

interface Stage {
  id: string;
  title: string;
  description: string;
  codeRange: [number, number]; // line numbers (1-indexed) to extract
  mockInput: { label: string; content: string };
  mockOutput: { label: string; content: string };
}

const STAGES: Stage[] = [
  {
    id: "fetch",
    title: "1. Fetch HTML",
    description:
      "Hit the source URL with retries and a polite User-Agent. If it fails, back off and retry up to 3 times.",
    codeRange: [50, 67],
    mockInput: {
      label: "Input: URL",
      content: "https://news.ycombinator.com",
    },
    mockOutput: {
      label: "Output: Raw HTML",
      content: `<html>
  <head><title>Hacker News</title></head>
  <body>
    <tr class="athing" id="42847291">
      <td class="titleline">
        <a href="https://example.com/article">
          Claude Code hits 1M users
        </a>
      </td>
    </tr>
    <!-- ... 29 more rows ... -->
  </body>
</html>`,
    },
  },
  {
    id: "parse",
    title: "2. Parse Items",
    description:
      "BeautifulSoup extracts the data you care about. Edit parse_items() for each site — this is the only function you customize per client.",
    codeRange: [71, 89],
    mockInput: {
      label: "Input: HTML document",
      content: `soup = BeautifulSoup(html, "html.parser")
# Select rows matching tr.athing`,
    },
    mockOutput: {
      label: "Output: List of items",
      content: `[
  {"id": "42847291", "title": "Claude Code hits 1M users", "url": "https://..."},
  {"id": "42847112", "title": "Show HN: Open-source scraper template", "url": "https://..."},
  {"id": "42846998", "title": "Upwork reveals top freelancer categories", "url": "https://..."},
  // ... 27 more items
]`,
    },
  },
  {
    id: "dedupe",
    title: "3. De-duplicate",
    description:
      "Compare against seen.json to find truly new items. Each item's 'id' field is the stable key — items already in seen.json are filtered out.",
    codeRange: [93, 100],
    mockInput: {
      label: "Input: 30 items + seen.json",
      content: `items = [...] # 30 items from parse
seen.json = ["42847112", "42846998", "42845001", ...]
# 28 of these IDs are already in seen.json`,
    },
    mockOutput: {
      label: "Output: 2 new items",
      content: `new_items = [
  {"id": "42847291", "title": "Claude Code hits 1M users", ...},
  {"id": "42847288", "title": "Remote work statistics 2026", ...}
]
# Only items whose id is NOT in seen.json`,
    },
  },
  {
    id: "email",
    title: "4. Send Digest",
    description:
      "Format the new items as a text + HTML email and send via SMTP. Even 0 new items sends an email — tells the client the scraper ran.",
    codeRange: [104, 143],
    mockInput: {
      label: "Input: New items",
      content: `new_items = [
  {"id": "42847291", "title": "Claude Code hits 1M users", "url": "https://..."},
  {"id": "42847288", "title": "Remote work statistics 2026", "url": "https://..."}
]`,
    },
    mockOutput: {
      label: "Output: Email sent",
      content: `Subject: [Daily Scraper] 2026-05-16 — 2 new

New items found today (2026-05-16):

- Claude Code hits 1M users
  https://example.com/article
- Remote work statistics 2026
  https://example.com/remote-work

✓ Sent to client@example.com`,
    },
  },
];

function extractCodeLines(source: string, start: number, end: number): string {
  const lines = source.split("\n");
  return lines.slice(start - 1, end).join("\n");
}

interface CopyButtonProps {
  text: string;
  label: string;
  accent: string;
}

function CopyButton({ text, label, accent }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors"
      style={{
        background: copied ? accent : "var(--surface)",
        color: copied ? "white" : "var(--foreground)",
        border: "1px solid var(--border)",
      }}
    >
      <span className="font-mono text-xs">{label}</span>
      <span>{copied ? "Copied!" : "Copy"}</span>
    </button>
  );
}

export function ScraperWalkthrough({ accent }: { accent: string }) {
  const [activeStage, setActiveStage] = useState(0);
  const stage = STAGES[activeStage];

  const codeExcerpt = extractCodeLines(SCRAPE_PY, stage.codeRange[0], stage.codeRange[1]);

  return (
    <div className="p-5 md:p-7">
      {/* Intro */}
      <div className="mb-6 pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          This walkthrough shows the scraper pipeline step-by-step using real code from{" "}
          <code
            className="rounded px-1.5 py-0.5"
            style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
          >
            scrape.py
          </code>
          . Python doesn't run in the browser — the input/output panels show what each stage
          produces when you run it locally.
        </p>
      </div>

      {/* Stepper nav */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Pipeline stages">
        {STAGES.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={activeStage === i}
            onClick={() => setActiveStage(i)}
            className="px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: activeStage === i ? accent : "var(--surface)",
              color: activeStage === i ? "white" : "var(--muted-foreground)",
              fontWeight: activeStage === i ? 500 : 400,
              transform: activeStage === i ? "scale(1.02)" : "scale(1)",
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Stage content */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
      >
        {/* Description */}
        <div className="p-4 md:p-5" style={{ borderBottom: "1px solid var(--border)" }}>
          <p className="leading-relaxed" style={{ color: "var(--foreground)" }}>
            {stage.description}
          </p>
        </div>

        {/* Code + I/O grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Code panel */}
          <div
            className="p-4 md:p-5"
            style={{ borderBottom: "1px solid var(--border)", borderRight: "1px solid var(--border)" }}
          >
            <div className="label-mono mb-3" style={{ color: accent }}>
              scrape.py (lines {stage.codeRange[0]}–{stage.codeRange[1]})
            </div>
            <div className="overflow-x-auto prose-lesson text-sm">
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                {"```python\n" + codeExcerpt + "\n```"}
              </ReactMarkdown>
            </div>
          </div>

          {/* I/O panel */}
          <div className="p-4 md:p-5" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="space-y-4">
              {/* Input */}
              <div>
                <div className="label-mono mb-2" style={{ color: "var(--muted-foreground)" }}>
                  {stage.mockInput.label}
                </div>
                <pre
                  className="text-xs font-mono p-3 rounded-lg overflow-x-auto whitespace-pre-wrap"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  {stage.mockInput.content}
                </pre>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <span className="text-2xl" style={{ color: accent }}>
                  ↓
                </span>
              </div>

              {/* Output */}
              <div>
                <div className="label-mono mb-2" style={{ color: accent }}>
                  {stage.mockOutput.label}
                </div>
                <pre
                  className="text-xs font-mono p-3 rounded-lg overflow-x-auto whitespace-pre-wrap"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  {stage.mockOutput.content}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4 md:p-5 flex items-center justify-between">
          <button
            onClick={() => setActiveStage((prev) => Math.max(0, prev - 1))}
            disabled={activeStage === 0}
            className="px-4 py-2 text-sm rounded-lg transition-colors disabled:opacity-40"
            style={{ border: "1px solid var(--border)" }}
          >
            ← Previous
          </button>
          <span className="text-sm tabular-nums" style={{ color: "var(--muted-foreground)" }}>
            {activeStage + 1} / {STAGES.length}
          </span>
          <button
            onClick={() => setActiveStage((prev) => Math.min(STAGES.length - 1, prev + 1))}
            disabled={activeStage === STAGES.length - 1}
            className="px-4 py-2 text-sm rounded-lg transition-colors disabled:opacity-40"
            style={{ border: "1px solid var(--border)" }}
          >
            Next →
          </button>
        </div>
      </div>

      {/* Copy commands section */}
      <div
        className="mt-6 p-4 md:p-5 rounded-xl"
        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
      >
        <div className="label-mono mb-3">Run it yourself</div>
        <div className="flex flex-wrap gap-3">
          <CopyButton text="python scrape.py" label="python scrape.py" accent={accent} />
          <CopyButton
            text='0 7 * * * cd /path/to/scraper-template && /path/to/.venv/bin/python scrape.py >> scrape.log 2>&1'
            label="Cron (daily 7am)"
            accent={accent}
          />
        </div>
        <p className="mt-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
          Copy the command or cron line. See the README for full setup instructions.
        </p>
      </div>
    </div>
  );
}
