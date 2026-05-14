import type { NextPage } from 'next';
import Image from 'next/image';

interface SectionTitleProps {
  // Contenu textuel
  title?: string;
  subtitle?: string;
  showSubtitle?: boolean;
  
  // Image/icône
  iconSrc?: string;
  iconAlt?: string;
  iconWidth?: number;
  iconHeight?: number;
  
  // Style personnalisé
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  iconClassName?: string;
  
  // Ordre des éléments
  iconAfterTitle?: boolean;
}

const SectionTitle: NextPage<SectionTitleProps> = ({
  // Valeurs par défaut
  title = "",
  subtitle = "",
  showSubtitle = false,
  
  iconSrc = "",
  iconAlt = "Icône de section",
  iconWidth = 22.5,
  iconHeight = 20,
  
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  iconClassName = "",
  
  iconAfterTitle = true
}) => {
  return (
    <div className={`w-full relative bg-white flex flex-col items-start justify-start py-6 sm:py-8 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 lg:px-0 box-border max-w-[1400px] text-right text-base sm:text-lg md:text-xl text-[#1d1d1f] font-['Poppins'] ${className}`}>
      <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-4">
        {/* Bloc gauche avec titre et icône */}
        <div className="flex flex-row items-center justify-start gap-2 flex-shrink-0">
          {!iconAfterTitle && iconSrc && (
            <div className="flex-shrink-0">
              <Image
                className={`relative w-4 h-4 sm:w-5 sm:h-5 md:w-[22.5px] md:h-5 object-cover ${iconClassName}`}
                src={iconSrc}
                alt={iconAlt}
                width={iconWidth}
                height={iconHeight}
              />
            </div>
          )}
          
          <div className={`relative leading-6 sm:leading-7 text-base sm:text-lg md:text-xl max-w-full ${titleClassName}`}>
            {title}
          </div>
          
          {iconAfterTitle && iconSrc && (
            <div className="flex-shrink-0">
              <Image
                className={`relative w-4 h-4 sm:w-5 sm:h-5 md:w-[22.5px] md:h-5 object-cover ${iconClassName}`}
                src={iconSrc}
                alt={iconAlt}
                width={iconWidth}
                height={iconHeight}
              />
            </div>
          )}
        </div>
        
        {/* Bloc droit avec sous-titre ou espace réservé */}
        {showSubtitle ? (
          <div className="w-full sm:w-3/5 md:w-[60%] lg:w-[700px] flex flex-col items-start justify-start text-left">
            <div className={`self-stretch relative text-[20px] sm:text-[26px] md:text-[32px] lg:text-[40px] leading-[28px] sm:leading-[34px] md:leading-[40px] lg:leading-[48px] font-medium ${subtitleClassName}`}>
              {subtitle}
            </div>
          </div>
        ) : (
          <div className="hidden sm:flex w-3/5 md:w-[60%] lg:w-[700px] flex-col items-start justify-start opacity-0">
            <div className={`self-stretch relative text-[20px] sm:text-[26px] md:text-[32px] lg:text-[40px] leading-[28px] sm:leading-[34px] md:leading-[40px] lg:leading-[48px] font-medium ${subtitleClassName}`}>
              {subtitle}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionTitle;
