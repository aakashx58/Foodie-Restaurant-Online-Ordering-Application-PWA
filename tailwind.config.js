const path = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    path.join(__dirname, 'src/**/*.{html,ts}'),
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      fontSize: {
        '2xs': '0.625rem',    /* 10px */
        'xs': '0.75rem',      /* 12px */
        'sm': '0.875rem',     /* 14px */
        'base': '1rem',       /* 16px */
        'lg': '1.125rem',     /* 18px */
        'xl': '1.25rem',      /* 20px */
        '2xl': '1.5rem',      /* 24px */
        '3xl': '1.875rem',    /* 30px */
        '4xl': '2.25rem',     /* 36px */
        '5xl': '3rem',        /* 48px */
      },
      colors: {
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#e64a19',
          700: '#c2410c',
        },
      },
    },
  },
  plugins: [],
};
