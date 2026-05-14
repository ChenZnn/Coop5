import { useState, useEffect } from 'react';
import type { NextPage } from 'next';
import Image from 'next/image';

// Interface exportée pour les éléments de la galerie
export interface GalleryItem {
  id: string | number;
  name: string;
  description: string;
  imageSrc?: string;
}

// Props du composant - également exportées
export interface ImageGalleryProps {
  items?: GalleryItem[];
  maxItems?: number;
  loading?: boolean;
  sectionTitle?: string;
  emptyMessage?: string;
  className?: string;
}

const ImageGallery = ({
  items = [],
  maxItems = 20,
  loading = false,
  sectionTitle,
  emptyMessage = "Aucun produit trouvé",
  className = "",
}: ImageGalleryProps) => {
  const [displayedItems, setDisplayedItems] = useState<GalleryItem[]>([]);

  // Mise à jour des éléments à afficher lorsque les props changent
  useEffect(() => {
    if (items && items.length) {
      setDisplayedItems(items.slice(0, maxItems));
    } else {
      setDisplayedItems([]);
    }
  }, [items, maxItems]);

  // Calcul du placeholder pour les items manquants (chargement)
  const skeletonItems: GalleryItem[] = loading 
    ? Array.from({ length: 8 }, (_, i) => ({ 
        id: `skeleton-${i}`, 
        name: '', 
        description: '',
        imageSrc: undefined
      }))
    : [];

  // Utilise les items de chargement si loading=true, sinon les vrais items
  const itemsToRender = loading ? skeletonItems : displayedItems;

  return (
    <div className={`w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 ${className}`}>
      {/* Titre optionnel du composant */}
      {sectionTitle && (
        <h2 className="text-2xl font-semibold mb-6">{sectionTitle}</h2>
      )}

      {/* Galerie d'images */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
        {itemsToRender.length > 0 ? (
          itemsToRender.map((item) => (
            <div 
              key={item.id} 
              className={`flex flex-col items-start justify-start ${loading ? 'animate-pulse' : ''}`}
            >
              {/* Image ou placeholder */}
              <div className="relative w-full aspect-square bg-gray-200 mb-2 overflow-hidden">
                {!loading && item.imageSrc && (
                  <Image
                    src={item.imageSrc}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform hover:scale-105"
                  />
                )}
              </div>
              
              {/* Texte ou placeholder */}
              <div className="w-full">
                {loading ? (
                  <>
                    <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl leading-tight font-medium truncate">{item.name}</h3>
                    <p className="text-sm text-gray-700 line-clamp-2">{item.description}</p>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          // Message quand il n'y a pas d'éléments
          <div className="col-span-full py-12 text-center text-gray-500">
            {emptyMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGallery;
