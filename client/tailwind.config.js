/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", /* This tells Tailwind to style your React files */
  ],
  theme: {
    extend: {
      colors: {
        rihab: {
          light: '#00a0d6',
          blue: '#0072ff',
          dark: '#004d80',
        }
      }
    },
  },
  plugins: [],
}