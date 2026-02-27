/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#f43f5e',
          500: '#e11d48',
          600: '#be123c',
        },
      },
      boxShadow: {
        glow: '0 0 30px rgba(225, 29, 72, 0.25)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at top right, rgba(225,29,72,0.22), transparent 40%), linear-gradient(135deg, #020617 0%, #0f172a 55%, #111827 100%)',
      },
    },
  },
  plugins: [],
};
