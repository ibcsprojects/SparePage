// Tailwind for the website pages (site/**/*.html → site/site.css, built by npm run site:build).
// The extension has its own config in tailwind.config.js. Colours are sampled from the design.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./site/**/*.html', './src/web/**/*.ts', './site/pdf-check/app.js', '!./site/addin/**'],
  theme: {
    extend: {
      screens: {
        desk: '1200px', // from here the page follows the 1366px design exactly
      },
      colors: {
        cream: '#f9f6e8',
        forest: '#306d4f',
        leaf: '#418c64',
        mint: '#7dc79e',
        gold: '#fdb71e',
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Didot', '"Bodoni 72"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
