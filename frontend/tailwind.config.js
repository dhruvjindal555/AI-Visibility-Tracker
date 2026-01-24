/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        swiss: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #1E90FF 0%, #7B5CFF 35%, #FF4FD8 65%, #FF8A00 100%)",
      },
    },
  },
  plugins: [],
}
