// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [require('daisyui')],
// }
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,tsx,ts}'],
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#b2d8d8',
          200: '#66b2b2',
          // 300: '#66b2b2', you can skip some colors like this or not even commnet them
          400: '#e5e5e5',
          500: '#008080',
          700: '#66b2b2',
          900: '#004c4c',
          1000: '#f0a76a',
          red: '#ff0000',
          whitegrey: '#AAAAAA',
          footer:'#1E201E',

          ADCONNECTRED: '#A50021'

        }
      },
      fontFamily: {
        'poppins': ['Poppins'],
        "lemon": ["Lemon"]
     },
     animation: {
      'spin-slow': 'spin 5s linear infinite',
      scale: 'scale 3s ease-in-out infinite',
    },
    keyframes: {
      scale: {
        '0%, 100%': { transform: 'scale(1)' },
        '50%': { transform: 'scale(1.2)' },
      },
    },
    }
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light']
  }
}

