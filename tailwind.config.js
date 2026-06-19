/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'sans-serif',
        ],
      },
      colors: {
        surface: '#f5f5f5',
        muted: '#8e8e93',
        tag: {
          sports: '#f97316',
        },
      },
      maxWidth: {
        phone: '430px',
      },
    },
  },
  plugins: [],
}
