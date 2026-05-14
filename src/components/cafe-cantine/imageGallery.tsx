import type { NextPage } from 'next';
import Image from 'next/image';

interface ImageItem {
  src: string;
  alt?: string;
}

interface ImageGalleryProps {
  mainImage: ImageItem;
  columnOneImages: ImageItem[];
  columnTwoImages: ImageItem[];
}

const ImageGallery: NextPage<ImageGalleryProps> = ({ 
  mainImage, 
  columnOneImages, 
  columnTwoImages 
}) => {
  return (
    <div className="w-full max-w-[1400px] relative flex flex-col md:flex-row items-start justify-start gap-4">
      {/* Main large image */}
      <div className="flex w-full md:w-1/2 relative">
        <img
          className="flex-1 w-full h-auto relative rounded-3xl overflow-hidden object-cover"
          alt={mainImage.alt || ""}
          src={mainImage.src}
        />
      </div>
      
      {/* Right side grid */}
      <div className="flex w-full md:w-1/2 flex-row items-start justify-start gap-4">
        {/* First column */}
        <div className="flex flex-col w-1/2 gap-4">
          {columnOneImages.map((img, index) => (
            <img
              key={`col1-${index}`}
              className="w-full h-auto relative rounded-3xl overflow-hidden object-cover"
              alt={img.alt || ""}
              src={img.src}
            />
          ))}
        </div>
        
        {/* Second column */}
        <div className="flex flex-col w-1/2 gap-4">
          {columnTwoImages.map((img, index) => (
            <img
              key={`col2-${index}`}
              className="w-full h-auto relative rounded-3xl overflow-hidden object-cover"
              alt={img.alt || ""}
              src={img.src}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
