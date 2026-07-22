/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8fc',
          100: '#d5eff8',
          200: '#ade0f1',
          300: '#74c9e6',
          400: '#36aad4',
          500: '#00b4d8',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#0b1f3a',
          950: '#071526',
        },
        navy: {
          50: '#f2f5f9',
          100: '#e3e9f2',
          200: '#c7d3e4',
          300: '#9bb0cd',
          400: '#6b89b0',
          500: '#4d6c96',
          600: '#3b557c',
          700: '#314564',
          800: '#2b3b54',
          900: '#0b1f3a',
          950: '#071526',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
