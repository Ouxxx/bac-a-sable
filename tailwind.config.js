/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /** Bouton principal (ex. Valider) — réutilisable dans toute l'app */
        button: {
          primary: {
            DEFAULT: '#0f172a', // slate-900
            hover: '#334155', // slate-700
            foreground: '#ffffff',
          },
          /** Bouton secondaire / annulation (ex. Annuler) */
          secondary: {
            border: '#cbd5e1', // slate-300
            foreground: '#1e293b', // slate-800
            hover: '#f1f5f9', // slate-100
          },
        },
      },
    },
  },
  plugins: [],
}

