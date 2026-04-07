/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0B0F1A",
          card: "rgba(20, 25, 45, 0.6)",
        },
        glow: {
          purple: "#7C3AED",
          cyan: "#06B6D4",
          pink: "#EC4899",
        },
      },
      backgroundColor: {
        "gradient-dark": "#0B0F1A",
        "card-glass": "rgba(20, 25, 45, 0.6)",
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(124, 58, 237, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(124, 58, 237, 0.8)" },
        },
      },
    },
  },
  plugins: [],
};