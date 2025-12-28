/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'yopex-blue': {
          DEFAULT: '#00007E',
          light: '#0000A0',
          dark: '#000060',
        },
        'yopex-green': {
          DEFAULT: '#023020',
          light: '#034030',
          dark: '#012010',
        },
        'yopex-gold': {
          DEFAULT: '#EFBB43',
          light: '#F5CD6B',
          dark: '#D9A525',
        },
      },
    },
  },
  plugins: [],
};
