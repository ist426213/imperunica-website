/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#CF3535',
        'primary-dark': '#802428',
        background: '#F7F7F7',
        foreground: '#111111',
        muted: '#666666',
        border: '#E6E6E6',
        card: '#FFFFFF',
        'card-hover': '#FAFAFA',
        success: '#16A34A',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}