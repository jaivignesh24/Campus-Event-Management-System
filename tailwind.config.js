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
          DEFAULT: '#6d28d9', // Vivid Purple
          dark: '#4c1d95',
          light: '#8b5cf6',
        },
        secondary: {
          DEFAULT: '#1e40af', // Deep Blue
          dark: '#1e3a8a',
          light: '#3b82f6',
        },
        accent: {
          DEFAULT: '#f472b6', // Pink accent
          neon: '#00f2ff', // Cyan Neon
        },
        dark: {
          bg: '#0f172a', // Slate 900
          card: 'rgba(30, 41, 59, 0.7)', // Translucent
          border: 'rgba(255, 255, 255, 0.1)',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
        'neon-gradient': 'linear-gradient(135deg, #6d28d9 0%, #1e40af 100%)',
      },
      boxShadow: {
        'neon': '0 0 15px rgba(109, 40, 217, 0.5)',
        'neon-cyan': '0 0 15px rgba(0, 242, 255, 0.5)',
      }
    },
  },
  plugins: [],
}
