/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f6f3',
          100: '#dfe9e2',
          200: '#c0d4c6',
          300: '#95b6a0',
          400: '#679276',
          500: '#467457',
          600: '#335a42',
          700: '#274734',
          800: '#1f3829',
          900: '#17291f',
          950: '#0d1912',
        },
        ivory: {
          50: '#fdfcf9',
          100: '#f8f5ee',
          200: '#f0eadc',
          300: '#e3d9c3',
          400: '#d2c2a3',
        },
        gold: {
          100: '#f7efd9',
          200: '#eeddb0',
          300: '#dec17d',
          400: '#c9a659',
          500: '#b38d3f',
          600: '#96712e',
        },
        charcoal: {
          700: '#353836',
          800: '#232624',
          900: '#171918',
          950: '#0f1110',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
      },
      animation: {
        'ken-burns': 'kenBurns 22s ease-in-out infinite alternate',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
      },
      keyframes: {
        kenBurns: {
          '0%': { transform: 'scale(1.0) translate3d(0, 0, 0)' },
          '100%': { transform: 'scale(1.08) translate3d(-1.2%, -0.8%, 0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
    },
  },
  plugins: [],
};
