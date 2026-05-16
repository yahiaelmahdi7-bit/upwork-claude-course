/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--background)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        card: "var(--card)",
        ink: "var(--foreground)",
        muted: "var(--muted)",
        "muted-ink": "var(--muted-foreground)",
        primary: "var(--primary)",
        "primary-ink": "var(--primary-foreground)",
        accent: "var(--accent)",
        line: "var(--border)",
        "line-strong": "var(--border-strong)",
        warning: "var(--warning)",
        success: "var(--success)",
      },
      fontFamily: {
        sans: [
          '"Inter"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        display: [
          '"Fraunces"',
          '"Iowan Old Style"',
          "Georgia",
          "ui-serif",
          "serif",
        ],
        serif: [
          '"Fraunces"',
          '"Iowan Old Style"',
          "Georgia",
          "ui-serif",
          "serif",
        ],
      },
      keyframes: {
        "aurora-drift": {
          "0%, 100%": { transform: "translate3d(-2%, -1%, 0) scale(1)" },
          "50%": { transform: "translate3d(3%, 2%, 0) scale(1.05)" },
        },
        "aurora-drift-slow": {
          "0%, 100%": { transform: "translate3d(2%, 1%, 0) scale(1.02)" },
          "50%": { transform: "translate3d(-2%, -2%, 0) scale(0.98)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.9)" },
        },
      },
      animation: {
        "aurora-drift": "aurora-drift 22s ease-in-out infinite",
        "aurora-drift-slow": "aurora-drift-slow 32s ease-in-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "shimmer": "shimmer 8s linear infinite",
        "pulse-dot": "pulse-dot 2.2s ease-in-out infinite",
      },
      typography: () => ({}),
    },
  },
  plugins: [],
};
