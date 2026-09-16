/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        idol: {
          bg: '#0a0a0f',
          panel: '#13131c',
          pink: '#ff2d95',
          neon: '#39ff14',
          cyan: '#00e5ff',
          gold: '#ffd700',
          dim: '#2a2a3a'
        }
      },
      fontFamily: {
        cyber: ['"JetBrains Mono"', 'monospace'],
        cn: ['"Noto Sans SC"', 'sans-serif']
      },
      boxShadow: {
        'neon-pink': '0 0 20px rgba(255,45,149,0.5), 0 0 40px rgba(255,45,149,0.2)',
        'neon-green': '0 0 20px rgba(57,255,20,0.5), 0 0 40px rgba(57,255,20,0.2)'
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.85 }
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        }
      },
      animation: {
        flicker: 'flicker 2.5s infinite',
        scan: 'scan 3s linear infinite'
      }
    }
  },
  plugins: []
}
