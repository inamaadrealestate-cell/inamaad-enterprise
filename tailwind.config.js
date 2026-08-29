/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#07182f",
        "navy-light": "#10294d",
        "navy-mid": "#10213d",
        gold: "#c9a227",
        "gold-light": "#e2c766",
        "gold-muted": "#a8861f",
        surface: "#f8fafc",
        "horizon-bg": "#F4F7FE",
        "horizon-brand": "#4318FF",
        "horizon-brand-light": "#EDE9FE",
        "horizon-navy": "#1B2559",
        "horizon-gray": "#A3AED0",
        "horizon-card": "#FFFFFF",
      },
      boxShadow: {
        horizon: "0 18px 40px -12px rgba(67, 24, 255, 0.12)",
        "horizon-sm": "0 8px 20px -8px rgba(27, 37, 89, 0.08)",
      },
      fontFamily: {
        display: ["\"Playfair Display\"", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};