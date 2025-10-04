/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3.9%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 84%, 60%)',
        accent: 'hsl(340, 82%, 52%)',
        border: 'hsl(240, 4%, 16%)',
        primary: 'hsl(262, 83%, 58%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 5%, 8%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(240, 5%, 64.9%)',
        'primary-hover': 'hsl(262, 83%, 52%)',
        'surface-elevated': 'hsl(240, 5%, 12%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 3%, 0.12)',
        'glow': '0 0 24px hsla(262, 83%, 58%, 0.3)',
        'card-hover': '0 12px 32px hsla(240, 10%, 3%, 0.18)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms ease-in',
        'scale-in': 'scaleIn 150ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 24px hsla(262, 83%, 58%, 0.3)' },
          '50%': { boxShadow: '0 0 36px hsla(262, 83%, 58%, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}