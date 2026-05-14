"use client";
import type { NextPage } from 'next';
import React, { useState } from "react";
import Image from "next/image";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  title?: string;
  contactText?: string;
  contactIconSrc?: string;
  contactHref?: string; 
  items: FAQItem[];
  showDecorationImage?: boolean;
  decorationImageSrc?: string;
  className?: string;
}

const FAQ: NextPage<FAQProps> = ({
  title = "FAQ",
  contactText = "J'ai une question.",
  contactIconSrc = "/images/illu-xs-question.png",
  contactHref = "/contact",
  items = [],
  showDecorationImage = false,
  decorationImageSrc = "/images/Footer Image2.png",
  className = "",
}) => {
  // État pour suivre les questions ouvertes
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});

  // Fonction pour basculer l'état ouvert/fermé d'un élément
  const toggleItem = (index: number) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className={`w-full relative bg-white flex flex-col items-center justify-start text-left text-[28px] sm:text-[32px] md:text-[40px] text-[#1d1d1f] font-['Poppins'] ${className}`}>
      {/* Section d'en-tête */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-start px-4 sm:px-6 md:px-0 py-12 sm:py-16 md:py-[128px] max-w-[1400px] z-[1]">
        <div className="flex-1 flex flex-col items-center sm:items-start justify-start mb-6 sm:mb-0">
          <div className="text-[36px] sm:text-[42px] md:text-[48px] font-medium">{title}</div>
        </div>
        <div className="flex-1 flex flex-row items-center sm:items-end justify-center sm:justify-end gap-2 text-[16px] sm:text-[18px] md:text-[20px]">
          <Image
            className="w-[20px] sm:w-[24px] md:w-[28px] h-auto object-cover"
            alt="Question Icon"
            src={contactIconSrc}
            width={28}
            height={28}
          />
          <a href={contactHref} className="underline cursor-pointer">
            {contactText}
          </a>
        </div>
      </div>

      {/* Section des questions-réponses */}
      <div className="w-full bg-white overflow-hidden flex flex-col items-center justify-start px-4 sm:px-6 md:px-0 py-8 sm:py-12 md:py-[64px] max-w-[1400px] z-[2] gap-6 sm:gap-8 md:gap-[32px] text-[18px] sm:text-[20px] md:text-[24px]">
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <div className="w-full">
              <div className="w-full flex flex-row items-start sm:items-center justify-between gap-4 cursor-pointer" onClick={() => toggleItem(index)}>
                <div className="flex-1 text-[18px] sm:text-[20px] md:text-[24px] pr-2">
                  {item.question}
                </div>
                <div className="flex-shrink-0 flex items-center justify-center">
                  <Image
                    className={`w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] md:w-[50px] md:h-[50px] rounded-md object-cover transition-transform duration-300 ${openItems[index] ? 'rotate-180' : ''}`}
                    alt="Chevron Icon"
                    src="/images/chevronDown.svg"
                    width={50}
                    height={50}
                  />
                </div>
              </div>
              
              {/* Réponse conditionnellement affichée */}
              {openItems[index] && (
                <div className="mt-4 text-[16px] sm:text-[18px] md:text-[20px] text-[#75757a] pr-12">
                  {item.answer}
                </div>
              )}
            </div>
            
            {/* Séparateur (sauf pour le dernier élément) */}
            {index < items.length - 1 && (
              <div className="w-full border-t border-[#75757a] h-[1px]" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Image de décoration */}
      {showDecorationImage && (
        <Image
          className="hidden md:block absolute top-[-266px] left-auto md:left-[80%] lg:left-[1250px] w-[150px] sm:w-[180px] md:w-[207.2px] h-auto sm:h-[250px] md:h-[300px] object-contain z-[3]"
          alt="Decoration Image"
          src={decorationImageSrc}
          width={207.2}
          height={300}
        />
      )}
    </div>
  );
};

export default FAQ;
