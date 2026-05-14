

import { useEffect, useRef, useState } from 'react';
import type { NextPage } from 'next';
import Image from "next/image";

interface CarouselEpicerieLocalProps {
  mainImage?: string;
  gridImages?: string[];
  fieldImage?: string;
}

const CarouselEpicerieLocal: NextPage<CarouselEpicerieLocalProps> = ({ 
  mainImage = "image.png",
  gridImages = ["image.png", "image.png", "image.png", "image.png", "image.png", "image.png", "image.png"],
  fieldImage = "image-champ.png"
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // On commence avec la carte, puis on groupe les images par 4 dans des slides
  const imagesPerGrid = 4;
  const gridSlidesCount = Math.ceil(gridImages.length / imagesPerGrid);
  const totalSlides = 1 + gridSlidesCount + 1; // 1 (carte) + grilles d'images + 1 (image du champ)

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.clientX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.clientX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Ajustement de la sensibilité
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].clientX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const x = e.touches[0].clientX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Ajustement de la sensibilité
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollToSlide = (index: number) => {
    const targetSlide = Math.max(0, Math.min(index, totalSlides - 1));
    
    if (scrollContainerRef.current) {
      const containerWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({
        left: targetSlide * 800, // Retour à la largeur fixe pour correspondre au CSS
        behavior: 'smooth'
      });
    }
    setCurrentSlide(targetSlide);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    
    const handleScroll = () => {
      if (container) {
        const slideWidth = container.offsetWidth;
        const newSlide = Math.round(container.scrollLeft / slideWidth);
        setCurrentSlide(newSlide);
      }
    };

    container?.addEventListener('scroll', handleScroll);
    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollLeft = () => {
    scrollToSlide(currentSlide - 1);
  };

  const handleScrollRight = () => {
    scrollToSlide(currentSlide + 1);
  };

  const isPrevDisabled = currentSlide === 0;
  const isNextDisabled = currentSlide === totalSlides - 1;

  // Créer les slides de grilles d'images
  const renderGridSlides = () => {
    const slides = [];
    
    // Pour chaque groupe de 4 images, créer un slide de grille
    for (let i = 0; i < gridSlidesCount; i++) {
      const startIdx = i * imagesPerGrid;
      const endIdx = Math.min(startIdx + imagesPerGrid, gridImages.length);
      const currentGridImages = gridImages.slice(startIdx, endIdx);
      
      // Ajouter un slide de grille
      slides.push(
        <div key={`grid-${i}`} className="flex-shrink-0 w-[800px] min-h-[800px]">
          <div className={`h-full grid gap-4 ${
            // Adapter le layout de la grille en fonction du nombre d'images
            currentGridImages.length === 1 ? 'grid-cols-1 grid-rows-1' :
            currentGridImages.length === 2 ? 'grid-cols-2 grid-rows-1' :
            currentGridImages.length === 3 ? 'grid-cols-2 grid-rows-2 grid-template-areas' :
            'grid-cols-2 grid-rows-2'
          }`}
          style={
            currentGridImages.length === 3 
            ? { 
                gridTemplateAreas: '"a b" "a c"',
              } 
            : {}
          }>
            {currentGridImages.map((img, index) => (
              <Image 
                key={index}
                className={`w-full h-full rounded-[12px] overflow-hidden object-cover pointer-events-none ${
                  currentGridImages.length === 3 && index === 0 ? 'row-span-2' : ''
                }`}
                style={
                  currentGridImages.length === 3 && index === 0 
                  ? { gridArea: 'a' } 
                  : currentGridImages.length === 3 && index === 1 
                  ? { gridArea: 'b' } 
                  : currentGridImages.length === 3 && index === 2 
                  ? { gridArea: 'c' } 
                  : {}
                }
                width={392} 
                height={392} 
                alt={`Image grid ${startIdx + index + 1}`} 
                src={img} 
              />
            ))}
          </div>
        </div>
      );
    }
    
    return slides;
  };

  return (
    <div className="w-full relative bg-white flex flex-col items-start justify-start h-auto">
      {/* Container principal avec scroll horizontal */}
      <div className="self-stretch relative h-auto">
        <div 
          ref={scrollContainerRef}
          className="carousel-container w-full h-auto flex snap-x snap-mandatory overflow-x-auto scroll-smooth max-w-full pb-8 gap-4"
          style={{ 
    scrollbarWidth: 'none',
    WebkitOverflowScrolling: 'touch',
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none', // Empêche le comportement de défilement par défaut
    scrollSnapType: 'x mandatory',
    scrollPadding: '0 1rem',
    scrollSnapStop: 'always',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    overflowX: 'auto',
    msOverflowStyle: 'none' // Correction de la syntaxe
  }}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Iframe pour la carte (premier slide) */}
          <div className="flex-shrink-0 w-[800px] min-h-[800px] snap-center flex-none mr-4" style={{ width: '800px', flexShrink: 0 }}>
            <iframe 
              className="rounded-[12px] w-full h-full overflow-hidden object-cover"
              src="https://framacarte.org/fr/map/les-producteurs-de-la-coop-5-pour-100_116049?scaleControl=false&miniMap=false&scrollWheelZoom=true&zoomControl=true&allowEdit=false&moreControl=true&searchControl=false&tilelayersControl=false&embedControl=false&datalayersControl=expanded&onLoadPanel=none&captionBar=false&fullscreenControl=true&editinosmControl=false&measureControl=false&locateControl=false#8/49.189/-0.396"
              allowFullScreen
            />
          </div>
          
          {/* Slides de grilles d'images (groupées par 4 max) */}
          {renderGridSlides()}
          
          {/* Image du champ (dernier slide) */}
          <div className="flex-shrink-0 w-[800px] min-h-[800px] snap-center flex-none mr-4" style={{ width: '800px', flexShrink: 0 }}>
            <Image 
              className="rounded-[12px] w-full h-full overflow-hidden object-cover pointer-events-none"
              width={800} 
              height={800} 
              alt="Image d'un champ" 
              src={fieldImage} 
            />
          </div>
        </div>
      </div>
      
      
      {/* Flèches de navigation fonctionnelles */}
      <div className="self-stretch flex flex-row items-center justify-center py-8 px-0 gap-32">
        <button 
          onClick={handleScrollLeft}
          className={`focus:outline-none transition-opacity duration-300 ${
            isPrevDisabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
          }`}
          disabled={isPrevDisabled}
          aria-label="Image précédente"
        >
          <div className="w-[50px] h-[48px] flex flex-col items-center justify-center">
            <Image 
              className="w-[50px] relative max-h-full object-contain pointer-events-none"
              width={50} 
              height={30} 
              alt="Flèche précédente" 
              src="/images/Arrow 1.png" 
            />
          </div>
        </button>
        
        <button 
          onClick={handleScrollRight}
          className={`focus:outline-none transition-opacity duration-300 ${
            isNextDisabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
          }`}
          disabled={isNextDisabled}
          aria-label="Image suivante"
        >
          <div className="w-[50px] relative max-h-full pointer-events-none">
            <Image 
              className="w-[50px] relative max-h-full"
              width={50} 
              height={30} 
              alt="Flèche suivante" 
              src="/images/Arrow 2.png" 
            />
          </div>
        </button>
      </div>
    </div>
  );
};

export default CarouselEpicerieLocal;

