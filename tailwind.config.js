/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Accent: deep, vibrant emerald. Use sparingly (buttons, active states, progress).
        brand: {
          200: '#a7f3cd',
          300: '#6ee7a8',
          400: '#34d27f',
          500: '#12b866',
          600: '#0a9a54',
          700: '#087a44',
          800: '#085f37',
          900: '#073f26',
          950: '#03200f',
        },
        // Neutrals: near-black surfaces -> light text
        ink: {
          950: '#050505', // app background
          900: '#0a0a0a', // sheets / headers
          850: '#101010', // cards
          800: '#161616', // raised elements, inputs
          700: '#222222', // borders
          600: '#2e2e2e',
          500: '#4a4a4a',
          400: '#7a7a7a', // muted text
          300: '#a3a3a3', // secondary text
          200: '#cfcfcf',
          100: '#f2f2f2', // primary text
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(18,184,102,0.35), 0 8px 24px -8px rgba(18,184,102,0.55)',
      },
      keyframes: {
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'slide-up': { from: { transform: 'translateY(24px)', opacity: 0 }, to: { transform: 'translateY(0)', opacity: 1 } },
      },
      animation: {
        'fade-in': 'fade-in 150ms ease-out',
        'slide-up': 'slide-up 220ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
