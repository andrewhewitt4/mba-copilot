import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Accounting Analyst branch: the accent palette keeps its "columbia" name (so course
        // updates merge cleanly) but holds a deep ledger green instead of Columbia blue.
        columbia: {
          50: '#f0f7f3',
          100: '#dcefe3',
          200: '#b8dec7',
          300: '#89c5a2',
          400: '#55a679',
          500: '#2e8a5b',
          600: '#1f6f48',
          700: '#195a3b',
          800: '#154a31',
          900: '#113c28',
        },
      },
    },
  },
  plugins: [],
};

export default config;
