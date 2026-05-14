'use client';
import type { NextPage } from 'next';
import Image from "next/image";

interface MapSectionImage {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

interface MapSectionProps {
  mapImage?: MapSectionImage;
  scheduleImage?: MapSectionImage;
}

const MapSection: NextPage<MapSectionProps> = ({
  mapImage = { url: "/Image-Carte.png" },
  scheduleImage = { url: "/images/Image-ill-horraires.png" }
}) => {
  return (
    <div className="w-full max-w-[1400px] relative flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 pb-8 sm:pb-12 md:pb-16 bg-white mx-auto">
      <div className="relative w-full">
        {/* Image principale de la carte */}
        <Image 
          className="w-full h-auto object-cover rounded-lg" 
          width={mapImage?.width || 1086} 
          height={mapImage?.height || 756} 
          alt={mapImage?.alt || "Carte"} 
          src={mapImage.url}
          priority
        />
        
        {/* Image des horaires */}
        <div className="hidden sm:block">
          <Image 
            className="w-[150px] sm:w-[200px] md:w-[250px] lg:w-[300px] absolute top-2 sm:top-3 md:top-4 left-[5%] rounded-[15px_20px_15px_15px] sm:rounded-[20px_25px_20px_20px] md:rounded-[31px_41px_29px_26px] object-cover z-10" 
            width={scheduleImage?.width || 300} 
            height={scheduleImage?.height || 300} 
            alt={scheduleImage?.alt || "Horaires"} 
            src="/images/Image-ill-horraires.png"
          />
        </div>
        
        {/* Version mobile de l'image des horaires (séparée pour meilleure ergonomie) */}
        <div className="sm:hidden mt-4 flex justify-center">
          <Image 
            className="w-[200px] rounded-[20px_25px_20px_20px] object-cover" 
            width={scheduleImage?.width || 300} 
            height={scheduleImage?.height || 300} 
            alt={scheduleImage?.alt || "Horaires"} 
            src="/images/Image-ill-horraires.png"
          />
        </div>
      </div>
    </div>
  );
};

export default MapSection;
