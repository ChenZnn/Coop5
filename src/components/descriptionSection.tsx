"use client";
import type { NextPage } from 'next';
import Image from "next/image";

interface DescriptionSectionProps {
  description: string;
  text?: string;
  label?: string;
  linkUrl?: string;
  iconSrc?: string;
  iconAlt?: string;
  iconWidth?: number;
  iconHeight?: number;
  className?: string;
  
  // Paramètres pour le bouton
  showButton?: boolean;
  buttonText?: string;
  buttonIcon?: string;
  buttonIconAlt?: string;
  onButtonClick?: () => void;
}

const DescriptionSection: NextPage<DescriptionSectionProps> = ({
  description,
  text = "",
  label = "",
  linkUrl = "",
  iconSrc = "",
  iconAlt = "Brand Asset",
  iconWidth = 22.5,
  iconHeight = 20,
  className = "",
  
  // Valeurs par défaut pour le bouton
  showButton = false,
  buttonText = "",
  buttonIcon = "/images/download.svg",
  buttonIconAlt = "Download",
  onButtonClick,
}) => {
  return (
    <div className={`w-full relative bg-white flex flex-col md:flex-row items-start justify-between px-4 sm:px-6 lg:px-0 py-8 sm:py-12 md:py-16 max-w-[1400px] text-left font-['Poppins'] text-[#1d1d1f] ${className}`}>
      {/* Section description et bouton - toujours 50% sur desktop */}
      <div className="w-full md:w-1/2 flex flex-col items-start justify-center gap-4 sm:gap-6 md:gap-8 mb-8 md:mb-0 py-2.5 md:pr-4 lg:pr-6">
        <div className="self-stretch relative text-base sm:text-xl md:text-2xl lg:text-[24px] leading-relaxed sm:leading-loose md:leading-[34px]">
          {description}
        </div>

        {showButton && (
          <button 
            onClick={onButtonClick}
            className="flex flex-row items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-[#0f9444] rounded hover:bg-[#0d8039] transition-colors duration-300 text-white text-sm sm:text-base leading-[22px] relative"
          >
            {buttonText}
            <Image
              src={buttonIcon}
              alt={buttonIconAlt}
              width={24}
              height={24}
              className="relative w-5 h-5 sm:w-6 sm:h-6 object-cover"
            />
          </button>
        )}
      </div>
      
      {/* Section texte, label et icône - toujours 50% sur desktop */}
      <div className="w-full md:w-1/2 flex flex-col items-start md:items-end justify-center gap-2 py-2.5 md:pl-4 lg:pl-6">
        {text && (
          <div className="self-stretch relative text-sm sm:text-base md:text-lg leading-relaxed sm:leading-loose text-[#75757a] md:text-right">
            {text}
          </div>
        )}

        <div className="w-full flex flex-row items-center justify-start md:justify-end gap-2">
          {iconSrc && (
            <Image
              className="relative object-cover flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 md:w-auto md:h-auto"
              alt={iconAlt}
              src={iconSrc}
              width={iconWidth}
              height={iconHeight}
            />
          )}
          {linkUrl ? (
            <a
              href={linkUrl}
              className="relative text-sm sm:text-base md:text-lg lg:text-[20px] leading-tight sm:leading-normal md:leading-[28px] max-w-full md:max-w-[480px] underline hover:no-underline"
            >
              {label}
            </a>
          ) : (
            <div className="relative text-sm sm:text-base md:text-lg lg:text-[20px] leading-tight sm:leading-normal md:leading-[28px] max-w-full md:max-w-[480px]">
              {label}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DescriptionSection;
