import type { NextPage } from 'next';

interface ImageItem {
  src: string;
  alt?: string;
}

interface ImageGalleryProps {
  mainImage: ImageItem;
  gridImages: ImageItem[];
}

const ImageGallery: NextPage<ImageGalleryProps> = ({
  mainImage,
  gridImages
}) => {
  return (
    <div className="w-full relative px-4 sm:px-0 flex flex-col md:flex-row items-center md:items-start justify-start pb-8 md:pb-16 box-border gap-4 max-w-[1400px]">
      {/* Image principale - pleine largeur sur mobile, moitié sur desktop */}
      <div className="w-full md:w-1/2 md:flex-1">
        <img
          className="w-full relative rounded-[12px] overflow-hidden h-[350px] sm:h-[450px] md:h-[692px] object-cover"
          alt={mainImage.alt || ""}
          src={mainImage.src}
        />
      </div>

      {/* Grille d'images - pleine largeur sur mobile, moitié sur desktop */}
      <div className="w-full md:w-1/2 md:flex-1 md:h-[692px] flex flex-row flex-wrap items-start justify-center md:justify-start gap-4 mt-4 md:mt-0">
        {gridImages.map((image, index) => (
          <div 
            key={`grid-image-${index}`} 
            className="w-full sm:w-[calc(50%-8px)] md:w-[calc(50%-8px)] lg:w-[338px] h-[200px] sm:h-[220px] md:h-[340px]"
          >
            <img
              className="w-full h-full relative rounded-[12px] overflow-hidden object-cover"
              alt={image.alt || ""}
              src={image.src}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
