import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        cosmic: {
          50: "#f0eeff",
          100: "#e4deff",
          200: "#ccc0ff",
          300: "#a898ff",
          400: "#8060ff",
          500: "#6030ff",
          600: "#5020ee",
          700: "#4010cc",
          800: "#2d0a99",
          900: "#1a0566",
          950: "#0d0233",
        },
        nebula: {
          pink: "#ff4fa8",
          cyan: "#00e5ff",
          gold: "#ffd700",
          violet: "#9c40ff",
          indigo: "#4f46e5",
        },
        void: {
          DEFAULT: "#020010",
          light: "#08001f",
          medium: "#12003a",
        },
      },
      backgroundImage: {
        "cosmic-gradient": "radial-gradient(ellipse at 20% 50%, #1a0566 0%, #020010 50%, #0d0233 100%)",
        "nebula-glow": "radial-gradient(circle at 50% 50%, rgba(96,48,255,0.15) 0%, transparent 70%)",
        "star-field": "radial-gradient(1px 1px at 20px 30px, #fff, transparent), radial-gradient(1px 1px at 80px 10px, rgba(255,255,255,0.8), transparent)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "twinkle": "twinkle 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(96,48,255,0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(96,48,255,0.9), 0 0 80px rgba(96,48,255,0.3)" },
        },
      },
      boxShadow: {
        "cosmic": "0 0 40px rgba(96,48,255,0.3), 0 0 80px rgba(96,48,255,0.1)",
        "nebula": "0 0 20px rgba(0,229,255,0.3)",
        "pink": "0 0 20px rgba(255,79,168,0.4)",
        "gold": "0 0 20px rgba(255,215,0,0.3)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
