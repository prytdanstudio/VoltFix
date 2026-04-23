/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070b14",
        slate: "#0d1422",
        steel: "#111b2c",
        mist: "#9ab0ca",
        line: "rgba(255,255,255,0.08)",
        brand: {
          300: "#67c0ff",
          400: "#37a1ff",
          500: "#0f7cf2",
          700: "#0c4da1"
        }
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 80px rgba(15, 124, 242, 0.16)",
        panel: "0 18px 70px rgba(3, 10, 24, 0.45)"
      },
      backgroundImage: {
        "hero-grid": "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
