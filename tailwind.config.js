/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      colors: {
        base:    { 950:'#04050f', 900:'#080a18', 800:'#0d1024', 700:'#131630' },
        accent:  { DEFAULT:'#6366f1', light:'#818cf8', dark:'#4f46e5' },
        profit:  { DEFAULT:'#10d48e', dim:'rgba(16,212,142,0.12)' },
        loss:    { DEFAULT:'#f4627a', dim:'rgba(244,98,122,0.12)' },
        warn:    { DEFAULT:'#f59e0b', dim:'rgba(245,158,11,0.12)' },
        surface: { 1:'#0f1225', 2:'#141830', 3:'#1a1f3a', 4:'#1f2542' },
      },
      boxShadow: {
        card:  '0 1px 3px rgba(0,0,0,0.4),0 0 0 1px rgba(255,255,255,0.04)',
        glow:  '0 0 40px rgba(99,102,241,0.15)',
      },
      keyframes: {
        fadeIn:  { from:{ opacity:0 },            to:{ opacity:1 } },
        slideUp: { from:{ opacity:0, transform:'translateY(16px)' }, to:{ opacity:1, transform:'translateY(0)' } },
      },
      animation: {
        'fade-in':  'fadeIn  0.35s ease forwards',
        'slide-up': 'slideUp 0.35s ease forwards',
        'spin-slow':'spin 12s linear infinite',
      },
    },
  },
  plugins: [],
}
