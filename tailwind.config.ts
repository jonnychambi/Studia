import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8',
        dark: '#0F172A',
        mint: '#2DD4BF',
        soft: '#E5E7EB'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Montserrat', 'Inter', 'ui-sans-serif', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
