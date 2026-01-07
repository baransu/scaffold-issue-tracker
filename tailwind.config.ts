import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        linear: {
          purple: "rgb(var(--linear-purple))",
          "purple-hover": "rgb(var(--linear-purple-hover))",
          "purple-light": "rgb(var(--linear-purple-light))",
        },
        bg: {
          primary: "rgb(var(--bg-primary))",
          secondary: "rgb(var(--bg-secondary))",
          tertiary: "rgb(var(--bg-tertiary))",
          elevated: "rgb(var(--bg-elevated))",
          overlay: "rgb(var(--bg-overlay))",
        },
        text: {
          primary: "rgb(var(--text-primary))",
          secondary: "rgb(var(--text-secondary))",
          tertiary: "rgb(var(--text-tertiary))",
          placeholder: "rgb(var(--text-placeholder))",
          inverse: "rgb(var(--text-inverse))",
        },
        border: {
          primary: "rgb(var(--border-primary))",
          secondary: "rgb(var(--border-secondary))",
          focus: "rgb(var(--border-focus))",
        },
        status: {
          backlog: "rgb(var(--status-backlog))",
          todo: "rgb(var(--status-todo))",
          progress: "rgb(var(--status-progress))",
          review: "rgb(var(--status-review))",
          done: "rgb(var(--status-done))",
        },
        priority: {
          urgent: "rgb(var(--priority-urgent))",
          high: "rgb(var(--priority-high))",
          medium: "rgb(var(--priority-medium))",
          low: "rgb(var(--priority-low))",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
      },
      backgroundImage: {
        "header-gradient":
          "linear-gradient(90deg, #FF8C00 0%, #9333EA 50%, #EC4899 100%)",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
