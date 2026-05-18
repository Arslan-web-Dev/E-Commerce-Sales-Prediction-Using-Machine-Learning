/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        dark: '#0f172a',
        darker: '#020617',
        accent: '#22d3ee',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
