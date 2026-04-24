/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
      },
      colors: {
        ink: {
          50: "#f6f7fb",
          100: "#eceef6",
          200: "#d6dbe9",
          300: "#aab2c8",
          400: "#7a8299",
          500: "#525a72",
          600: "#3a4159",
          700: "#262c41",
          800: "#171b2c",
          900: "#0c0f1c",
          950: "#06080f",
        },
        accent: {
          50: "#eef6ff",
          100: "#daeaff",
          200: "#b6d5ff",
          300: "#86b8ff",
          400: "#5093ff",
          500: "#2f73ff",
          600: "#1f56ed",
          700: "#1942c4",
          800: "#1a399d",
          900: "#1b357c",
        },
        warm: {
          400: "#ffb86b",
          500: "#ff9a3d",
          600: "#f0791d",
        },
        cool: {
          400: "#69d8ff",
          500: "#3cbfff",
          600: "#0ea4e9",
        },
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(47, 115, 255, 0.55)",
        soft: "0 8px 30px -12px rgba(8, 12, 24, 0.35)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 30px -16px rgba(0,0,0,0.55)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at center, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "aurora":
          "radial-gradient(60% 60% at 20% 10%, rgba(80,147,255,0.25) 0%, transparent 60%), radial-gradient(50% 50% at 80% 0%, rgba(255,154,61,0.18) 0%, transparent 55%), radial-gradient(60% 60% at 90% 100%, rgba(105,216,255,0.18) 0%, transparent 60%)",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        pulseSoft: "pulseSoft 2.4s ease-in-out infinite",
        floaty: "floaty 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
