/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E2C9F2',
          50: '#FCF9FF',
          100: '#F7EEFC',
          200: '#EFDDF8',
          300: '#E2C9F2',
          400: '#D1AEE8',
          500: '#BC8FD8',
          600: '#A573C4',
          700: '#865A9D',
          800: '#664574',
          900: '#433048'
        },
        secondary: {
          DEFAULT: '#7E778C',
          50: '#F6F5F8',
          100: '#ECEAF0',
          200: '#D9D6E1',
          300: '#C0BBCD',
          400: '#A39CB3',
          500: '#7E778C',
          600: '#696277',
          700: '#555063',
          800: '#413D4E',
          900: '#2E2B38'
        },
        accent: {
          DEFAULT: '#F2A516',
          50: '#FFF8EA',
          100: '#FEEFD1',
          200: '#FDE0A6',
          300: '#FBCB72',
          400: '#F7B643',
          500: '#F2A516',
          600: '#D99543',
          700: '#B97A31',
          800: '#8F5E26',
          900: '#66421B'
        }
      }
    }
  },
  plugins: []
};
