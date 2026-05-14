import type { NextPage } from 'next';
import Image from 'next/image';

interface IlluRessourcerieImageProps {
  title: string;
  imageUrl: string;
}

const IlluRessourcerieImage: NextPage<IlluRessourcerieImageProps> = ({ title, imageUrl }) => {
  console.log("Affichage Media avec URL d'image:", imageUrl);
  return (
    <div className="w-full relative flex flex-col items-start justify-start py-4 sm:py-6 md:py-8 px-3 sm:px-4 max-w-screen-xl mx-auto text-left text-base sm:text-lg md:text-xl font-poppins">
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-start gap-3 sm:gap-4 mb-3 sm:mb-4">
        {imageUrl ? (
          <div className="relative w-full aspect-[1.65/1] md:max-w-[80%] lg:max-w-[1400px]">
            <Image 
              src={imageUrl}
              alt={title}
              fill
              className="object-cover rounded-sm"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 80vw, 1400px"
            />
          </div>
        ) : null}
        <div className="relative text-[#000000] text-base sm:text-lg md:text-xl leading-snug sm:leading-[28px] font-medium mt-3 md:mt-0">
          {title}
        </div>
      </div>
    </div>
  );
};

export default IlluRessourcerieImage;
