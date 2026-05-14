"use client";
import { useRef, useState } from 'react';
import type { NextPage } from 'next';
import Image from 'next/image';

interface ContactLink {
  icon: string;
  text: string;
  href?: string;
}

interface GalleryImage {
  src: string;
  alt?: string;
}

interface EventSectionProps {
  title: string;
  description: string;  // La description est maintenant une chaîne
  contactLinks: ContactLink[];
  galleryImages: GalleryImage[];
}

const EventSection: NextPage<EventSectionProps> = ({
  title,
  description = '',  // Valeur par défaut vide pour éviter l'erreur
  contactLinks,
  galleryImages
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.clientX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const x = e.clientX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Vitesse du défilement
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };
  
  // Ajout des gestionnaires tactiles pour mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].clientX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const x = e.touches[0].clientX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };
  
  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full max-w-[1400px] relative flex flex-col items-start justify-start gap-8 px-4 sm:px-6 md:px-0 py-8 md:py-16">
      <div className="flex flex-col md:flex-row items-start justify-start gap-10 md:gap-16 lg:gap-64 w-full">
        <div className="flex flex-col items-start justify-start gap-4 w-full md:w-1/2 text-[#000000]">
          <div className="text-3xl sm:text-4xl font-medium">{title}</div>
          <div className="text-lg leading-8 text-[24px]">
            {/* Vérification pour éviter l'erreur de split */}
            {(description || '').split("\n").map((paragraph, index) => (
              <p key={index}>
                {paragraph}
                {index < (description || '').split("\n").length - 1 && <br />}
              </p>
            ))}
          </div>
        </div>
        <div className="flex flex-col w-full md:w-1/2 text-left md:text-right gap-4 text-[#000000] mt-8 md:mt-0">
          {contactLinks.map((link, index) => (
            <div key={index} className="flex items-center justify-start md:justify-end gap-2">
              <img className="w-6 order-first md:order-last" alt={link.text} src={link.icon} />
              <div className="text-lg underline">
                {link.href ? (
                  <a href={link.href}>{link.text}</a>
                ) : (
                  link.text
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Galerie d'images avec défilement horizontal au clic + glisser */}
      <div className="w-full -mx-4 px-4 md:mx-0 md:px-0 mt-4 md:mt-0">
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto cursor-grab select-none pb-4"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          {galleryImages.map((image, index) => (
            <img
              key={index}
              className="w-[80%] sm:w-[65%] md:w-1/2 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-xl object-cover flex-shrink-0 pointer-events-none"
              alt={image.alt || ""}
              src={image.src}
            />
          ))}
        </div>
      </div>

      <div className="text-sm text-center w-full italic text-gray-500">Faites défiler pour voir plus d'images</div>
    </div>
  );
};

export default EventSection;
