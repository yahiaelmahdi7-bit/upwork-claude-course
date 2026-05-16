import { useMemo, useState, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { ScraperWalkthrough } from "../components/ScraperWalkthrough";
import { ChromeExtensionPreview } from "../components/ChromeExtensionPreview";
import { useDocumentHead } from "../hooks/useDocumentHead";

// Inline the README of every example folder. Eager so they're part of the bundle
// (the README text — not the example's binary/source files).
const readmes = import.meta.glob("../../../examples/*/README.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

// Inline the HTML source for syntax highlighting in Source tab
const htmlSources = import.meta.glob("../../../examples/*/index.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

// Import all text files from example folders for Files tab
const allExampleFiles = import.meta.glob(
  [
    "../../../examples/*/*.{html,js,json,py,md,txt}",
    "../../../examples/*/.env.example",
    "../../../examples/*/requirements.txt",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
) as Record<string, string>;

type Tab = "overview" | "demo" | "source" | "files";
type ViewportPreset = "mobile" | "tablet" | "desktop";

const VIEWPORT_WIDTHS: Record<ViewportPreset, number> = {
  mobile: 375,
  tablet: 768,
  desktop: 1280,
};

interface ExampleMeta {
  folder: string;
  title: string;
  icon: string;
  accent: string;
  tagline: string;
  stack: string[];
  files: string[];
  /** Lesson slugs that reference this example. */
  referencedBy: string[];
  /** Approximate time to customize for a new client. */
  customizationTime: string;
  /** Path to the demo HTML in /public (if available). */
  demoPath?: string;
  /** Whether demo is available */
  hasDemo?: boolean;
  /** Type of demo: iframe (default), walkthrough, or chrome-extension */
  demoType?: "iframe" | "walkthrough" | "chrome-extension";
}

const META: Record<string, ExampleMeta> = {
  "landing-page-template": {
    folder: "landing-page-template",
    title: "Landing page template",
    icon: "🌊",
    accent: "#2dd4bf",
    tagline:
      "A single-file landing page with CSS custom properties, fluid type, and a Formspree-ready contact form. Built for a Dubai swim school, but the structure works for any service business.",
    stack: ["HTML", "CSS", "Formspree", "Vercel-ready"],
    files: ["README.md", "index.html"],
    referencedBy: ["04-01-project-landing-page.md"],
    customizationTime: "30-60 min per client",
    demoPath: "/examples/landing-page-template/index.html",
    hasDemo: true,
  },
  "scraper-template": {
    folder: "scraper-template",
    title: "Scraper + daily digest",
    icon: "🕸",
    accent: "#fb923c",
    tagline:
      "Python scrape → dedupe → email digest. The architecture every 'scrape + report' client gig wants. Swap the URL and selectors, the pipeline stays.",
    stack: ["Python 3.11+", "requests", "BeautifulSoup", "SMTP"],
    files: ["README.md", "requirements.txt", "scrape.py"],
    referencedBy: ["04-02-project-scraper-report.md"],
    customizationTime: "30 min per client",
    hasDemo: true,
    demoType: "walkthrough" as const,
  },
  "chrome-extension-starter": {
    folder: "chrome-extension-starter",
    title: "Chrome extension (MV3)",
    icon: "🧩",
    accent: "#c084fc",
    tagline:
      "A minimal, working Manifest V3 Chrome extension — canned-response inserter with popup, options page, and keyboard shortcut. Drop-in pattern for any text-snippet productivity client.",
    stack: ["Manifest V3", "Service Worker", "chrome.storage", "Vanilla JS"],
    files: [
      "README.md",
      "manifest.json",
      "background.js",
      "popup.html",
      "popup.js",
      "options.html",
      "options.js",
      "icons/",
    ],
    referencedBy: ["04-04-project-chrome-extension.md"],
    customizationTime: "1-3 hours per client",
    hasDemo: true,
    demoType: "chrome-extension" as const,
  },
  "csv-cleaner": {
    folder: "csv-cleaner",
    title: "CSV cleaner",
    icon: "🧹",
    accent: "#16a34a",
    tagline:
      "Paste a CSV, pick the cleaning rules, download the result. Trim whitespace, normalize emails, strip phone numbers, dedupe by column. The 'clean my customer list' Upwork gig in one file.",
    stack: ["HTML", "Vanilla JS", "Browser only", "No backend"],
    files: ["README.md", "index.html"],
    referencedBy: [],
    customizationTime: "20-40 min per client",
    demoPath: "/examples/csv-cleaner/index.html",
    hasDemo: true,
  },
  "invoice-generator": {
    folder: "invoice-generator",
    title: "Invoice generator",
    icon: "🧾",
    accent: "#0f766e",
    tagline:
      "Form on the left, live invoice preview on the right. Print to 'Save as PDF' — no server, no PDF library. Customize for any small business in 30–60 minutes.",
    stack: ["HTML", "Vanilla JS", "Print CSS", "Intl.NumberFormat"],
    files: ["README.md", "index.html"],
    referencedBy: [],
    customizationTime: "30-60 min per client",
    demoPath: "/examples/invoice-generator/index.html",
    hasDemo: true,
  },
  "pricing-calculator": {
    folder: "pricing-calculator",
    title: "Pricing calculator",
    icon: "💸",
    accent: "#ea580c",
    tagline:
      "Embeddable plan + seats + add-ons widget. Live total, annual-vs-monthly toggle. Drop into any SaaS landing page — just edit the PLANS and ADDONS arrays at the top.",
    stack: ["HTML", "Vanilla JS", "Embeddable", "Data-driven"],
    files: ["README.md", "index.html"],
    referencedBy: [],
    customizationTime: "30-60 min per client",
    demoPath: "/examples/pricing-calculator/index.html",
    hasDemo: true,
  },
};

interface ExampleFile {
  name: string;
  content: string;
}

interface ParsedExample {
  meta: ExampleMeta;
  readme: string;
  htmlSource?: string;
  files: ExampleFile[];
}

function loadExamples(): ParsedExample[] {
  const byFolder: Record<string, string> = {};
  for (const [path, raw] of Object.entries(readmes)) {
    const m = path.match(/examples\/([^/]+)\//);
    if (m) byFolder[m[1]] = raw;
  }

  const htmlByFolder: Record<string, string> = {};
  for (const [path, raw] of Object.entries(htmlSources)) {
    const m = path.match(/examples\/([^/]+)\//);
    if (m) htmlByFolder[m[1]] = raw;
  }

  const filesByFolder: Record<string, ExampleFile[]> = {};
  for (const [path, raw] of Object.entries(allExampleFiles)) {
    const m = path.match(/examples\/([^/]+)\/(.+)$/);
    if (m) {
      const folder = m[1];
      const name = m[2];
      if (!filesByFolder[folder]) filesByFolder[folder] = [];
      filesByFolder[folder].push({ name, content: raw });
    }
  }
  for (const folder of Object.keys(filesByFolder)) {
    filesByFolder[folder].sort((a, b) => a.name.localeCompare(b.name));
  }

  return Object.values(META)
    .filter((meta) => byFolder[meta.folder])
    .map((meta) => ({
      meta,
      readme: byFolder[meta.folder],
      htmlSource: htmlByFolder[meta.folder],
      files: filesByFolder[meta.folder] || [],
    }));
}

function DeviceFrame({
  demoPath,
  viewport,
  setViewport,
}: {
  demoPath: string;
  viewport: ViewportPreset;
  setViewport: (v: ViewportPreset) => void;
}) {
  const width = VIEWPORT_WIDTHS[viewport];

  return (
    <div className="flex flex-col items-center gap-4 py-4">
      {/* Viewport presets */}
      <div
        className="inline-flex rounded-lg p-1"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        role="tablist"
        aria-label="Viewport presets"
      >
        {(["mobile", "tablet", "desktop"] as ViewportPreset[]).map((preset) => (
          <button
            key={preset}
            onClick={() => setViewport(preset)}
            role="tab"
            aria-selected={viewport === preset}
            className="px-3 py-1.5 text-sm rounded-md transition-colors"
            style={{
              background: viewport === preset ? "var(--card)" : "transparent",
              color: viewport === preset ? "var(--foreground)" : "var(--muted-foreground)",
              boxShadow: viewport === preset ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            {preset.charAt(0).toUpperCase() + preset.slice(1)}{" "}
            <span className="tabular-nums opacity-60">{VIEWPORT_WIDTHS[preset]}</span>
          </button>
        ))}
      </div>

      {/* Device frame */}
      <div
        className="relative rounded-xl overflow-hidden transition-all duration-300"
        style={{
          width: `min(${width}px, 100%)`,
          maxWidth: "100%",
          background: "var(--card)",
          border: "1px solid var(--border)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        }}
      >
        {/* Browser chrome */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
        >
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400 opacity-80" />
            <span className="w-3 h-3 rounded-full bg-yellow-400 opacity-80" />
            <span className="w-3 h-3 rounded-full bg-green-400 opacity-80" />
          </div>
          <div
            className="flex-1 text-xs font-mono px-3 py-1 rounded-md truncate"
            style={{ background: "var(--card)", color: "var(--muted-foreground)" }}
          >
            {demoPath}
          </div>
        </div>

        {/* Iframe */}
        <iframe
          src={demoPath}
          title="Live demo"
          className="w-full border-0"
          style={{ height: "600px", background: "white" }}
          sandbox="allow-forms allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
}

function SourceView({ htmlSource, accent }: { htmlSource: string; accent: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(htmlSource);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [htmlSource]);

  return (
    <div className="relative">
      <button
        onClick={handleCopy}
        className="absolute top-4 right-4 z-10 px-3 py-1.5 text-sm rounded-lg transition-colors"
        style={{
          background: copied ? accent : "var(--surface)",
          color: copied ? "white" : "var(--foreground)",
          border: "1px solid var(--border)",
        }}
      >
        {copied ? "Copied!" : "Copy HTML"}
      </button>
      <div className="p-5 overflow-x-auto prose-lesson">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {"```html\n" + htmlSource + "\n```"}
        </ReactMarkdown>
      </div>
    </div>
  );
}

function getFileLanguage(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() || "";
  const map: Record<string, string> = {
    html: "html",
    js: "javascript",
    json: "json",
    py: "python",
    md: "markdown",
    txt: "text",
    example: "text",
  };
  return map[ext] || "text";
}

function FilesView({ files, accent }: { files: ExampleFile[]; accent: string }) {
  const [expandedFile, setExpandedFile] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = useCallback((filename: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(filename);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  return (
    <div className="p-5">
      <div className="space-y-2">
        {files.map((file) => {
          const isExpanded = expandedFile === file.name;
          const lang = getFileLanguage(file.name);
          return (
            <div
              key={file.name}
              className="rounded-lg overflow-hidden"
              style={{ border: "1px solid var(--border)" }}
            >
              <button
                onClick={() => setExpandedFile(isExpanded ? null : file.name)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--surface)]"
                style={{ background: isExpanded ? "var(--surface)" : "transparent" }}
                aria-expanded={isExpanded}
              >
                <span
                  className="w-5 h-5 flex items-center justify-center text-xs transition-transform"
                  style={{
                    color: accent,
                    transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
                  }}
                >
                  ▶
                </span>
                <span className="font-mono text-sm" style={{ color: "var(--foreground)" }}>
                  {file.name}
                </span>
                <span
                  className="ml-auto label-mono"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {file.content.split("\n").length} lines
                </span>
              </button>
              {isExpanded && (
                <div className="relative" style={{ borderTop: "1px solid var(--border)" }}>
                  <button
                    onClick={() => handleCopy(file.name, file.content)}
                    className="absolute top-2 right-2 z-10 px-2 py-1 text-xs rounded transition-colors"
                    style={{
                      background: copied === file.name ? accent : "var(--surface)",
                      color: copied === file.name ? "white" : "var(--muted-foreground)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {copied === file.name ? "Copied!" : "Copy"}
                  </button>
                  <div className="p-4 overflow-x-auto prose-lesson text-sm">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeHighlight]}
                    >
                      {"```" + lang + "\n" + file.content + "\n```"}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Examples() {
  const examples = useMemo(loadExamples, []);
  const [searchParams, setSearchParams] = useSearchParams();

  useDocumentHead({
    title: "Example code & live demos",
    description: "Live, interactive demos of the templates referenced in the course — landing page, scraper, and Chrome extension starters.",
  });

  const openFolder = searchParams.get("ex");
  const activeTab = (searchParams.get("tab") as Tab) || "overview";
  const [viewport, setViewport] = useState<ViewportPreset>("desktop");

  const setOpen = useCallback(
    (folder: string | null, tab: Tab = "overview") => {
      if (folder) {
        setSearchParams({ ex: folder, tab });
      } else {
        setSearchParams({});
      }
    },
    [setSearchParams]
  );

  const setTab = useCallback(
    (tab: Tab) => {
      if (openFolder) {
        setSearchParams({ ex: openFolder, tab });
      }
    },
    [openFolder, setSearchParams]
  );

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:py-16">
      <header className="mb-10">
        <div className="label-mono mb-2">Working code</div>
        <h1
          className="font-serif text-5xl tracking-tight text-balance mb-3"
          style={{ fontWeight: 500 }}
        >
          Examples you can ship.
        </h1>
        <p
          className="max-w-2xl text-lg leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          Three reference projects from Module 4. Each is a real, working starter — not a snippet.
          Read the README, load it locally, customize for a client, ship the same week.
        </p>
      </header>

      <div className="space-y-5">
        {examples.map((e) => {
          const isOpen = openFolder === e.meta.folder;
          const hasDemoTab = e.meta.hasDemo && (e.meta.demoPath || e.meta.demoType === "walkthrough" || e.meta.demoType === "chrome-extension");
          const hasSourceTab = Boolean(e.htmlSource);

          return (
            <article
              key={e.meta.folder}
              className="relative overflow-hidden rounded-2xl"
              style={{ border: "1px solid var(--border)", background: "var(--card)" }}
            >
              <header className="p-6 md:p-7 flex items-start gap-5">
                <div
                  className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-2xl font-serif"
                  style={{
                    background: `color-mix(in oklab, ${e.meta.accent} 18%, transparent)`,
                    color: e.meta.accent,
                    fontWeight: 500,
                  }}
                >
                  {e.meta.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-serif text-2xl leading-tight" style={{ fontWeight: 500 }}>
                    {e.meta.title}
                  </h2>
                  <p
                    className="mt-2 leading-relaxed text-pretty"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {e.meta.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.meta.stack.map((s) => (
                      <span
                        key={s}
                        className="label-mono px-2 py-1 rounded-full"
                        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 label-mono">
                    <span>
                      Files:{" "}
                      <span className="tabular-nums" style={{ color: "var(--foreground)" }}>
                        {e.meta.files.length}
                      </span>
                    </span>
                    <span>
                      Customize:{" "}
                      <span style={{ color: "var(--foreground)" }}>{e.meta.customizationTime}</span>
                    </span>
                    {e.meta.referencedBy.map((slug) => {
                      const display = slug.replace(/\.md$/, "");
                      return (
                        <Link
                          key={slug}
                          to={`/lesson/${display}`}
                          className="inline-flex items-center gap-1 underline underline-offset-4"
                          style={{ color: e.meta.accent }}
                        >
                          → Lesson
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={() => setOpen(isOpen ? null : e.meta.folder)}
                  className="hidden md:inline-flex shrink-0 rounded-lg px-3 py-2 text-sm hover:bg-[var(--secondary)] transition-colors"
                  style={{ border: "1px solid var(--border)" }}
                  aria-expanded={isOpen}
                >
                  {isOpen ? "Collapse" : "Expand"}
                </button>
              </header>

              <div className="px-6 md:px-7 pb-5 md:hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : e.meta.folder)}
                  className="w-full rounded-lg px-3 py-2 text-sm hover:bg-[var(--secondary)] transition-colors"
                  style={{ border: "1px solid var(--border)" }}
                  aria-expanded={isOpen}
                >
                  {isOpen ? "Collapse" : "Expand"}
                </button>
              </div>

              {isOpen && (
                <div style={{ borderTop: "1px solid var(--border)" }}>
                  {/* Tab strip */}
                  {(() => {
                    const tabs: { id: Tab; label: string; available: boolean }[] = [
                      { id: "overview", label: "Overview", available: true },
                      { id: "demo", label: "Live demo", available: Boolean(hasDemoTab) },
                      { id: "source", label: "Source", available: Boolean(hasSourceTab) },
                      { id: "files", label: "Files", available: e.files.length > 0 },
                    ];
                    const availableTabs = tabs.filter((t) => t.available);
                    const currentIndex = availableTabs.findIndex((t) => t.id === activeTab);

                    const handleKeyDown = (event: React.KeyboardEvent) => {
                      let newIndex = currentIndex;
                      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                        event.preventDefault();
                        newIndex = (currentIndex + 1) % availableTabs.length;
                      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                        event.preventDefault();
                        newIndex = (currentIndex - 1 + availableTabs.length) % availableTabs.length;
                      } else if (event.key === "Home") {
                        event.preventDefault();
                        newIndex = 0;
                      } else if (event.key === "End") {
                        event.preventDefault();
                        newIndex = availableTabs.length - 1;
                      }
                      if (newIndex !== currentIndex) {
                        setTab(availableTabs[newIndex].id);
                      }
                    };

                    return (
                      <div
                        className="flex gap-1 p-2"
                        style={{ background: "var(--surface)" }}
                        role="tablist"
                        aria-label="Example content tabs"
                        onKeyDown={handleKeyDown}
                      >
                        {availableTabs.map((tab) => (
                          <button
                            key={tab.id}
                            role="tab"
                            aria-selected={activeTab === tab.id}
                            tabIndex={activeTab === tab.id ? 0 : -1}
                            onClick={() => setTab(tab.id)}
                            className="px-4 py-2 text-sm rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1"
                            style={{
                              background: activeTab === tab.id ? "var(--card)" : "transparent",
                              color:
                                activeTab === tab.id
                                  ? tab.id === "demo"
                                    ? e.meta.accent
                                    : "var(--foreground)"
                                  : "var(--muted-foreground)",
                              fontWeight: activeTab === tab.id ? 500 : 400,
                              // @ts-expect-error CSS variable
                              "--tw-ring-color": e.meta.accent,
                            }}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    );
                  })()}

                  {/* Tab content */}
                  {activeTab === "overview" && (
                    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr]">
                      <aside
                        className="p-4 md:p-5 text-sm"
                        style={{
                          background: "var(--surface)",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        <div className="label-mono mb-2">Files</div>
                        <ul
                          className="space-y-1 font-mono leading-relaxed max-h-72 md:max-h-none overflow-y-auto"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {e.meta.files.map((f) => (
                            <li key={f} className="truncate" title={f}>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </aside>
                      <div className="p-5 md:p-7 prose-lesson">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          rehypePlugins={[rehypeHighlight]}
                        >
                          {e.readme}
                        </ReactMarkdown>
                      </div>
                    </div>
                  )}

                  {activeTab === "demo" && hasDemoTab && (
                    e.meta.demoType === "walkthrough" ? (
                      <ScraperWalkthrough accent={e.meta.accent} />
                    ) : e.meta.demoType === "chrome-extension" ? (
                      <ChromeExtensionPreview accent={e.meta.accent} />
                    ) : e.meta.demoPath ? (
                      <DeviceFrame
                        demoPath={e.meta.demoPath}
                        viewport={viewport}
                        setViewport={setViewport}
                      />
                    ) : null
                  )}

                  {activeTab === "source" && e.htmlSource && (
                    <SourceView htmlSource={e.htmlSource} accent={e.meta.accent} />
                  )}

                  {activeTab === "files" && e.files.length > 0 && (
                    <FilesView files={e.files} accent={e.meta.accent} />
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <section
        className="mt-12 rounded-2xl p-6"
        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
      >
        <h2 className="font-serif text-2xl mb-3" style={{ fontWeight: 500 }}>
          How to use these examples
        </h2>
        <ol
          className="text-sm leading-relaxed space-y-2 list-decimal pl-5"
          style={{ color: "var(--muted-foreground)" }}
        >
          <li>
            Open the linked lesson first — that&apos;s where the architectural choices are explained.
          </li>
          <li>
            Clone the course repo locally, then{" "}
            <code
              className="rounded px-1.5 py-0.5"
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                fontFamily: "var(--font-mono, monospace)",
              }}
            >
              cd examples/&lt;folder&gt;
            </code>{" "}
            and follow that folder&apos;s README to run it.
          </li>
          <li>
            For a real client, copy the folder out, gut the dummy content, swap in the client&apos;s
            domain/data, and ship. The architecture is the part you&apos;re reusing.
          </li>
          <li>
            All three projects are deliberate — Module 4 explains why each one converts on Upwork.
          </li>
        </ol>
      </section>
    </div>
  );
}
