/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bg: '#080c14',
        surface: '#0d1424',
        card: '#111827',
        border: '#1e2d45',
        accent: {
          cyan: '#00e5ff',
          blue: '#3b82f6',
          violet: '#8b5cf6',
        },
        text: {
          primary: '#f0f4ff',
          secondary: '#94a3b8',
          muted: '#4a5568',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,229,255,0.15), transparent)',
        'card-glow': 'linear-gradient(135deg, rgba(0,229,255,0.05) 0%, rgba(59,130,246,0.05) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'scan': 'scan 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 30px rgba(0,229,255,0.3)',
        'glow-blue': '0 0 30px rgba(59,130,246,0.3)',
        'glow-violet': '0 0 30px rgba(139,92,246,0.3)',
        'card': '0 4px 32px rgba(0,0,0,0.4)',
      }
    },
  },
  plugins: [],
}
