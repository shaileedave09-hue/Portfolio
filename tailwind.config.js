/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#c9a26f',
          dark: '#1a1a1a',
          darker: '#111111',
          border: '#332d24',
          surface: 'rgba(30,30,30,0.6)',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
