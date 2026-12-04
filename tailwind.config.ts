import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Plus Jakarta Sans, loaded in app/layout.tsx; the rest are fallbacks while it loads.
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // The accent palette keeps its "columbia" name, so course updates merge cleanly,
        // but holds burgundy instead of Columbia blue.
        columbia: {
          50: '#fbf3f4',
          100: '#f6e4e7',
          200: '#edc9d0',
          300: '#dfa0ad',
          400: '#c96e81',
          500: '#b0475e',
          600: '#96304a',
          700: '#7d243c',
          800: '#681f34',
          900: '#561c2e',
        },
      },
    },
  },
  plugins: [],
};

export default config;
