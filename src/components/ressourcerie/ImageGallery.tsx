import type { NextPage } from 'next';
import Image from 'next/image';

// Interface pour chaque élément de la galerie
interface GalleryItem {
  id: string;
  imageSrc: string;
  title: string;
  description: string;
}

// Props du composant
interface ImageGalleryProps {
  items: GalleryItem[];
}

const ImageGallery: NextPage<ImageGalleryProps> = ({ items }) => {
  return (
    <div className="w-full relative overflow-x-auto flex flex-row flex-wrap items-start justify-start gap-8 px-0 pb-16 max-w-[1400px] text-left text-[24px] text-[#000] font-[Poppins]">
      {items.map((item) => (
        <div key={item.id} className="w-[326px] flex-shrink-0 flex flex-col items-start justify-start gap-2">
          <div className="self-stretch relative bg-black h-[313px] overflow-hidden flex-shrink-0">
            {/* Utilisation du composant Image de Next.js pour optimisation */}
            <Image 
              src={item.imageSrc} 
              alt={item.title}
              fill
              sizes="326px"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="self-stretch flex flex-col items-start justify-start gap-1">
            <div className="self-stretch relative leading-[34px]">{item.title}</div>
            <div className="self-stretch relative text-[16px] leading-[22px]">{item.description}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
