// src/components/ressourcerieProduits/categoryFilter.tsx
"use client";
import type { NextPage } from 'next';
import { useState, useRef, useEffect } from 'react';

export interface CategoryFilterProps {
  categories?: string[];
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
  className?: string;
}

const CategoryFilter: NextPage<CategoryFilterProps> = ({
  categories = [],
  activeCategory = "All",
  onCategoryChange = () => {},
  className = ""
}) => {
  const [showFade, setShowFade] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Vérifier si on a besoin d'afficher l'indicateur de défilement
  useEffect(() => {
    const checkScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        setShowFade(scrollWidth > clientWidth);
      }
    };

    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [categories]); // Ajout de 'categories' comme dépendance pour recalculer quand les catégories changent

  return (
    <div className={`w-full relative mb-8 max-w-[1400px] text-[#1d1d1f] font-poppins ${className}`}>
      {/* Conteneur avec défilement horizontal uniquement sur mobile/tablette */}
      <div 
        ref={scrollContainerRef}
        className="w-full overflow-x-auto md:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-4 sm:px-6 md:px-0"
      >
        <div className="flex flex-row items-center flex-nowrap md:flex-wrap gap-2 sm:gap-3 md:gap-4 py-2 min-w-max md:min-w-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`rounded-[5px] flex flex-row items-center justify-center px-3 sm:px-4 md:px-6 lg:px-8 py-1 min-h-[40px] text-sm sm:text-base md:text-lg lg:text-[20px] transition-colors duration-200 ${
                category === activeCategory 
                ? "bg-[#0f9444] text-[#f5f5f5]" 
                : "bg-[#f5f5f5] text-[#1d1d1f] hover:bg-[#e0e0e0]"
              }`}
              aria-current={category === activeCategory ? "true" : "false"}
            >
              <span className="whitespace-nowrap">{category}</span>
            </button>
          ))}
        </div>
      </div>
      {showFade && (
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent md:hidden" />
      )}
    </div>
  );
};

export default CategoryFilter;
