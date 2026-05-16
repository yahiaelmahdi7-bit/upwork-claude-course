interface ProgressBarProps {
  value: number;       // 0..1
  accent?: string;     // CSS color
  label?: string;
  size?: "sm" | "md";
}

export function ProgressBar({ value, accent = "var(--primary)", label, size = "md" }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  const h = size === "sm" ? "h-1" : "h-1.5";
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-baseline mb-1.5 label-mono">
          <span>{label}</span>
          <span className="tabular-nums">{Math.round(pct)}%</span>
        </div>
      )}
      <div
        className={`w-full ${h} rounded-full overflow-hidden`}
        style={{ background: "var(--secondary)" }}
      >
        <div
          className="h-full rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%`, background: accent }}
        />
      </div>
    </div>
  );
}
