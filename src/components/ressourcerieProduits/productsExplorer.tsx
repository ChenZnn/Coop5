"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/api";
import { mediaUrl } from "@/lib/api";
import CategoryFilter from "./categoryFilter";
import ImageGallery, { GalleryItem } from "./imageGallery";

const FALLBACK_IMAGE = "/images/ressourcerie/Collection-Image.png";
export const ALL_CATEGORIES_LABEL = "Tous";

export interface ProductsExplorerProps {
  products: Product[];
  categories: string[];
}

const ProductsExplorer = ({ products, categories }: ProductsExplorerProps) => {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES_LABEL);

  const filteredProducts = useMemo(() => {
    if (activeCategory === ALL_CATEGORIES_LABEL) {
      return products;
    }

    return products.filter(
      (product) => product.category?.name === activeCategory
    );
  }, [products, activeCategory]);

  const galleryItems: GalleryItem[] = filteredProducts.map((product, index) => ({
    id: index,
    name: product.name,
    description: product.description ?? "",
    imageSrc: mediaUrl(product.image?.url) || FALLBACK_IMAGE,
  }));

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          className="mt-8"
        />
      </div>

      <div className="mx-auto">
        <ImageGallery
          items={galleryItems}
          maxItems={galleryItems.length}
          sectionTitle="Nos produits"
          emptyMessage={`Aucun produit trouvé dans la catégorie "${activeCategory}"`}
          className="py-4"
        />
      </div>
    </>
  );
};

export default ProductsExplorer;
