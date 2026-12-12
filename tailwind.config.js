/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#071124',
          800: '#0B1A33',
          700: '#0F1E3A',
        },
        gold: {
          DEFAULT: '#D4AF37',
          soft: '#E4C766',
          deep: '#B8942B',
        },
        ink: {
          DEFAULT: '#E8EDF5',
          muted: '#B4BFD1',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        executive: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        glass: '0 10px 40px -12px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};