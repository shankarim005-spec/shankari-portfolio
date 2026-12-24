/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        amethyst: {
          DEFAULT: '#3B0A6B',
          deep: '#1F043B',
          mid: '#5B1A9E',
          glow: '#8B3DFF',
          bright: '#B16EFF',
        },
        cyanx: {
          DEFAULT: '#00E5FF',
          dim: '#0099B8',
          soft: '#7AF2FF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'cyan-glow': '0 0 24px rgba(0, 229, 255, 0.35), 0 0 60px rgba(0, 229, 255, 0.12)',
        'amethyst-glow': '0 0 32px rgba(139, 61, 255, 0.38), 0 0 70px rgba(59, 10, 107, 0.45)',
        'card-glow': '0 12px 48px rgba(0, 0, 0, 0.65), 0 0 32px rgba(139, 61, 255, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
