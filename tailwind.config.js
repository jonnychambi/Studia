/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8',
        dark: '#0F172A',
        mint: '#2DD4BF',
        soft: '#E5E7EB'
      }
    }
  },
  plugins: []
};
