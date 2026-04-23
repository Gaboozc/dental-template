/** @type {import('tailwindcss').Config} */
// Configuración de Tailwind CSS — paleta clínica limpia
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Colores personalizados del tema dental
      colors: {
        mint: {
          50:  '#f0faf8',
          100: '#d4f2ed',
          400: '#4ecdb8',
          500: '#2eb8a0',
          600: '#22967f',
        },
        navy: {
          700: '#1e4976',
          800: '#163a61',
          900: '#0f2d4f',
          950: '#0a1f38',
        },
        cloud: '#f8faff',
        slate: '#e8edf5',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(26,58,92,0.08)',
        'card-hover': '0 12px 40px rgba(26,58,92,0.14)',
        soft: '0 2px 12px rgba(26,58,92,0.06)',
      },
    },
  },
  plugins: [],
}
