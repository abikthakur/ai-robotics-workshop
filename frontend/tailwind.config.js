/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#030509',
          900: '#070A13',
          800: '#0D1222',
          700: '#171E32',
          600: '#232D48',
          500: '#384463',
          400: '#64748B',
          300: '#94A3B8',
          200: '#E2E8F0',
          100: '#F1F5F9',
        },
        brand: {
          purple: '#6366F1', // indigo-500
          teal: '#14B8A6',   // teal-500
          orange: '#F97316', // orange-500
          pink: '#EC4899',   // pink-500
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
