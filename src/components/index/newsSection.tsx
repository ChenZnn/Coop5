"use client";
import React, { useRef, useEffect } from "react";
import type { NextPage } from "next";
import Image from "next/image";

interface ImageItem {
  src: string;
  alt: string;
}

interface NewsSectionProps {
  images: ImageItem[];
  smallOverlayImage?: ImageItem; // Image optionnelle pour l'overlay en petit
}

const NewsSection: NextPage<NewsSectionProps> = ({
  images,
  smallOverlayImage,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = containerRef.current;
    if (!scrollContainer) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      scrollContainer.classList.add("cursor-grabbing");
      startX = e.pageX - scrollContainer.offsetLeft;
      scrollLeft = scrollContainer.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      scrollContainer.classList.remove("cursor-grabbing");
    };

    const handleMouseUp = () => {
      isDown = false;
      scrollContainer.classList.remove("cursor-grabbing");
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = (x - startX) * 2; // Vitesse de défilement
      scrollContainer.scrollLeft = scrollLeft - walk;
    };

    scrollContainer.addEventListener("mousedown", handleMouseDown);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);
    scrollContainer.addEventListener("mouseup", handleMouseUp);
    scrollContainer.addEventListener("mousemove", handleMouseMove);

    return () => {
      // Nettoyage des event listeners
      scrollContainer.removeEventListener("mousedown", handleMouseDown);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
      scrollContainer.removeEventListener("mouseup", handleMouseUp);
      scrollContainer.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollLeft = () => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({
      left: -800, // La largeur d'une image
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({
      left: 800, // La largeur d'une image
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div
        ref={containerRef}
        className="w-full relative h-[600px] overflow-x-auto flex-shrink-0 flex flex-row items-center justify-start gap-16 max-w-[1400px] cursor-grab select-none scrollbar-hide scroll-smooth lg:flex-row lg:gap-16 lg:justify-start lg:overflow-x-auto lg:max-w-[1400px] sm:flex-col sm:gap-4 sm:justify-center sm:overflow-hidden sm:max-w-full"
      >
        {images.map((image, index) => (
          <Image
            key={`slide-image-${index}`}
            className="self-stretch w-[800px] rounded-[9px] max-h-full flex-shrink-0 object-cover pointer-events-none"
            alt={image.alt}
            src={image.src}
            width={800}
            height={600}
            draggable={false}
          />
        ))}

        {smallOverlayImage && (
          <Image
            className="w-[166px] absolute m-0 top-[151px] left-[-127px] h-[294px] flex-shrink-0 object-cover z-40 pointer-events-none"
            alt={smallOverlayImage.alt}
            src={smallOverlayImage.src}
            width={166}
            height={294}
            draggable={false}
          />
        )}
      </div>

      {/* Navigation arrows */}
      <div className="w-full relative flex flex-row items-center justify-center py-16 gap-32">
        <img
          className="w-[50px] relative max-h-full object-contain cursor-pointer hover:opacity-80 transition-opacity"
          alt="Previous"
          src="/images/Arrow 1.png"
          onClick={scrollLeft}
        />
        <img
          className="w-[50px] relative max-h-full object-contain cursor-pointer hover:opacity-80 transition-opacity"
          alt="Next"
          src="/images/Arrow 2.png"
          onClick={scrollRight}
        />
      </div>
    </div>
  );
};

export default NewsSection;
