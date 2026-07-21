/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05070d',
          900: '#0a0e1a',
          800: '#0f1424',
          700: '#161c30'
        },
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed'
        },
        cyanx: {
          400: '#22d3ee',
          500: '#0ea5e9'
        },
        rose: {
          400: '#fb7185',
          500: '#f43f5e'
        }
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(139, 92, 246, 0.5)',
        'glow-cyan': '0 0 60px -15px rgba(34, 211, 238, 0.5)',
        'glow-rose': '0 0 60px -15px rgba(244, 63, 94, 0.5)'
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '50%': { transform: 'translateX(0)' },
          '75%': { transform: 'translateX(10px)' }
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' }
        }
      },
      animation: {
        shake: 'shake 0.6s ease-in-out',
        'pulse-ring': 'pulse-ring 2.5s cubic-bezier(0.2,0.6,0.4,1) infinite'
      }
    }
  },
  plugins: []
}
