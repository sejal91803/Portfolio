import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-deep": "#030712",
        "bg-mid": "#0a0f1e",
        "glass": "rgba(15, 25, 50, 0.45)",
        text: "#e2e8f0",
        "text-muted": "#94a3b8",
        cyan: {
          DEFAULT: "#00f0ff",
          dim: "rgba(0, 240, 255, 0.35)",
        },
        purple: {
          DEFAULT: "#a855f7",
          dim: "rgba(168, 85, 247, 0.35)",
        },
        pink: {
          DEFAULT: "#ec4899",
        },
        green: {
          DEFAULT: "#22d3ee",
        },
        "glass-border": "rgba(0, 240, 255, 0.2)",
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "sans-serif"],
        body: ["var(--font-rajdhani)", "sans-serif"],
        mono: ["var(--font-share-tech-mono)", "monospace"],
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(0, 240, 255, 0.5), 0 0 60px rgba(0, 240, 255, 0.15)",
        "glow-purple": "0 0 20px rgba(168, 85, 247, 0.5)",
      },
      animation: {
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "core-pulse": "core-pulse 1.5s ease-in-out infinite",
        "eye-blink": "eye-blink 4s infinite",
        "wave-hand": "wave-hand 1.2s ease-in-out infinite",
        "wave-large": "wave-large 1.5s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "float-hint": "float-hint 2.5s ease-in-out infinite",
        "arrow-bounce": "arrow-bounce 2s infinite",
        "scanline-move": "scanline-move 8s linear infinite",
        "guide-pulse": "guide-pulse 1.5s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        "core-pulse": {
          "0%, 100%": { boxShadow: "0 0 10px #00f0ff" },
          "50%": { boxShadow: "0 0 25px #a855f7, 0 0 40px #00f0ff" },
        },
        "eye-blink": {
          "0%, 45%, 55%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(0.1)" },
        },
        "wave-hand": {
          "0%, 100%": { transform: "rotate(-15deg)" },
          "50%": { transform: "rotate(25deg)" },
        },
        "wave-large": {
          "0%, 100%": { transform: "rotate(-20deg)" },
          "50%": { transform: "rotate(30deg)" },
        },
        "float-hint": {
          "0%, 100%": { transform: "translateX(-50%) translateY(0)" },
          "50%": { transform: "translateX(-50%) translateY(8px)" },
        },
        "arrow-bounce": {
          "0%, 100%": { opacity: "0.4", transform: "rotate(45deg) translateY(0)" },
          "50%": { opacity: "1", transform: "rotate(45deg) translateY(6px)" },
        },
        "scanline-move": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(100px)" },
        },
        "guide-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "translateX(-50%) scaleX(1)" },
          "50%": { opacity: "1", transform: "translateX(-50%) scaleX(1.4)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
