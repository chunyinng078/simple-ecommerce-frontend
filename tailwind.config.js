/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      animation: {
        'spin': 'spin 1s linear infinite',
      },
      boxShadow: {
        'outline': '0 0 0 3px rgba(60, 150, 220, 0.5)',
      },
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
}

