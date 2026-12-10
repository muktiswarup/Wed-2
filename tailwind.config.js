import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#641B2E',
          dark: '#32101C',
          light: '#801F35',
        },
        gold: {
          light: '#E8D8B9',
          DEFAULT: '#C6A15B',
          bright: '#F3E3BC',
          deep: '#A8823C',
        },
        ivory: '#FFF8EC',
        champagne: '#E8D8B9',
        maroon: '#32101C',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Outfit"', 'sans-serif'],
        odia: ['"Noto Sans Oriya"', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
