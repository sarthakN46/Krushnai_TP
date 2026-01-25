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
        'brand-blue': '#2563EB', // blue-600
        'brand-purple': '#7E22CE', // purple-700
        'accent-lime': '#A3E635', // lime-400
        'accent-pink': '#EC4899', // pink-500
        'neon-orange': '#FF5F1F',
        'neon-green': '#39FF14',
        'electric-blue': '#00FFFF',
        'hot-pink': '#FF1493',
        'bright-yellow': '#FFFF00',
        'electric-purple': '#BF00FF',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
