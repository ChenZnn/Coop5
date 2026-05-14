"use client";
import type { NextPage } from 'next';
import { useMemo } from 'react';

interface CommitmentSectionProps {
  title: string;
  iconSrc?: string;
  commitments: string[];
  className?: string;
}

const CommitmentSection: NextPage<CommitmentSectionProps> = ({ 
  title, 
  iconSrc = "/images/BrandAssetsImage.png",
  commitments,
  className = ""
}) => {
  // Assurez-vous que le chemin de l'image est valide
  const validIconSrc = useMemo(() => {
    // Si le chemin est déjà absolu (commence par http:// ou https://), utilisez-le tel quel
    if (iconSrc && (iconSrc.startsWith('http://') || iconSrc.startsWith('https://'))) {
      return iconSrc;
    }
    
    // Si le chemin est relatif, assurez-vous qu'il commence par "/"
    if (iconSrc && !iconSrc.startsWith('/')) {
      return `/${iconSrc}`;
    }
    
    return iconSrc;
  }, [iconSrc]);

  return (
    <div 
      className={`w-full relative py-8 sm:py-12 md:py-[64px] text-left font-poppins max-w-[1400px] mx-auto ${className}`}
    >
      <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-8 px-4 sm:px-6 lg:px-0">
        {/* Title section */}
        <div 
          className="w-full md:w-[320px] lg:w-[480px] flex-shrink-0 flex flex-row items-center justify-start py-2 gap-3"
        >
          {validIconSrc && (
            <div className="relative w-[18px] h-[16px] sm:w-[22.5px] sm:h-[20px] flex-shrink-0">
              <img 
                src={validIconSrc}
                alt=""
                className="object-contain w-full h-full"
              />
            </div>
          )}
          <h2 className="text-xl sm:text-2xl md:text-[28px] leading-tight text-black font-medium">{title}</h2>
        </div>
        
        {/* Commitments list */}
        <div className="w-full flex flex-col items-start justify-center gap-6 md:gap-8 text-[#75757a]">
          {commitments.map((text, index) => (
            <div 
              key={index}
              className="w-full flex flex-col items-start justify-start gap-4"
            >
              <div className="w-full flex flex-row items-start justify-start">
                <p className="text-base sm:text-lg md:text-[20px] leading-relaxed">{text}</p>
              </div>
              {index < commitments.length - 1 && (
                <div className="self-stretch w-full h-px bg-[#e0e0e0] mt-2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommitmentSection;
