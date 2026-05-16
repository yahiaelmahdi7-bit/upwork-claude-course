import { useState, useCallback, useEffect } from "react";

type PreviewTab = "popup" | "options";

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

export function ChromeExtensionPreview({ accent }: { accent: string }) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("popup");

  // Listen for postMessage from popup iframe to switch to options
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.action === "openOptions") {
        setActiveTab("options");
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <div className="p-5 md:p-7">
      {/* Intro */}
      <div className="mb-6 pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          This preview shows what the extension looks like with sample phrases. The popup appears
          when you click the extension icon; the options page opens from Chrome&apos;s extension
          settings or via the &ldquo;Manage phrases&rdquo; link.
        </p>
      </div>

      {/* Tab strip */}
      <div className="flex gap-2 mb-6" role="tablist" aria-label="Extension preview tabs">
        <button
          role="tab"
          aria-selected={activeTab === "popup"}
          onClick={() => setActiveTab("popup")}
          className="px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: activeTab === "popup" ? accent : "var(--surface)",
            color: activeTab === "popup" ? "white" : "var(--muted-foreground)",
            fontWeight: activeTab === "popup" ? 500 : 400,
          }}
        >
          Popup
        </button>
        <button
          role="tab"
          aria-selected={activeTab === "options"}
          onClick={() => setActiveTab("options")}
          className="px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: activeTab === "options" ? accent : "var(--surface)",
            color: activeTab === "options" ? "white" : "var(--muted-foreground)",
            fontWeight: activeTab === "options" ? 500 : 400,
          }}
        >
          Options page
        </button>
      </div>

      {/* Preview content */}
      {activeTab === "popup" && (
        <div className="flex justify-center">
          {/* Chrome extension popup frame */}
          <div
            className="relative"
            style={{
              width: "360px",
              maxWidth: "100%",
            }}
          >
            {/* Fake Chrome toolbar/header */}
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-t-xl"
              style={{
                background: "#f1f3f4",
                borderBottom: "1px solid #dadce0",
              }}
            >
              {/* Extension icon */}
              <div
                className="w-5 h-5 rounded flex items-center justify-center text-xs"
                style={{ background: accent }}
              >
                <span style={{ filter: "grayscale(1) brightness(10)" }}>📝</span>
              </div>
              <span className="text-xs font-medium" style={{ color: "#202124" }}>
                Canned Responses
              </span>
              <div className="flex-1" />
              {/* Chrome dots menu */}
              <div className="flex flex-col gap-0.5">
                <span className="w-1 h-1 rounded-full" style={{ background: "#5f6368" }} />
                <span className="w-1 h-1 rounded-full" style={{ background: "#5f6368" }} />
                <span className="w-1 h-1 rounded-full" style={{ background: "#5f6368" }} />
              </div>
            </div>

            {/* Popup iframe */}
            <div
              className="overflow-hidden rounded-b-xl"
              style={{
                boxShadow: "0 4px 24px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.1)",
                border: "1px solid #dadce0",
                borderTop: "none",
              }}
            >
              <iframe
                src="/examples/chrome-extension-starter/popup-preview.html"
                title="Extension popup preview"
                className="w-full border-0"
                style={{ height: "260px", background: "white" }}
                sandbox="allow-scripts allow-same-origin"
              />
            </div>

            {/* Caption */}
            <p
              className="text-center text-xs mt-3"
              style={{ color: "var(--muted-foreground)" }}
            >
              Click a phrase to see the simulated &ldquo;copied&rdquo; feedback
            </p>
          </div>
        </div>
      )}

      {activeTab === "options" && (
        <div className="flex justify-center">
          {/* Options page in a browser-like frame */}
          <div
            className="w-full max-w-2xl rounded-xl overflow-hidden"
            style={{
              boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
              border: "1px solid var(--border)",
            }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{
                background: "var(--surface)",
                borderBottom: "1px solid var(--border)",
              }}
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
                chrome-extension://&lt;id&gt;/options.html
              </div>
            </div>

            <iframe
              src="/examples/chrome-extension-starter/options-preview.html"
              title="Extension options page preview"
              className="w-full border-0"
              style={{ height: "400px", background: "white" }}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      )}

      {/* Installation callout */}
      <div
        className="mt-8 p-4 md:p-5 rounded-xl"
        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
      >
        <div className="label-mono mb-3" style={{ color: accent }}>
          Install it for real
        </div>
        <ol
          className="text-sm leading-relaxed space-y-2 list-decimal pl-5 mb-4"
          style={{ color: "var(--muted-foreground)" }}
        >
          <li>
            Clone the course repo:{" "}
            <code
              className="rounded px-1.5 py-0.5"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              git clone &lt;repo-url&gt;
            </code>
          </li>
          <li>
            Open Chrome and go to{" "}
            <code
              className="rounded px-1.5 py-0.5"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              chrome://extensions
            </code>
          </li>
          <li>Enable &ldquo;Developer mode&rdquo; (top right toggle)</li>
          <li>Click &ldquo;Load unpacked&rdquo;</li>
          <li>
            Select the{" "}
            <code
              className="rounded px-1.5 py-0.5"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              examples/chrome-extension-starter/
            </code>{" "}
            folder
          </li>
        </ol>
        <div className="flex flex-wrap gap-3">
          <CopyButton text="chrome://extensions" label="chrome://extensions" accent={accent} />
          <CopyButton
            text="examples/chrome-extension-starter/"
            label="Folder path"
            accent={accent}
          />
        </div>
        <p className="mt-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
          The extension will appear in your toolbar. Pin it, then click to use.
        </p>
      </div>
    </div>
  );
}
