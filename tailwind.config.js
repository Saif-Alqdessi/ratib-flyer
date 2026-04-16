/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal:       '#57a4a1',
          'teal-dark': '#40807d',
          'teal-light': '#e6f2f2',
          orange:     '#f28f7a',
          gold:       '#c8922a',
        },
        dash: {
          bg:       '#0f1923',
          panel:    '#1a2535',
          card:     '#202d3e',
          input:    '#151f2e',
          border:   '#2e3f56',
          primary:  '#e8edf3',
          secondary:'#8a9bb0',
          muted:    '#4a5c72',
        },
      },
      fontFamily: {
        madani: ['MadaniArabic', 'sans-serif'],
        cairo: ['MadaniArabic', 'sans-serif'], // Redirect cairo to madani temporarily
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.35)',
        glow: '0 0 0 3px rgba(87,164,161,0.35)',
      },
      borderRadius: {
        card: '16px',
        input: '10px',
      },
    },
  },
  plugins: [],
}
