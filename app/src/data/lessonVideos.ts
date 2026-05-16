/**
 * Lesson → media mapping for the "Watch / Listen" experience.
 *
 * Two media flavors:
 *   - `mp4`/`embed`: a Video Overview (manually generated, dropped into
 *     `app/public/videos/<slug>.mp4` — or an iframable share URL).
 *   - `audio`: an Audio Overview (podcast-style) generated in NotebookLM and
 *     downloaded as `.m4a`. Saved to `app/public/audio/<file>.m4a`.
 *
 * Two granularities:
 *   - per-lesson — keyed by the lesson slug in `LESSON_MEDIA` (highest
 *     specificity, wins if present).
 *   - per-module — keyed by the 2-digit module id in `MODULE_MEDIA` and
 *     shared across every lesson in that module ("Listen to the Module N
 *     overview"). Practical when one NotebookLM Audio Overview summarises a
 *     whole module's lessons.
 *
 * Manual production flow (NotebookLM web UI — the MCP's source-upload and
 * download-audio selectors are currently stale vs. the live NotebookLM UI):
 *   1. Open the module's notebook in NotebookLM.
 *   2. + Add source → drop in `lessons/_module-sources/module-NN.md`.
 *   3. In the Studio panel, click Generate on either Video Overview (mp4,
 *      richer) or Audio Overview (m4a, podcast). Video ~15 min, audio ~5–10.
 *   4. Download the file.
 *   5. Save to `app/public/videos/module-NN.mp4` (video) or
 *      `app/public/audio/module-NN.m4a` (audio).
 *   6. Add one entry to `MODULE_MEDIA` below:
 *        Video → `"NN": { kind: "mp4",   src: "/videos/module-NN.mp4" }`
 *        Audio → `"NN": { kind: "audio", src: "/audio/module-NN.m4a"  }`
 */

export type LessonVideo =
  | { kind: "mp4"; src: string; poster?: string }
  | { kind: "embed"; src: string; aspectRatio?: number }
  | { kind: "audio"; src: string; durationSec?: number };

/** Per-lesson media keyed by lesson slug (e.g. "00-01-why-this-course"). */
const LESSON_MEDIA: Record<string, LessonVideo> = {};

/**
 * Per-module media keyed by 2-digit module id (e.g. "00"). Holds whatever
 * NotebookLM Studio output you picked for the module — Video Overview (mp4)
 * or Audio Overview (audio). Mixed kinds across modules are fine.
 */
const MODULE_MEDIA: Record<string, LessonVideo> = {
  "00": { kind: "mp4", src: "/videos/module-00.mp4" },
  "01": { kind: "mp4", src: "/videos/module-01.mp4" },
  "02": { kind: "mp4", src: "/videos/module-02.mp4" },
  "03": { kind: "mp4", src: "/videos/module-03.mp4" },
  "04": { kind: "mp4", src: "/videos/module-04.mp4" },
  "05": { kind: "mp4", src: "/videos/module-05.mp4" },
  "06": { kind: "mp4", src: "/videos/module-06.mp4" },
  "07": { kind: "mp4", src: "/videos/module-07.mp4" },
  "08": { kind: "mp4", src: "/videos/module-08.mp4" },
  "09": { kind: "mp4", src: "/videos/module-09.mp4" },
};

function moduleIdFromSlug(slug: string): string {
  return slug.slice(0, 2);
}

/** Resolve media for a lesson slug. Falls back to module-level audio. */
export function lessonVideo(slug: string): LessonVideo | undefined {
  return LESSON_MEDIA[slug] ?? MODULE_MEDIA[moduleIdFromSlug(slug)];
}

/** True if any media (lesson or module) is published for this slug. */
export function hasLessonVideo(slug: string): boolean {
  return slug in LESSON_MEDIA || moduleIdFromSlug(slug) in MODULE_MEDIA;
}

/** "watch" for video, "listen" for audio. Null when no media exists. */
export function lessonMediaVerb(slug: string): "watch" | "listen" | null {
  const m = lessonVideo(slug);
  if (!m) return null;
  return m.kind === "audio" ? "listen" : "watch";
}

/**
 * "lesson" when the media is specific to this slug, "module" when we're
 * serving the module's shared Audio Overview. Drives UI copy so a per-module
 * overview reads as "Listen to the Module N overview" rather than implying
 * it's about a single lesson.
 */
export function lessonMediaScope(slug: string): "lesson" | "module" | null {
  if (slug in LESSON_MEDIA) return "lesson";
  if (moduleIdFromSlug(slug) in MODULE_MEDIA) return "module";
  return null;
}
