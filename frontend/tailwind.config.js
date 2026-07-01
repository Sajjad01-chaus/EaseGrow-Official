/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Dynamic accent colors used in AgentShowcase via template literals
    { pattern: /^(text|bg)-(holo-lilac|plasma-teal|ion-gold|indigo)(\/\d+)?$/ },
  ],
  theme: {
    extend: {
      colors: {
        // Digital Twilight palette
        void: "#07070A",
        surface: "#101018",
        "surface-2": "#16161F",
        border: "#27272F",
        text: "#F3F0FF",
        muted: "#A0A0B0",
        "holo-lilac": "#B9A7FF",
        "plasma-teal": "#00F5D4",
        "ion-gold": "#FFD66B",
        indigo: "#6366F1",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "mesh-gradient": "radial-gradient(at 27% 37%, hsla(215, 98%, 61%, 0.15) 0px, transparent 50%), radial-gradient(at 97% 21%, hsla(125, 98%, 72%, 0.10) 0px, transparent 50%), radial-gradient(at 52% 99%, hsla(354, 98%, 61%, 0.10) 0px, transparent 50%), radial-gradient(at 10% 29%, hsla(256, 96%, 67%, 0.15) 0px, transparent 50%), radial-gradient(at 97% 96%, hsla(38, 60%, 74%, 0.10) 0px, transparent 50%), radial-gradient(at 33% 50%, hsla(222, 67%, 73%, 0.10) 0px, transparent 50%), radial-gradient(at 79% 53%, hsla(343, 68%, 79%, 0.10) 0px, transparent 50%)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "gradient-x": "gradient-x 5s ease infinite",
        "spin-slow": "spin 20s linear infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        "gradient-x": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
