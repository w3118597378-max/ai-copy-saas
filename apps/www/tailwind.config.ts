import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff1ed", 100: "#ffdfd5", 200: "#ffc2b1",
          300: "#ff987d", 400: "#f66c50", 500: "#e64b31",
          600: "#c93b25", 700: "#a72d1c", 800: "#872318",
          900: "#6f2019", 950: "#3c0d08",
        },
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: { DEFAULT: "#f8fafc", foreground: "#64748b" },
      },
      fontFamily: { sans: ["DM Sans", "Microsoft YaHei", "system-ui", "sans-serif"], mono: ["DM Mono", "Cascadia Code", "monospace"] },
    },
  },
  plugins: [],
};
export default config;
