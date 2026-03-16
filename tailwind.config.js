/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx,css}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        candy: {
          bg: '#fdf2f8',
          cream: '#fff7ed',
          card: '#ffffff',
          border: '#fbcfe8',
          primary: '#ec4899',
          primaryHover: '#db2777',
          primaryLight: '#fce7f3',
          mint: '#a7f3d0',
          mintDark: '#059669',
          peach: '#fed7aa',
          peachDark: '#c2410c',
          lavender: '#e9d5ff',
          lavenderDark: '#7c3aed',
          ink: '#831555',
          inkMuted: '#9d174d',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(236 72 153 / 0.08), 0 1px 2px -1px rgb(236 72 153 / 0.06)',
        cardHover: '0 4px 14px -2px rgb(236 72 153 / 0.12), 0 2px 6px -2px rgb(236 72 153 / 0.08)',
        btn: '0 2px 8px rgb(236 72 153 / 0.25)',
        btnHover: '0 4px 14px rgb(236 72 153 / 0.35)',
      },
    },
  },
  plugins: [],
}
