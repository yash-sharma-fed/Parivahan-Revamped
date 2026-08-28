import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "blue-90": "var(--blue-90)",
        "blue-80": "var(--blue-80)",
        "blue-70": "var(--blue-70)",
        "blue-60": "var(--blue-60)",
        "blue-10": "var(--blue-10)",
        "blue-05": "var(--blue-05)",
        saffron: "var(--saffron)",
        "saffron-10": "var(--saffron-10)",
        green: "var(--green)",
        "green-10": "var(--green-10)",
        red: "var(--red)",
        "red-10": "var(--red-10)",
        amber: "var(--amber)",
        "amber-10": "var(--amber-10)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-3": "var(--ink-3)",
        line: "var(--line)",
        "line-2": "var(--line-2)",
        bg: "var(--bg)",
        surface: "var(--surface)",
      },
      borderRadius: {
        sm: "var(--r-s)",
        DEFAULT: "var(--r)",
        lg: "var(--r-l)",
      },
      boxShadow: {
        1: "var(--sh-1)",
        2: "var(--sh-2)",
        3: "var(--sh-3)",
      },
      fontFamily: {
        sans: ["var(--font-noto)", "Noto Sans", "system-ui", "sans-serif"],
        devanagari: ["var(--font-noto-devanagari)", "Noto Sans Devanagari", "sans-serif"],
        mono: ["var(--font-plex-mono)", "IBM Plex Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
