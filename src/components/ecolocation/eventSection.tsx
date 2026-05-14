"use client";
import { useRef, useState } from "react";
import type { NextPage } from 'next';

interface Image {
  src: string;
  alt: string;
}

interface EventSectionProps {
  title: string;
  description: string;
  subtitle: string;  // Changement de 'additionalInfo' à 'subtitle'
  mainImage: Image;
  galleryImages: Image[];
  basePath?: string;  // Chemin de base pour les images
}

const EventSection: NextPage<EventSectionProps> = ({
  title,
  description,
  subtitle,
  mainImage,
  galleryImages,
  basePath = ""
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const walk = (e.clientX - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const walk = (e.touches[0].clientX - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const imagePairs = () => {
    const pairs = [];
    for (let i = 0; i < galleryImages.length; i += 2) {
      if (i + 1 < galleryImages.length) {
        pairs.push([galleryImages[i], galleryImages[i + 1]]);
      } else {
        pairs.push([galleryImages[i]]);
      }
    }
    return pairs;
  };

  return (
    <div className="w-full relative flex flex-col items-start justify-start py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-0 gap-4 sm:gap-6 md:gap-8 max-w-[1400px] text-left text-2xl sm:text-3xl md:text-4xl text-black font-poppins">
      {/* Titre et description */}
      <div className="w-full flex flex-col md:flex-row items-start justify-between gap-6 md:gap-0">
        <div className="w-full md:w-[50%] md:pr-6 lg:pr-[127px] flex flex-col items-start justify-start gap-1 md:gap-2">
          <h2 className="text-[30px] sm:text-[36px] md:text-[48px] font-medium leading-[36px] sm:leading-[42px] md:leading-[48px]">{title}</h2>
          <p className="text-[18px] sm:text-[20px] md:text-[24px] leading-[26px] sm:leading-[30px] md:leading-[34px] font-poppins text-black text-left">
            {description}
          </p>
        </div>
        
        {/* Sous-titre (Information additionnelle) */}
        <p className="w-full md:w-[50%] md:pl-6 lg:pl-[127px] text-[12px] sm:text-[13px] md:text-[14px] leading-[18px] md:leading-[20px] mt-4 md:mt-0">
          {subtitle}
        </p>
      </div>

      {/* Galerie d'images avec défilement horizontal */}
      <div
        ref={scrollContainerRef}
        className="w-full h-auto overflow-x-auto flex items-end gap-2 sm:gap-3 md:gap-4 cursor-grab active:cursor-grabbing select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUpOrLeave}
      >
        {/* Image principale */}
        <img
          className="h-[240px] sm:h-[350px] md:h-[450px] lg:h-[535px] w-auto flex-shrink-0 rounded-lg sm:rounded-xl object-cover pointer-events-none"
          alt={mainImage.alt}
          src={`${basePath}${mainImage.src}`}
        />

        {/* Colonnes d'images */}
        {imagePairs().map((pair, index) => (
          <div
            key={index}
            className="flex-shrink-0 flex flex-col justify-between gap-2 sm:gap-3 md:gap-4"
          >
            <img
              className="w-[110px] h-[110px] sm:w-[170px] sm:h-[170px] md:w-[220px] md:h-[220px] lg:w-[259.5px] lg:h-[259.5px] object-cover rounded-lg sm:rounded-xl pointer-events-none"
              alt={pair[0].alt}
              src={`${basePath}${pair[0].src}`}
            />
            {pair.length > 1 && (
              <img
                className="w-[110px] h-[110px] sm:w-[170px] sm:h-[170px] md:w-[220px] md:h-[220px] lg:w-[259.5px] lg:h-[259.5px] object-cover rounded-lg sm:rounded-xl pointer-events-none"
                alt={pair[1].alt}
                src={`${basePath}${pair[1].src}`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventSection;
