// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',  // Assurez-vous que Tailwind analyse toutes les pages
    './components/**/*.{js,ts,jsx,tsx}',  // Assurez-vous que Tailwind analyse tous les composants
    "./app/**/*.{js,ts,jsx,tsx}", // Vérifie tout dans le dossier app/ (Next.js 13+)
    "./src/**/*.{js,ts,jsx,tsx}", // Correspond à tous les fichiers déplacés sous src/
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
