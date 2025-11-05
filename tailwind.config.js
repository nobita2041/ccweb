/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          pink: '#FFB6C1',
          'light-pink': '#FFE4E1',
          white: '#FFFFFF',
        },
        accent: {
          teal: '#20B2AA',
          'light-teal': '#7FFFD4',
        },
        neutral: {
          gray: '#F5F5F5',
          'dark-gray': '#666666',
        },
      },
      borderRadius: {
        'pill': '9999px',
      },
    },
  },
  plugins: [],
}
