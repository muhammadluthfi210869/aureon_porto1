/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          base: '#121212', // Deep Charcoal - NEVER #000000
          text: '#E3DAC9', // Warm Bone/Paper - NEVER #FFFFFF
          muted: '#8C8882', // Muted Stone
          accent: '#8A6D3B', // Deep Antique Gold
          lighter: '#1A1A1A', // Slightly lighter charcoal for Authority section
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.02em',
      },
      spacing: {
        'mobile-gap': '80px',
        'desktop-gap': '180px',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to top, #121212 0%, transparent 100%)',
      }
    },
  },
  plugins: [],
}
