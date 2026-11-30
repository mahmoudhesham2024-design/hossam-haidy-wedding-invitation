/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F3EA',
        cream: '#F2E9DC',
        paperLight: '#FCF9F4',
        gold: {
          DEFAULT: '#C5A46D',
          dark: '#9D7E4A',
        },
        blush: '#E8C9C6',
        dustyRose: '#B98588',
        brown: {
          DEFAULT: '#55443D',
          soft: '#78655C',
        },
        botanical: '#89917A',
      },
      fontFamily: {
        serifEn: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        scriptEn: ['"Great Vibes"', 'cursive'],
        sansEn: ['Montserrat', 'sans-serif'],
        arabic: ['Amiri', 'Georgia', 'serif'],
        sansAr: ['Tajawal', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
