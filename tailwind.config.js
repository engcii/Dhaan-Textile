/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF2FA',
          100: '#D8E1F4',
          200: '#B2C3E9',
          300: '#849EDB',
          400: '#5475CA',
          500: '#2E52B3',
          600: '#1E3C92',
          700: '#142D74',
          800: '#0E235E',
          900: '#0A1D4E', // Primary Brand Deep Navy Blue
          950: '#050E26', // Dark Mode Deep Midnight Navy
        },
        gold: {
          50: '#FCF8EE',
          100: '#F7EED5',
          200: '#EEDAA8',
          300: '#E4C478',
          400: '#D9AF52',
          500: '#C89B3C', // Accent Brand Metallic Gold / Mustard
          600: '#AD8028',
          700: '#8B631F',
          800: '#714F1F',
          900: '#5E421D',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(10, 29, 78, 0.08), 0 1px 3px 0 rgba(10, 29, 78, 0.04)',
        'card-hover': '0 16px 36px -8px rgba(10, 29, 78, 0.16), 0 0 0 1px rgba(200, 155, 60, 0.35)',
        gold: '0 8px 24px -4px rgba(200, 155, 60, 0.35)',
      },
    },
  },
  plugins: [],
};
