/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Themeable — point to CSS variables so dark/light overrides work
        navy:   'var(--navy)',
        navy2:  'var(--navy2)',
        navy3:  'var(--navy3)',
        g400:   'var(--g400)',
        g500:   'var(--g500)',
        g600:   'var(--g600)',
        g700:   'var(--g700)',
        g800:   'var(--g800)',
        // Static accent colors
        purple: '#6D28D9',
        purM:   '#7C3AED',
        purL:   '#8B5CF6',
        violet: '#4F46E5',
        gold:   '#00A1DF', // Redefined gold class to MuleSoft Blue for easy transition
        goldL:  '#33B4E5',
        goldD:  '#007EA6',
        cyan:   '#0891B2',
        cyanL:  '#22D3EE',
        teal:   '#059669',
        tealL:  '#34D399',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'dot-grid': 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
        'glow-purple': 'radial-gradient(circle, rgba(109,40,217,0.25) 0%, rgba(109,40,217,0.06) 50%, transparent 70%)',
        'glow-gold': 'radial-gradient(circle, rgba(0,161,223,0.15) 0%, transparent 60%)', // Updated to blue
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
      boxShadow: {
        'glow-purple': 'var(--glow-purple)',
        'glow-cyan':   'var(--glow-cyan)',
        'glow-gold':   'var(--glow-gold)',
        'card':        'var(--shadow-card)',
        'elevated':    'var(--shadow-elevated)',
      },
    },
  },
  plugins: [],
}
