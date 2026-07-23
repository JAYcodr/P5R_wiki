import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // P5R 主色
        'p5-red': '#E60012',
        'p5-red-dark': '#B8000E',
        'p5-red-light': '#FF1A2C',
        // 暗色系
        'p5-black': '#0D0D0D',
        'p5-dark': '#1A1A1A',
        'p5-darker': '#141414',
        'p5-gray': '#2A2A2A',
        'p5-gray-light': '#3A3A3A',
        // 点缀色
        'p5-gold': '#FFD700',
        'p5-gold-dark': '#CCB000',
        'p5-white': '#FFFFFF',
        'p5-white-dark': '#F0F0F0',
        // 功能色
        'p5-green': '#00FF41',
        'p5-blue': '#4FC3F7',
        'p5-purple': '#CE93D8',
        'p5-orange': '#FFB74D',
      },
      fontFamily: {
        'heading': ['Orbitron', 'sans-serif'],
        'body': ['Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #E60012, 0 0 10px #E60012' },
          '100%': { boxShadow: '0 0 10px #E60012, 0 0 20px #E60012, 0 0 30px #E60012' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backgroundImage: {
        'p5-gradient': 'linear-gradient(135deg, #E60012 0%, #0D0D0D 100%)',
        'p5-gradient-dark': 'linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 100%)',
        'p5-gradient-card': 'linear-gradient(135deg, rgba(230,0,18,0.1) 0%, rgba(13,13,13,0.9) 100%)',
      },
      boxShadow: {
        'p5': '0 0 15px rgba(230, 0, 18, 0.3)',
        'p5-strong': '0 0 30px rgba(230, 0, 18, 0.5)',
        'p5-gold': '0 0 15px rgba(255, 215, 0, 0.3)',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}

export default config
