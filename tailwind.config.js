/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#fff8f5',
        'dark-brown': '#110402',
        'light-brown': '#f7ece5',
        'tan': '#b37a55',
        'grey-brown': '#5f5e5b',
        'text-dark': '#201a17',
        'text-light': '#4f4441',
        'border-color': '#d3c3be',
        'bg-light': '#fdf1eb',
        'bg-accent': '#f2e6e0',
      },
      fontFamily: {
        'serif': ['EB Garamond', 'serif'],
        'sans': ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        'heading-1': ['64px', { lineHeight: '70.4px', letterSpacing: '-1.28px' }],
        'heading-2': ['48px', { lineHeight: '52.8px' }],
        'heading-3': ['32px', { lineHeight: '41.6px' }],
        'body': ['16px', { lineHeight: '24px' }],
      },
      spacing: {
        '120': '120px',
        '64': '64px',
      },
    },
  },
  plugins: [],
}
