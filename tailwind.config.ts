import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Brand colors Quiniela Mundialera
        gold: {
          DEFAULT: "#FFD93D",
          50: "#FFFAE5",
          100: "#FFF3BF",
          200: "#FFE883",
          300: "#FFDE5C",
          400: "#FFD93D",
          500: "#F5C518",
          600: "#C99A0E",
          700: "#9A740A",
        },
        neon: {
          DEFAULT: "#39FF14",
          50: "#E8FFE3",
          100: "#C9FFC0",
          200: "#8DFF7E",
          300: "#5FFF4C",
          400: "#39FF14",
          500: "#22D604",
          600: "#19A403",
          700: "#0F7202",
        },
        midnight: {
          DEFAULT: "#0A1428",
          50: "#1B2B47",
          100: "#152138",
          200: "#0F1A2D",
          300: "#0A1428",
          400: "#06101F",
          500: "#040B17",
        },
      },
      backgroundImage: {
        "gradient-pitch":
          "radial-gradient(ellipse at top, rgba(57,255,20,0.08) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(255,217,61,0.06) 0%, transparent 50%), linear-gradient(180deg, #06101F 0%, #0A1428 100%)",
        "gradient-gold":
          "linear-gradient(135deg, #FFD93D 0%, #F5C518 50%, #C99A0E 100%)",
        "gradient-neon":
          "linear-gradient(135deg, #39FF14 0%, #22D604 100%)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "shine": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(57,255,20,0.5)" },
          "50%": { opacity: "0.85", boxShadow: "0 0 40px rgba(57,255,20,0.8)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "ball-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "shine": "shine 8s linear infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
        "ball-spin": "ball-spin 6s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
