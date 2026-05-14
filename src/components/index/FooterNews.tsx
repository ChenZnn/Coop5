"use client";
import type { NextPage } from 'next';
import Image from "next/image";

interface NewsItem {
  date: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
}

interface FooterNewsProps {
  newsItems: NewsItem[];
}

const FooterNews: NextPage<FooterNewsProps> = ({ newsItems }) => {
  return (
    <div className="w-full relative flex flex-row flex-wrap items-start justify-between content-center px-4 md:px-8 lg:px-0 pb-16 sm:pb-24 md:pb-32 box-border gap-y-8 md:gap-y-12 lg:gap-y-16 max-w-[1400px] mx-auto text-left text-sm text-[#75757a] font-[Poppins]">
      {newsItems.map((item, index) => (
        <div key={index} className="flex flex-col items-start w-full sm:w-[calc(50%-12px)] justify-start gap-2 mb-8 sm:mb-4">
          {/* Container avec ratio d'aspect fixe pour garantir des images uniformes */}
          <div className="w-full relative aspect-[600/350] rounded-[12px] overflow-hidden">
            <Image 
              className="object-cover"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              alt={item.imageAlt || ""}
              src={item.imageSrc}
              priority={index < 2}
              quality={90}
            />
          </div>
          <div className="self-stretch relative leading-5 mt-3 text-[14px]">
            {item.date}
          </div>
          <div className="self-stretch relative text-lg sm:text-xl md:text-2xl leading-[1.4] font-medium text-[#1d1d1f]">
            {item.title}
          </div>
          <div className="self-stretch relative text-sm md:text-base leading-[1.5] mt-1">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FooterNews;
