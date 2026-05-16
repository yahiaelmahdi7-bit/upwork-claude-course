import type { LessonVideo as LessonVideoConfig } from "../data/lessonVideos";

interface Props {
  video: LessonVideoConfig | undefined;
  title: string;
  accent?: string;
}

export function LessonVideo({ video, title, accent = "var(--primary)" }: Props) {
  if (!video) {
    return (
      <div
        className="rounded-2xl px-6 py-10 text-center"
        style={{
          border: `1px dashed color-mix(in oklab, ${accent} 25%, var(--border))`,
          background: "var(--surface)",
        }}
      >
        <div
          className="mx-auto mb-3 w-12 h-12 rounded-full grid place-items-center text-xl"
          style={{
            background: `color-mix(in oklab, ${accent} 14%, var(--card))`,
            color: accent,
          }}
          aria-hidden
        >
          ▶
        </div>
        <h2 className="font-serif text-2xl mb-1.5" style={{ fontWeight: 500 }}>
          Not ready yet
        </h2>
        <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          We're generating a narrated walk-through for this lesson with
          NotebookLM. In the meantime, the written version below has everything
          you need.
        </p>
      </div>
    );
  }

  if (video.kind === "mp4") {
    return (
      <video
        className="w-full rounded-2xl bg-black aspect-video"
        style={{ border: "1px solid var(--border)" }}
        controls
        playsInline
        preload="metadata"
        poster={video.poster}
        title={title}
      >
        <source src={video.src} type="video/mp4" />
        Your browser doesn't support video playback.
      </video>
    );
  }

  if (video.kind === "audio") {
    return (
      <div
        className="rounded-2xl p-6 md:p-8"
        style={{
          border: `1px solid color-mix(in oklab, ${accent} 30%, var(--border))`,
          background: `linear-gradient(180deg, color-mix(in oklab, ${accent} 8%, var(--card)) 0%, var(--card) 100%)`,
        }}
      >
        <div className="flex items-center gap-4 mb-5">
          <div
            className="w-12 h-12 rounded-full grid place-items-center text-xl flex-none"
            style={{
              background: `color-mix(in oklab, ${accent} 18%, var(--card))`,
              color: accent,
            }}
            aria-hidden
          >
            ♪
          </div>
          <div className="min-w-0">
            <div className="label-mono mb-1" style={{ color: accent }}>
              Audio overview
            </div>
            <div className="font-serif text-lg truncate" style={{ fontWeight: 500 }}>
              {title}
            </div>
          </div>
        </div>
        <audio
          className="w-full"
          controls
          preload="metadata"
          src={video.src}
          title={title}
        >
          Your browser doesn't support audio playback.
        </audio>
        <p className="mt-4 label-mono leading-relaxed">
          Podcast-style walk-through generated with NotebookLM from the lesson source.
        </p>
      </div>
    );
  }

  const aspect = video.aspectRatio ?? 16 / 9;
  return (
    <div
      className="w-full overflow-hidden rounded-2xl bg-black"
      style={{ border: "1px solid var(--border)", aspectRatio: aspect }}
    >
      <iframe
        src={video.src}
        title={title}
        className="w-full h-full"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
