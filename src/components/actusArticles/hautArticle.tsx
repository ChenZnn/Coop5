"use client";
import type { NextPage } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface SocialShareButton {
  icon: string;
  alt: string;
  url: string;
}

interface NewsCardProps {
  category: string;
  date: string;
  title: string;
  description: string;
  socialButtons: SocialShareButton[];
  className?: string;
  url?: string; // URL optionnelle vers l'article complet
  titleClassName?: string;
  descriptionClassName?: string;
  metaClassName?: string;
  socialButtonsClassName?: string;
  showShareLabel?: boolean;
}

const NewsCard: NextPage<NewsCardProps> = ({
  category,
  date,
  title,
  description,
  socialButtons,
  className = "",
  url,
  titleClassName = "",
  descriptionClassName = "",
  metaClassName = "",
  socialButtonsClassName = "",
  showShareLabel = false
}) => {
  // État pour gérer la copie du lien vers le presse-papier
  const [linkCopied, setLinkCopied] = useState(false);

  // Fonction pour copier l'URL dans le presse-papier
  const copyToClipboard = (e: React.MouseEvent, button: SocialShareButton) => {
    // Si c'est le bouton de copie de lien
    if (button.alt.toLowerCase().includes('copier') || button.alt.toLowerCase().includes('lien')) {
      e.preventDefault();
      navigator.clipboard.writeText(window.location.href).then(() => {
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      });
    }
  };

  return (
    <div className={`w-full relative flex flex-col items-start justify-start gap-4 md:gap-8 p-4 sm:p-5 md:p-6 lg:p-0 
      max-w-full md:max-w-[900px] text-left font-poppins ${className}`}>
      
      {/* En-tête avec catégorie et date */}
      <div className={`w-full flex flex-row flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#75757a] ${metaClassName}`}>
        <div className="flex items-center gap-2">
          {category && (
            <div className="relative leading-5">
              {category}
            </div>
          )}
          {category && date && (
            <div className="relative font-light text-[#75757a]">•</div>
          )}
          {date && (
            <div className="relative leading-5">
              {date}
            </div>
          )}
        </div>
      </div>

      {/* Contenu principal: titre et description */}
      <div className="w-full flex flex-col items-start justify-start gap-2 sm:gap-3 md:gap-4">
        {url ? (
          <Link href={url} className="w-full hover:opacity-90 transition-opacity">
            <h1 className={`self-stretch relative text-[26px] sm:text-[32px] md:text-[36px] lg:text-[40px] 
              leading-[32px] sm:leading-[38px] md:leading-[42px] lg:leading-[48px]
              font-medium text-[#1d1d1f] ${titleClassName}`}>
              {title}
            </h1>
          </Link>
        ) : (
          <h1 className={`self-stretch relative text-[26px] sm:text-[32px] md:text-[36px] lg:text-[40px] 
            leading-[32px] sm:leading-[38px] md:leading-[42px] lg:leading-[48px]
            font-medium text-[#1d1d1f] ${titleClassName}`}>
            {title}
          </h1>
        )}
        <div className={`self-stretch relative text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px]
          leading-[24px] sm:leading-[26px] md:leading-[30px] lg:leading-[34px]
          text-[#1d1d1f] ${descriptionClassName}`}>
          {description}
        </div>
      </div>

      {/* Boutons de partage social */}
      <div className={`w-full flex flex-row items-center gap-5 mt-3 sm:mt-2 md:mt-0 ${socialButtonsClassName}`}>
        {showShareLabel && (
          <span className="text-xs sm:text-sm text-[#75757a] pr-1">Partager:</span>
        )}
        
        {socialButtons.map((button, index) => (
          <Link 
            href={button.url} 
            key={index} 
            target={button.alt.toLowerCase().includes('copier') ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity relative"
            onClick={(e) => copyToClipboard(e, button)}
            aria-label={button.alt}
          >
            <img 
              className="w-auto h-[18px] sm:h-[20px] md:h-[22px]" 
              src={button.icon} 
              alt={button.alt} 
              width={24} 
              height={24} 
            />
            {linkCopied && button.alt.toLowerCase().includes('copier') && (
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#1d1d1f] text-white text-xs py-1 px-2 rounded whitespace-nowrap">
                Lien copié!
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NewsCard;
