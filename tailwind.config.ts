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
        "bg-primary": "#0B0908",
        "bg-secondary": "#151210",
        "bg-elevated": "#1F1A16",
        "accent-gold": "#C9A24B",
        "accent-gold-light": "#E4C878",
        "accent-gold-muted": "#8A6F35",
        "text-primary": "#F5F0E8",
        "text-secondary": "#B8AFA3",
        "text-muted": "#6E655A",
        "whatsapp-green": "#25D366",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-h1": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "1.1" }],
        "section-h2": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.15" }],
        eyebrow: ["0.8125rem", { lineHeight: "1", letterSpacing: "0.15em" }],
      },
      spacing: {
        "section-y": "6rem",
        "section-y-mobile": "3.5rem",
      },
      maxWidth: {
        container: "1440px",
      },
      borderRadius: {
        card: "0.5rem",
      },
      animation: {
        "pulse-gentle": "pulse-gentle 2s ease-in-out infinite",
        "underline-in": "underline-in 0.3s ease-out forwards",
      },
      keyframes: {
        "pulse-gentle": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        "underline-in": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      backgroundImage: {
        "gradient-hero":
          "linear-gradient(to top, rgba(11, 9, 8, 0.85) 0%, rgba(11, 9, 8, 0.4) 50%, transparent 100%)",
        "gradient-card":
          "linear-gradient(to top, rgba(11, 9, 8, 0.8) 0%, rgba(11, 9, 8, 0.2) 60%, transparent 100%)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
