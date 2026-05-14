import type { NextPage } from 'next';
import Image from 'next/image';

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

interface ImageGalleryProps {
  items: GalleryItem[];
  className?: string;
  itemWidth?: number; // Largeur des items en desktop
  showCaption?: boolean; // Option pour montrer ou cacher les légendes
}

const ImageGallery: NextPage<ImageGalleryProps> = ({
  items,
  className = "",
  itemWidth = 684,
  showCaption = true
}) => {
  return (
    <div 
      className={`w-full relative overflow-x-auto flex flex-row items-center justify-start flex-wrap py-[32px] pb-[64px] box-border gap-[32px] max-w-[1400px] text-left text-[16px] text-[#75757a] font-poppins ${className}`}
    >
      {items.map((item, index) => (
        <div 
          key={index} 
          className="w-full md:w-[calc(50%-16px)] lg:flex-shrink-0 flex flex-col items-center justify-start gap-[32px]"
          style={{ maxWidth: `${itemWidth}px` }}
        >
          <div className="self-stretch relative w-full h-[438px]">
            <img
              className="w-full h-full object-cover"
              alt={item.alt}
              src={item.src}
            />
          </div>
          {showCaption && (
            <div className="self-stretch flex flex-col items-start justify-start">
              <div className="self-stretch relative leading-[22px]">{item.caption}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
