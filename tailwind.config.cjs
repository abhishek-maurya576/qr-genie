/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New nature-inspired palette
        palette: {
          yellow: '#F0E491',      // Light yellow
          olive: '#BBC863',       // Olive yellow-green
          green: '#658C58',       // Natural green
          forest: '#31694E',      // Deep forest green
        },
        primary: {
          50: '#f0f9f4',
          100: '#d9f0e3',
          200: '#b5e0c8',
          300: '#84c9a6',
          400: '#658C58',         // Natural green
          500: '#31694E',         // Deep forest green
          600: '#2a5a43',
          700: '#234a38',
          800: '#1d3b2d',
          900: '#172e24',
        },
        glass: {
          light: 'rgba(49, 105, 78, 0.15)',   // Forest green tint
          dark: 'rgba(49, 105, 78, 0.08)',
          border: 'rgba(101, 140, 88, 0.3)',  // Natural green border
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
