import type { NextPage } from 'next';
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SectionHeroProps {
  // Contenu
  title?: string;
  description?: string;
  buttons?: {
    text: string;
    href: string;
    isPrimary?: boolean;
    className?: string;
  }[];

  // Image
  imageSrc?: string;
  imageAlt?: string;
  imageComponent?: React.ReactNode;

  // Mise en page
  reversed?: boolean;
  withSpacing?: boolean;
  fullHeight?: boolean;

  // Styles personnalisés
  className?: string;
  contentClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  imageClassName?: string;
}

const SectionHero: NextPage<SectionHeroProps> = ({
  // Valeurs par défaut
  title = "",
  description = "",
  buttons = [],
  
  imageSrc,
  imageAlt = "Image d'illustration",
  imageComponent,
  
  reversed = false,
  withSpacing = true,
  fullHeight = false,
  
  className = "",
  contentClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  imageClassName = "",
}) => {
  // Déterminer l'ordre de disposition (normal ou inversé)
  const flexDirection = reversed ? "flex-col-reverse md:flex-row-reverse" : "flex-col md:flex-row";
  
  // Classes pour la hauteur
  const heightClass = fullHeight ? "min-h-screen" : "";
  
  // Classes pour l'espacement
  const spacingClass = withSpacing ? "py-16 mt-[98px]" : "";
  
  return (
    <div className={`flex ${flexDirection} bg-white w-full ${heightClass} ${spacingClass} ${className}`}>
      {/* Section contenu */}
      <div className={`w-full md:w-1/2 flex flex-col justify-center px-6 md:px-10 lg:px-14 py-10 ${contentClassName}`}>
        {typeof title === "string" ? (
          <h1 className={`text-[#1d1d1f] text-[36px] md:text-[48px] lg:text-[54px] font-medium font-['Patrick-Hand'] leading-[1.2] ${titleClassName}`}>
            {title}
          </h1>
        ) : (
          title
        )}
        
        <div className={`mt-4 md:mt-6 text-[#75757a] text-lg md:text-xl font-normal font-['Poppins'] leading-[1.4] md:leading-[1.6] max-w-xl ${descriptionClassName}`}>
          {typeof description === "string" ? (
            description.split("\n").map((paragraph, index) => (
              <p key={index} className={index > 0 ? "mt-4" : ""}>
                {paragraph}
              </p>
            ))
          ) : description}
        </div>
        
        {buttons.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-8">
            {buttons.map((button, index) => (
              <Link
                key={index}
                href={button.href}
                className={
                  button.className || 
                  (button.isPrimary
                    ? "px-6 py-3 bg-[#0f9444] text-white rounded-full hover:bg-opacity-90 transition-colors"
                    : "px-6 py-3 border border-gray-800 text-gray-800 rounded-full hover:bg-gray-100 transition-colors")
                }
              >
                {button.text}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Section image avec dimensionnement contrôlé */}
      <div className={`w-full md:w-1/2 flex items-center justify-center p-6 md:p-8 ${imageClassName}`}>
        {imageComponent ? (
          imageComponent
        ) : imageSrc ? (
          <div className="relative w-full max-w-[450px] h-[250px] md:h-[350px]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 90vw, 450px"
              priority
              className="object-contain"
              quality={90}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default SectionHero;