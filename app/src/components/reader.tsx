/**
 * Reader-specific renderers and helpers used by LessonView.
 *
 * Pulled out so LessonView itself stays focused on layout and so the markdown
 * renderers can be composed cleanly. Everything here is presentation-only —
 * no progress state, no router.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Components, ExtraProps } from "react-markdown";

/* ─────────────────────── code blocks with copy button ─────────────────────── */

/**
 * Pull text content out of a react-markdown children tree.
 *
 * react-markdown sometimes hands us a single string, sometimes a nested
 * <code> element. We just want the raw text so we can copy it to the clipboard.
 */
function extractText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return extractText(props?.children);
  }
  return "";
}

export function CodePre({
  children,
  ...rest
}: React.HTMLAttributes<HTMLPreElement> & ExtraProps) {
  const ref = useRef<HTMLPreElement>(null);
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function onCopy() {
    const text = ref.current?.innerText ?? extractText(children);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setState("copied");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 1600);
  }

  return (
    <div className="not-prose relative group/code my-5">
      <pre ref={ref} {...rest}>
        {children}
      </pre>
      <button
        type="button"
        onClick={onCopy}
        aria-label={state === "copied" ? "Copied" : "Copy code"}
        className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[0.7rem] font-medium tabular-nums transition-all opacity-0 group-hover/code:opacity-100 focus-visible:opacity-100"
        style={{
          borderColor: "var(--border)",
          background: state === "copied" ? "color-mix(in oklab, var(--success) 12%, var(--card))"
                     : state === "error" ? "color-mix(in oklab, var(--destructive) 12%, var(--card))"
                     : "var(--card)",
          color: state === "copied" ? "var(--success)"
                : state === "error" ? "var(--destructive)"
                : "var(--foreground)",
        }}
      >
        {state === "copied" ? "✓ Copied" : state === "error" ? "✗ Failed" : "Copy"}
      </button>
    </div>
  );
}

/* ─────────────────────── auto-callouts ─────────────────────── */

/**
 * Map a `**Label:**` prefix to a callout kind. Returns null if the paragraph
 * isn't a callout.
 */
function detectCalloutKind(text: string): CalloutKind | null {
  const m = text.match(/^\s*(Note|Tip|Pro tip|Heads up|Warning|Caution|Important)\s*:\s*/i);
  if (!m) return null;
  const tag = m[1].toLowerCase();
  if (tag === "warning" || tag === "caution") return "warning";
  if (tag === "tip" || tag === "pro tip") return "tip";
  if (tag === "important" || tag === "heads up") return "important";
  return "note";
}

type CalloutKind = "note" | "tip" | "warning" | "important";

const CALLOUT_UI: Record<CalloutKind, { icon: string; label: string; color: string }> = {
  note:      { icon: "ℹ",  label: "Note",      color: "var(--primary)" },
  tip:       { icon: "✓",  label: "Tip",       color: "var(--success)" },
  warning:   { icon: "!",  label: "Warning",   color: "var(--warning)" },
  important: { icon: "★",  label: "Important", color: "var(--destructive)" },
};

/**
 * react-markdown `p` renderer that promotes leading `**Note:** / **Tip:** / ...`
 * paragraphs into styled callout boxes.
 */
export function ParagraphWithCallouts({
  children,
}: React.HTMLAttributes<HTMLParagraphElement> & ExtraProps) {
  // react-markdown gives us an array of children. The first element is the
  // bold `<strong>Note:</strong>` if the markdown matched; everything after is
  // the body of the callout.
  const arr = Array.isArray(children) ? children : [children];
  const first = arr[0];

  let kind: CalloutKind | null = null;
  let body: ReactNode[] = arr;

  const firstAsElement = first as { type?: unknown; props?: { children?: ReactNode } } | null;
  if (
    firstAsElement &&
    typeof firstAsElement === "object" &&
    firstAsElement.type === "strong"
  ) {
    const strongText = extractText(firstAsElement.props?.children).replace(/:?\s*$/, "");
    const detected = detectCalloutKind(strongText + ":");
    if (detected) {
      kind = detected;
      body = arr.slice(1);
      // Strip a leading space from the first text node after the strong.
      if (typeof body[0] === "string") {
        body[0] = (body[0] as string).replace(/^[\s ]+/, "");
      }
    }
  } else if (typeof first === "string") {
    const detected = detectCalloutKind(first);
    if (detected) {
      kind = detected;
      const stripped = first.replace(/^\s*(Note|Tip|Pro tip|Heads up|Warning|Caution|Important)\s*:\s*/i, "");
      body = [stripped, ...arr.slice(1)];
    }
  }

  if (!kind) {
    return <p>{children}</p>;
  }

  const ui = CALLOUT_UI[kind];
  return (
    <aside
      role="note"
      className="not-prose my-5 rounded-xl border px-4 py-3 flex gap-3"
      style={{
        borderColor: `color-mix(in oklab, ${ui.color} 35%, var(--border))`,
        background: `color-mix(in oklab, ${ui.color} 6%, var(--card))`,
      }}
    >
      <div
        aria-hidden
        className="shrink-0 select-none text-base leading-7"
        style={{ color: ui.color }}
      >
        {ui.icon}
      </div>
      <div className="min-w-0 flex-1 text-[0.95rem] leading-relaxed" style={{ color: "var(--foreground)" }}>
        <span
          className="text-[0.65rem] uppercase tracking-[0.18em] font-semibold mr-2"
          style={{ color: ui.color }}
        >
          {ui.label}
        </span>
        {body}
      </div>
    </aside>
  );
}

/* ─────────────────────── heading anchors ─────────────────────── */

function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** A subheading renderer that adds a hover-revealed `#` link for sharing. */
function makeAnchoredHeading(Tag: "h3" | "h4") {
  return function AnchoredHeading({
    children,
    ...rest
  }: React.HTMLAttributes<HTMLHeadingElement> & ExtraProps) {
    const text = extractText(children).trim();
    const id = slug(text);
    return (
      <Tag id={id} {...rest} className="group/heading scroll-mt-24 relative">
        <a
          href={`#${id}`}
          aria-label={`Link to “${text}”`}
          className="absolute -left-5 top-1/2 -translate-y-1/2 opacity-0 group-hover/heading:opacity-100 focus-visible:opacity-100 transition-opacity no-underline"
          style={{ color: "var(--muted-foreground)" }}
        >
          #
        </a>
        {children}
      </Tag>
    );
  };
}

/* ─────────────────────── default component bundle ─────────────────────── */

/**
 * Build the `components` bundle for ReactMarkdown so a single object provides
 * code blocks with copy, callouts, anchored headings, and (via override) the
 * external/cross-link handling from the caller.
 */
export function readerMarkdownComponents(
  extra: Pick<Components, "a">
): Components {
  return {
    ...extra,
    pre: CodePre,
    p: ParagraphWithCallouts,
    h3: makeAnchoredHeading("h3"),
    h4: makeAnchoredHeading("h4"),
  };
}
