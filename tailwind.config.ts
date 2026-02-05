import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f7f3ee",
        lime: "#c8ff4d",
        coral: "#ff6b6b",
        ocean: "#1f6feb",
        sand: "#e7dfd5",
        fog: "#f0ece7"
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        card: "0 18px 60px rgba(17, 17, 17, 0.12)",
        soft: "0 8px 24px rgba(17, 17, 17, 0.08)"
      },
      borderRadius: {
        xl: "1.25rem"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        rise: "rise 0.4s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
