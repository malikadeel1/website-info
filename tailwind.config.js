/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ook-bg': '#141526',
        'ook-panel': '#1a1b2e',
        'ook-cyan': '#00eeee',
        'ook-purple': '#692df5',
      },
      backgroundImage: {
        'speed-gradient': 'linear-gradient(135deg, #141526 0%, #0d0e1a 100%)',
      }
    },
  },
  plugins: [],
}

