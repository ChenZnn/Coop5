"use client";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHero from "@/components/sectionHero";
import CategoryFilter from "@/components/ressourcerieProduits/categoryFilter";
// Importez le type GalleryItem avec le composant
import ImageGallery, {
  GalleryItem,
} from "@/components/ressourcerieProduits/imageGallery";
import PaginationContainer from "@/components/ressourcerieProduits/paginationContainer";
import { useState, useEffect } from "react";

const Home = () => {
  // Maintenant TypeScript reconnaît le type GalleryItem
  const [products, setProducts] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  // Catégories disponibles - définies une seule fois
  const categories = [
    "All",
    "CD",
    "DVD",
    "Vinyls",
    "Livres",
    "Jouets",
    "Bijoux",
    "Puériculture",
    "Sport",
    "Animalerie",
  ];

  useEffect(() => {
    setTimeout(() => {
      // Correction des URLs d'images - suppression de la parenthèse fermante
      const mockProducts: GalleryItem[] = [
        {
          id: 1,
          name: "Produit A",
          description: "Une solution innovante pour améliorer l'efficacité.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 2,
          name: "Produit B",
          description: "Une application mobile pour le suivi des dépenses.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 3,
          name: "Produit C",
          description:
            "Un outil de collaboration en ligne pour les équipes distantes.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 4,
          name: "Produit D",
          description:
            "Une plateforme d'analyse de données pour les entreprises.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 5,
          name: "Produit E",
          description:
            "Une plateforme d'apprentissage en ligne pour les professionnels.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 6,
          name: "Produit F",
          description: "Un service de gestion de contenu pour sites web.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 7,
          name: "Produit G",
          description: "Une solution de paiement en ligne sécurisée.",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
        {
          id: 8,
          name: "Produit H",
          description: "Un système de gestion de relation client (CRM).",
          imageSrc: "https://via.placeholder.com/250", // Parenthèse fermante supprimée
        },
      ];

      setProducts(mockProducts);
      setLoading(false);
    }, 1500);
  }, []);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };
  // Les catégories disponibles

  return (
    <div className="bg-white">
      <Navbar />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SectionHero
          title="Ressourcerie : nos derniers arrivages"
          description="Explorez nos nouvelles trouvailles : mobilier, accessoires et objets uniques, prêts à trouver une nouvelle vie !"
        />
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          className="mt-8"
        />
      </div>

      <div className="mx-auto">
        <ImageGallery
          items={products}
          loading={loading}
          maxItems={20}
          sectionTitle="Nos produits"
          emptyMessage={`Aucun produit trouvé dans la catégorie "${activeCategory}"`}
          className="py-4"
        />
      </div>

      {!loading && products.length > 0 && (
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 mb-12">
          <PaginationContainer />
        </div>
      )}

      <div className="w-full relative border-t border-[#1d1d1f] box-border h-[1px]" />
      <Footer />
    </div>
  );
};

export default Home;
