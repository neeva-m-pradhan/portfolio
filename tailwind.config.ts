import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-lato)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        gold: {
          50: "#FDFBF0",
          100: "#FAF5D0",
          200: "#F0E49A",
          300: "#E3CC5A",
          400: "#CBAA20",
          500: "#8B7500",
          600: "#6B5A00",
          700: "#4D4100",
          800: "#332B00",
          900: "#1A1600",
        },
        forest: {
          50: "#F0F5F0",
          100: "#D5E8D5",
          200: "#A8CFA8",
          300: "#6FAD6F",
          400: "#3D8A3D",
          500: "#2C5F2D",
          600: "#1F4520",
          700: "#143015",
          800: "#0A1E0B",
          900: "#040F04",
        },
        cream: "#F9F7F2",
        sand: "#E8D5B7",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-left": "slideLeft 0.8s ease forwards",
        "slide-right": "slideRight 0.8s ease forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #8B7500, #CBAA20)",
        "forest-gradient": "linear-gradient(135deg, #143015, #2C5F2D)",
        "hero-gradient": "linear-gradient(160deg, #1A1600 0%, #2C5F2D 50%, #0A1E0B 100%)",
        "card-shimmer":
          "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.07) 50%, transparent 60%)",
      },
      boxShadow: {
        gold: "0 4px 30px rgba(139, 117, 0, 0.25)",
        "gold-lg": "0 10px 60px rgba(139, 117, 0, 0.35)",
        forest: "0 4px 30px rgba(44, 95, 45, 0.25)",
        card: "0 2px 20px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
        "card-hover": "0 12px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(139,117,0,0.15)",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "88": "22rem",
        "120": "30rem",
      },
    },
  },
  plugins: [],
};

export default config;
