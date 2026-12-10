/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b1014',
        panel: '#12191e',
        mint: '#a5f3c5',
      },
    },
  },
  plugins: [],
};
