/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 15% 98%)',
        accent: 'hsl(180 60% 45%)',
        primary: 'hsl(210 40% 35%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(210 15% 15%)',
        textSecondary: 'hsl(210 15% 45%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 15%, 0.08)',
        'lift': '0 8px 24px hsla(210, 15%, 15%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 300ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 300ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}