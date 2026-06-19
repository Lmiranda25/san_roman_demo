/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Paleta de marca Centro Médico San Román — azul (S) + teal (R),
        // tomada del logo. Se conservan las claves "green"/"blue" del diseño
        // base para no tocar cada componente: "green" = azul, "blue" = teal.
        brand: {
          green: '#1B5E8C',
          'green-dark': '#134A70',
          'green-light': '#3C7FAC',
          blue: '#2E8C99',
          'blue-dark': '#216872',
          'blue-light': '#4FB0BC',
          // Alias semánticos por si se quieren usar directamente
          azul: '#1B5E8C',
          'azul-dark': '#134A70',
          teal: '#2E8C99',
          'teal-dark': '#216872',
        },
        ink: '#173A52',
        mist: '#F1F6F8',
      },
      height: {
        18: '4.5rem',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(23, 58, 82, 0.18)',
        glow: '0 0 0 1px rgba(27,94,140,0.12), 0 18px 50px -15px rgba(46,140,153,0.40)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #1B5E8C 0%, #2E8C99 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(27,94,140,0.10) 0%, rgba(46,140,153,0.12) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'bubble-up': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.7' },
          '100%': { transform: 'translateY(-120px) scale(0.3)', opacity: '0' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
