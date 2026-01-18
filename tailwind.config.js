/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f2525a',
        secondary: '#02112e',
        dark: '#0b1b43',
        text: '#223645',
      },
    },
  },
  plugins: [],
}
