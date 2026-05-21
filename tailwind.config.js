/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#111111",
        foreground: "#F5F5F5",
        primary: {
          DEFAULT: "#D4AF37",
          foreground: "#111111",
        },
        muted: {
          DEFAULT: "#262626",
          foreground: "#A3A3A3",
        },
        accent: {
          DEFAULT: "#D4AF37",
          foreground: "#111111",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
