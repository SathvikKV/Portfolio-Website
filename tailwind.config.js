/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1360px" },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // Espresso ground, bone type. "paper" and "ink" keep their names so every page follows the palette.
        paper: { DEFAULT: "#14110E", 2: "#1C1814", 3: "#27211B", card: "#191511" },
        ink: { DEFAULT: "#EFE6D6", 2: "#B6AA95", 3: "#7F7464" },
        clay: { DEFAULT: "#D66A3E", soft: "#E99B74", deep: "#7E3A1F" },
        ochre: { DEFAULT: "#E2AE52", deep: "#9C7330" },
        sage: { DEFAULT: "#A3B18F", deep: "#55624A" },
        // Older pages use pine as their accent; it now resolves to clay.
        pine: { DEFAULT: "#D66A3E", soft: "#E99B74", deep: "#0F0D0B" },
        moss: { DEFAULT: "#A3B18F", soft: "#C7CFB8" },
        rule: "rgba(239, 230, 214, 0.11)",
        border: "rgba(239, 230, 214, 0.11)",
        background: "#14110E",
        foreground: "#EFE6D6",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      letterSpacing: { tightest: "-0.04em" },
      keyframes: {
        pan: {
          "0%": { transform: "scale(1.08) translate3d(-1.5%, -1%, 0)" },
          "100%": { transform: "scale(1.16) translate3d(1.5%, 1%, 0)" },
        },
      },
      animation: { pan: "pan 18s ease-in-out infinite alternate" },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
