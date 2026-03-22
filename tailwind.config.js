/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:   '#091525',
        navy2:  '#0E1D35',
        navy3:  '#132240',
        purple: '#6D28D9',
        purM:   '#7C3AED',
        purL:   '#8B5CF6',
        violet: '#4F46E5',
        gold:   '#F59E0B',
        goldL:  '#FCD34D',
        goldD:  '#D97706',
        cyan:   '#0891B2',
        cyanL:  '#22D3EE',
        teal:   '#059669',
        tealL:  '#34D399',
        g400:   '#94A3B8',
        g500:   '#64748B',
        g600:   '#475569',
        g700:   '#334155',
        g800:   '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
        'glow-purple': 'radial-gradient(circle, rgba(109,40,217,0.25) 0%, rgba(109,40,217,0.06) 50%, transparent 70%)',
        'glow-gold': 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 60%)',
      },
      backgroundSize: {
        'dot-30': '30px 30px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'flow': 'flow 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        flow: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}
