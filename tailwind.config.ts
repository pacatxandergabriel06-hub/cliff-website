import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#0a0a0a",
          900: "#111111",
          800: "#161616",
          700: "#1e1e1e",
          600: "#2a2a2a",
        },
        hazard: {
          400: "#facc15",
          500: "#eab308",
          600: "#ca8a04",
          glow: "#fde047",
        },
        alert: {
          amber: "#f59e0b",
          red: "#ef4444",
          green: "#22c55e",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "topo-grid":
          "linear-gradient(rgba(234,179,8,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,0.06) 1px, transparent 1px)",
        "radial-hazard":
          "radial-gradient(circle at 50% 0%, rgba(234,179,8,0.18), transparent 60%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        hazard: "0 0 40px rgba(234,179,8,0.25)",
        "hazard-sm": "0 0 20px rgba(234,179,8,0.35)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        "pulse-glow": "pulseGlow 3.2s ease-in-out infinite",
        rise: "rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        scanline: "scanline 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
