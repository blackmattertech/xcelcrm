/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Figma Design Tokens
        'figma-red': '#f92041',
        'figma-black-50': '#F2F2F2',
        'figma-black-100': '#E5E5E5',
        'figma-black-500': '#808080',
        'figma-black-700': '#4D4D4D',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'sf-pro': ['SF Pro Display', 'system-ui', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
        'talina': ['Talina', 'sans-serif'],
      },
      boxShadow: {
        'figma-blue': '0px_4px_200px_0px_rgba(46,99,234,0.1)',
      },
    },
  },
  plugins: [],
}
