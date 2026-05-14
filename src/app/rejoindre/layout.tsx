import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google'; // Google fonts via next/font/google
import './globals.css'; // Global CSS file

// Font configurations
const poppins = Poppins({
  subsets: ["latin"], // Sous-ensembles nécessaires
  weight: ["400", "500", "700"], // Poids de la police (normal, semi-bold, bold)
  style: ["normal", "italic"], // Options de style (normal et italique)
  variable: "--font-poppins", // Variable CSS personnalisée
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Métadonnées pour la page globale
export const metadata: Metadata = {
  title: 'Coop',
  description: 'Coop - Une équipe engagée',
};

// Root layout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}