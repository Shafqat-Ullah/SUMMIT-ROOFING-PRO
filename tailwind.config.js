/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFD500',
          'yellow-hover': '#E6BF00',
          black: '#111111',
          charcoal: '#1B1B1B',
          white: '#FFFFFF',
          surface: '#F7F7F5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(17, 17, 17, 0.12)',
        'card-hover': '0 20px 40px -12px rgba(17, 17, 17, 0.2)',
      },
    },
  },
  plugins: [],
};
