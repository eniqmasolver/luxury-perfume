/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0a',
          900: '#111111',
          850: '#161616',
          800: '#1c1c1c',
          700: '#2a2a2a',
          600: '#3a3a3a',
        },
        gold: {
          50: '#fbf8eb',
          100: '#f6efcd',
          200: '#ecdc9d',
          300: '#e2c462',
          400: '#d9ae3d',
          500: '#c9962e',
          600: '#b17a26',
          700: '#8f5d24',
          800: '#764b25',
          900: '#633f24',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease both',
        fade: 'fade 0.9s ease both',
        pop: 'pop 0.3s ease both',
      },
    },
  },
  plugins: [],
};
