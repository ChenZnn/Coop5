import Image from 'next/image';
import type { NextPage } from 'next';

interface SectionTitleDownProps {
  title: string;
  description?: string;
  iconSrc?: string;
  iconAlt?: string;
  iconWidth?: number;
  iconHeight?: number;
  className?: string;
}

const SectionTitleDown: NextPage<SectionTitleDownProps> = ({
  title,
  description,
  iconSrc = "", // Chemin par défaut vide
  iconAlt = "Icon",
  iconWidth = 20,
  iconHeight = 20,
  className = "",
}) => {
  return (
    <div className={`relative w-full bg-white py-12 sm:py-20 md:py-32 px-4 sm:px-6 md:px-0 flex flex-col md:flex-row items-start md:items-center justify-start box-border max-w-[1400px] text-left font-['Poppins'] ${className}`}>
      <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-0">
        {/* Bloc gauche avec le titre */}
        <div className="w-full md:w-1/2 lg:w-[700px] flex flex-col items-start md:items-center justify-start">
          <div className="self-stretch text-[#1d1d1f] text-[28px] sm:text-[34px] md:text-[40px] leading-[36px] sm:leading-[42px] md:leading-[48px] font-medium">
            {title}
          </div>
        </div>
        
        {/* Bloc droit avec l'icône et la description */}
        <div className="w-full md:w-[350px] lg:w-[475px] flex flex-row items-center justify-start md:justify-end gap-2 text-left md:text-right">
          {iconSrc && (
            <Image
              src={iconSrc}
              alt={iconAlt}
              width={iconWidth}
              height={iconHeight}
              className="relative w-4 sm:w-5 h-4 sm:h-5 object-cover"
            />
          )}
          <div className="relative text-[#75757a] text-[16px] sm:text-[18px] md:text-[20px] leading-6 sm:leading-7 inline-block max-w-full md:max-w-[475px]">
            {description}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionTitleDown;
