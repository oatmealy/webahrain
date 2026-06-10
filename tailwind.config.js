/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
        syne: ['var(--font-syne)', 'Syne', 'sans-serif'],
      },
      colors: {
        red: {
          DEFAULT: '#C8102E',
          hover: '#a00d24',
          light: '#e6253f',
        },
      },
    },
  },
  plugins: [],
}
