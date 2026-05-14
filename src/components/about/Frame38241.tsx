"use client";
import type { NextPage } from 'next';
import Image from 'next/image';

interface ImageItem {
  src: string;
  alt: string;
}

interface ImageGalleryProps {
  leftImage: ImageItem;
  rightImages: [ImageItem, ImageItem]; // Exactement deux images pour la colonne de droite
  className?: string;
}

const ImageGallery: NextPage<ImageGalleryProps> = ({
  leftImage,
  rightImages,
  className = ""
}) => {
  return (
    <div className={`w-full relative bg-white overflow-hidden flex flex-col md:flex-row items-start justify-start py-16 px-0 gap-4 ${className}`}>
      {/* Image principale à gauche */}
      <div className="w-full md:flex-[0.9711] relative">
        <img
          className="rounded-[9px] w-full h-[400px] md:h-[800px] object-cover"
          alt={leftImage.alt}
          src={leftImage.src}
        />
      </div>

      {/* Colonne de droite avec deux images */}
      <div className="w-full md:flex-1 h-auto md:h-[800px] overflow-hidden flex flex-col items-start justify-start gap-4">
        {/* Image supérieure droite */}
        <img
          className="self-stretch flex-1 rounded-[9px] w-full h-[200px] md:h-[400px] object-cover"
          alt={rightImages[0].alt}
          src={rightImages[0].src}
        />

        {/* Image inférieure droite */}
        <img
          className="self-stretch flex-1 rounded-[9px] w-full h-[200px] md:h-[400px] object-cover"
          alt={rightImages[1].alt}
          src={rightImages[1].src}
        />
      </div>
    </div>
  );
};

export default ImageGallery;
