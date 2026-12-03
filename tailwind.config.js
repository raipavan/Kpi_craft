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
      },
      colors: {
        charcoal: '#334155',      // Primary (35%)
        logoYellow: '#FEDA15',    // Accent (25%)
        goldenYellow: '#FFB800',  // Hover & Gradient Accent
        slateGrey: '#334155',     // Secondary (20%)
        lightGrey: '#F3F4F6',     // Section Backgrounds (15%)
        bodyGrey: '#374151',      // Body text
      },
    },
  },
  plugins: [],
}
