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
        sans: ['var(--font-jakarta)', 'sans-serif'],
        display: ['var(--font-bricolage)', 'sans-serif'],
        serif: ['var(--font-instrument)', 'serif'],
        index: ['var(--font-digikit)', 'sans-serif'],
      },
      colors: {
        ink: {
          900: '#1E2733',
          700: '#334155',
          500: '#5B6B80',
          400: '#667285',
        },
        paper: {
          DEFAULT: '#FFFFFF',
          2: '#F7F8FA',
          3: '#EEF1F5',
        },
        line: {
          DEFAULT: '#E3E7ED',
          strong: '#C9D1DB',
        },
        signal: {
          DEFAULT: '#FEDA15',
          deep: '#FFB800',
        },
      },
      maxWidth: {
        measure: '68rem',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
