/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'pdc-yellow': '#E9B308',
      },
    },
  },
  plugins: [],
};
