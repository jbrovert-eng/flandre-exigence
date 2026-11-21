/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCF9',
          100: '#FBF9F5', // Fond principal
          200: '#F4EFE6', // Fond alternatif doux
          300: '#EAE4D9', // Bordures délicates
        },
        primary: {
          DEFAULT: '#1E3246', // Bleu nuit / pétrole profond
          light: '#2A4560',
          dark: '#121F2D',
        },
        accent: {
          DEFAULT: '#E5A91A', // Jaune moutarde chaleureux
          hover: '#C9900E',
          light: '#FEF8EC',
          dark: '#A57404',
        },
        sage: {
          DEFAULT: '#8FA395', // Vert sauge doux (Communes)
          light: '#F0F5F2',
          border: '#C8D8CE',
          dark: '#3F5E4B',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['Caveat', 'cursive'],
      },
      borderRadius: {
        'xl': '1.25rem',
        '2xl': '1.75rem',
      }
    },
  },
  plugins: [],
}
