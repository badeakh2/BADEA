/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f7',
          100: '#d6e0ec',
          200: '#adc1d9',
          300: '#7f9dc0',
          400: '#4f76a1',
          500: '#335a83',
          600: '#24456a',
          700: '#1b3554',
          800: '#12233a',
          900: '#0a1626',
          950: '#060d17',
        },
        emerald: {
          50: '#eaf7f1',
          100: '#cfeee0',
          200: '#9fdcc1',
          300: '#6cc7a0',
          400: '#3fb082',
          500: '#279568',
          600: '#1c7854',
          700: '#175f44',
          800: '#134a36',
          900: '#0f3c2b',
        },
        gold: {
          50: '#fbf6e9',
          100: '#f4e6bd',
          200: '#ecd48e',
          300: '#e2bd5c',
          400: '#d7a936',
          500: '#c4922a',
          600: '#a37522',
          700: '#7d591c',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Kufi Arabic"', 'system-ui', 'sans-serif'],
        arabic: ['"Noto Kufi Arabic"', '"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(10, 22, 38, 0.06), 0 1px 2px rgba(10, 22, 38, 0.08)',
        elevated: '0 12px 32px rgba(10, 22, 38, 0.14)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
