/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-stack)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-sundry)', 'Impact', 'sans-serif'],
        serif: ['var(--font-reckless)', 'Georgia', 'serif'],
        index: ['var(--font-sundry)', 'Impact', 'sans-serif'],
      },
      colors: {
        ink: {
          900: '#0a1105',
          700: '#25301f',
          500: '#5f6b58',
          400: '#7d8775',
        },
        paper: {
          DEFAULT: '#f7f7f0',
          2: '#efeee2',
          3: '#e4e3d4',
        },
        line: {
          DEFAULT: '#ddddcd',
          strong: '#c5c6b2',
        },
        signal: {
          DEFAULT: '#66c974',
          deep: '#47b45a',
          wash: 'rgba(102, 201, 116, 0.18)',
        },
        mandelo: {
          cream: '#f7f7f0',
          white: '#fffff9',
          ink: '#0a1105',
          green: '#66c974',
          pink: '#fa9cf9',
          orange: '#ed752f',
          ivory: '#faf9f2',
          soft: '#e8e8db',
          forest: '#0d2413',
          moss: '#d7d8c6',
        },
      },
      maxWidth: {
        measure: '82rem',
        prose: '44rem',
      },
      borderRadius: {
        mk: '14px',
        'mk-lg': '24px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
