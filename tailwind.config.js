/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#FAF7F2',
        linen:  '#F0EAE0',
        blush:  '#E8D5C8',
        petal:  '#D4A896',
        rose:   '#B8745A',
        bark:   '#6B4A3A',
        moss:   '#7A8C6E',
        fog:    '#A09890',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif:   ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

