/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        matte: "#0F0F0F",
        nude: "#D8C3A5",
        cream: "#F5EFE6",
        gold: "#C8A96B",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px rgba(200, 169, 107, 0.12)",
        "glow-sm": "0 0 30px rgba(200, 169, 107, 0.08)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(200,169,107,0.15), transparent)",
      },
    },
  },
  plugins: [],
};
