// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

// tailwind.config.js
/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-blue': {
          DEFAULT: '#002D72', // Royal Blue
          dark: '#001F50',
        },
        'brand-yellow': {
          DEFAULT: '#FFD700', // Golden Yellow
          dark: '#E6C200',
        },
        'brand-gray': '#F3F4F6',
      },
    },
  },
  plugins: [],
};

export default config;

