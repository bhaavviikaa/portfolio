/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9",
        dark: "#0b1220"
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(0,0,0,0.3)"
      }
    },
  },
  plugins: [],
}
