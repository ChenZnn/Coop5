"use client";
import type { NextPage } from 'next';
import Image from "next/image";
import { useState, useEffect } from 'react';

interface NewsletterHeroProps {
  title?: string | string[]; // Accepte soit une chaîne soit un tableau de chaînes
  description?: string;
  emailPlaceholder?: string;
  buttonText?: string;
  buttonImage?: string;
  className?: string;
}

const NewsletterHero: NextPage<NewsletterHeroProps> = ({
  title = [""], // Valeur par défaut est un tableau avec une chaîne vide
  description = "",
  emailPlaceholder = "",
  buttonText = "",
  buttonImage = "/images/reverseArrow.svg",
  className = ""
}) => {
  const [email, setEmail] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  
  // Convertir title en tableau s'il est passé comme une chaîne
  const titleArray = Array.isArray(title) ? title : [title];
  
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Vérifier initialement
    checkIfMobile();
    
    // Mettre à jour lors du redimensionnement
    window.addEventListener('resize', checkIfMobile);
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email soumis :", email);
    setEmail('');
  };
  
  return (
    <div className={`newsletter-container w-full h-auto md:h-[500px] flex flex-col md:flex-row items-center justify-start py-12 md:py-0 max-w-[1400px] text-left text-[74px] text-[#1d1d1f] font-['Patrick_Hand'] ${className} ${isMobile ? 'mt-[80px]' : ''}`}>
      {/* Hero Text Section */}
      <div className="w-full md:flex-1 flex flex-col items-start justify-start gap-4 mb-10 md:mb-0 px-4 md:px-0">
        <div className="self-stretch relative leading-[65px]">
          {titleArray.map((line, index) => (
            <p key={index} className="m-0">{line}</p>
          ))}
        </div>
        <div className="self-stretch relative text-2xl leading-[34px] font-poppins text-[#75757a]">
          {description}
        </div>
      </div>
      
      <div className="w-full md:w-[700px] overflow-hidden flex-shrink-0 flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 box-border text-base text-[#75757a] font-poppins">
        <div className="self-stretch h-auto md:h-[214px] flex flex-col items-center justify-end">
          <form onSubmit={handleSubmit} className="w-full">
            <div className="self-stretch rounded-[999px] border border-[#75757a] flex flex-row items-center justify-center p-4 gap-[10px]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailPlaceholder}
                className="flex-1 bg-transparent outline-none text-[#75757a] leading-[22px] relative"
                required
              />
              <button 
                type="submit"
                className="relative leading-[22px] text-right cursor-pointer flex items-center justify-center whitespace-nowrap"
              >
                <span className="mr-2">{buttonText}</span>
                <Image 
                  className="w-6 h-6 relative rounded-[4px] overflow-hidden flex-shrink-0 object-contain" 
                  width={24} 
                  height={24} 
                  alt="Submit" 
                  src={buttonImage} 
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewsletterHero;
