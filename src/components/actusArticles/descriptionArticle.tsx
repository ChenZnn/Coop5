// components/actusArticles/descriptionArticle.tsx
import type { NextPage } from 'next';
import Image from 'next/image'; 

export interface DescriptionArticleProps {
  imageSrc: string;
  imageAlt?: string;
  description?: string;
  className?: string;
  imageClassName?: string;
  descriptionClassName?: string;
  imageHeight?: string; // Optionnel: permet de personnaliser la hauteur de l'image
}

const DescriptionArticle: NextPage<DescriptionArticleProps> = ({
  imageSrc,
  imageAlt = "Image de l'article",
  description = "Short description or link to follow the image.",
  className = "",
  imageClassName = "",
  descriptionClassName = "",
  imageHeight,
}) => {
  // Classe de hauteur d'image par défaut avec des valeurs responsives
  const defaultImageHeight = imageHeight || "h-[250px] sm:h-[350px] md:h-[450px] lg:h-[517.5px]";

  return (
    <div className={`w-full relative flex flex-col items-center justify-start gap-3 sm:gap-4 md:gap-5 
      max-w-[900px] text-left font-poppins px-4 sm:px-6 md:px-0 ${className}`}>
      <div className={`self-stretch relative rounded-[16px] sm:rounded-[20px] md:rounded-[26px] 
        max-w-full overflow-hidden ${defaultImageHeight} ${imageClassName}`}>
        <img
          className="w-full h-full object-cover"
          alt={imageAlt}
          src={imageSrc}
          loading="eager" // Charge l'image immédiatement pour éviter les décalages
        />
      </div>
      {description && (
        <div className={`self-stretch relative text-xs sm:text-sm text-[#75757a]
          leading-[18px] sm:leading-5 mt-1 sm:mt-2 ${descriptionClassName}`}>
          {description}
        </div>
      )}
    </div>
  );
};

export default DescriptionArticle;
