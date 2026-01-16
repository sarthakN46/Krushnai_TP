/** @type {import('tailwindcss').Config} */
export default {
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
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
