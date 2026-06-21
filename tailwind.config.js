export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 10px 50px rgba(15, 23, 42, 0.2)',
      },
      colors: {
        surface: '#0f172a',
        surfaceSoft: '#14233b',
        surfaceLight: '#1e293b',
        accent: '#38bdf8',
        accentSoft: '#7dd3fc',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
