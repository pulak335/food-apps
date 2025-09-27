/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#f7f3f0',
          100: '#ede6e0',
          200: '#d9ccc0',
          300: '#c2b3a3',
          400: '#a8967f',
          500: '#8b7355',
          600: '#7a6248',
          700: '#6b543d',
          800: '#5a4634',
          900: '#4a392b',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf2e6',
          300: '#f6e8d4',
          400: '#f0d9b8',
          500: '#e8c896',
          600: '#deb574',
          700: '#d2a052',
          800: '#c68b30',
          900: '#b8760e',
        },
        primary: {
          50: '#f7f3f0',
          500: '#8b7355',
          600: '#7a6248',
          700: '#6b543d',
        },
      },
      fontFamily: {
        'coffee': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
