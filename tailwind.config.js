/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jivo: {
          orange: '#FF6B35',
          'orange-hover': '#E85A24',
          pine: '#16221F',
          'pine-dark': '#0F1715',
          'pine-card': '#1D2E2A',
          cream: '#F8F6F1',
          'cream-soft': '#FAF8F5',
          'cream-card': '#FFFFFF',
          green: '#2F5F50',
          'green-light': '#3D7A67',
          border: '#D8D2C6',
          'border-light': '#EAE5DC',
        },
      },
      fontFamily: {
        display: ['Manrope', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        sans: ['IBM Plex Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      boxShadow: {
        'jivo-card': '0 4px 20px -2px rgba(22, 34, 31, 0.06), 0 2px 6px -1px rgba(22, 34, 31, 0.04)',
        'jivo-hover': '0 16px 36px -6px rgba(22, 34, 31, 0.12), 0 6px 14px -4px rgba(22, 34, 31, 0.05)',
        'pine-glass': '0 24px 60px -14px rgba(10, 18, 16, 0.65)',
        'orange-glow': '0 8px 24px -6px rgba(255, 107, 53, 0.4)',
      },
    },
  },
  plugins: [],
}
