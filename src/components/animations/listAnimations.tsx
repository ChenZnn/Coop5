import type { NextPage } from "next";
import Image from "next/image";
import { ReactNode } from "react";
import Link from "next/link";

interface Tag {
  text: string;
}

interface Animation {
  title: string;
  image: {
    src: string;
    alt?: string;
  };
  tags: Tag[];
  description: ReactNode; // Pour supporter à la fois du texte et des liens HTML
  infoLink?: string;
}

interface PaginationItem {
  number: string;
  active?: boolean;
  link?: string;
}

interface ListAnimationsProps {
  animations: Animation[];
  pagination: {
    items: PaginationItem[];
    prevArrow?: {
      src: string;
      alt?: string;
      link?: string;
    };
    nextArrow?: {
      src: string;
      alt?: string;
      link?: string;
    };
  };
}

const ListAnimations: NextPage<ListAnimationsProps> = ({
  animations,
  pagination,
}) => {
  return (
    <div className="w-full relative bg-white flex flex-col items-center justify-start text-left text-[24px] sm:text-[32px] md:text-[40px] text-[#1d1d1f] font-poppins">
      <div className="w-full bg-white flex flex-col items-start justify-center gap-4 sm:gap-6 md:gap-8 max-w-[1400px] px-0">
        {/* Contenu intérieur */}
        {/* Animations list */}
        {animations.map((animation, index) => (
          <div
            key={`animation-${index}`}
            className="self-stretch flex flex-col sm:flex-row items-start sm:items-center justify-start gap-4 sm:gap-6 md:gap-8 border-b pb-4 sm:pb-6 md:pb-8"
          >
            {/* Image - Responsive avec aspect ratio contrôlé */}
            <div className="w-full sm:w-[200px] md:w-[250px] lg:w-[350px] relative aspect-video sm:aspect-square overflow-hidden rounded-[9px]">
              <Image
                className="object-cover"
                src={animation.image.src}
                alt={animation.image.alt || ""}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 200px, (max-width: 1024px) 250px, 350px"
              />
            </div>

            {/* Content */}
            <div className="self-stretch flex-1 flex flex-col items-start justify-center py-2 sm:py-4 md:py-8 gap-2">
              {/* Title & Tags */}
              <div className="self-stretch flex flex-col items-start justify-start gap-2">
                <div className="self-stretch relative leading-tight sm:leading-[36px] md:leading-[48px] font-medium">
                  {animation.title}
                </div>

                {/* Tags */}
                <div className="self-stretch flex flex-wrap items-start justify-start gap-2 text-center text-[14px] sm:text-[16px] md:text-[17px] text-[#f5f5f7] font-inter">
                  {animation.tags.map((tag, tagIndex) => (
                    <div
                      key={`tag-${index}-${tagIndex}`}
                      className="rounded bg-[#0f9444] flex flex-col items-center justify-center px-2 min-w-[53px] py-0.5"
                    >
                      <div className="relative leading-5 sm:leading-6 font-medium">
                        {tag.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div className="self-stretch relative text-sm sm:text-base leading-[20px] sm:leading-[22px]">
                  {animation.description}
                </div>
              </div>

              {/* Info button */}
              <Link
                href={animation.infoLink || "#"}
                className="mt-2 rounded bg-[#0f9444] flex flex-row items-center justify-between p-1.5 sm:p-2 px-3 sm:px-4 relative text-[16px] sm:text-[18px] md:text-[20px] text-[#f5f5f7] group cursor-pointer hover:bg-[#0d8139] transition-colors duration-300 w-[130px] sm:w-[160px]"
              >
                <div className="relative leading-6 sm:leading-7 z-0">
                  Plus d'infos
                </div>
                <div className="relative w-5 sm:w-6 h-5 sm:h-6 flex items-center">
                  <Image
                    className="absolute transition-all duration-300 transform translate-x-0 group-hover:translate-x-2"
                    src="/images/Arrow 5.svg"
                    alt=""
                    width={21}
                    height={1}
                  />
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="w-full max-w-[1200px] flex flex-col items-center justify-center py-8 sm:py-12 md:py-16 px-4 text-[12px] sm:text-[14px] text-[#75757a] font-inter">
        <div className="flex flex-row items-center justify-center">
          <div className="flex flex-row items-center justify-start p-2 gap-4 sm:gap-8">
            {pagination.prevArrow && (
              <a href={pagination.prevArrow.link || "#"} className="p-1">
                <Image
                  className="w-3 sm:w-4 relative rounded-[2.67px] h-3 sm:h-4 overflow-hidden flex-shrink-0 object-contain"
                  src={pagination.prevArrow.src}
                  alt={pagination.prevArrow.alt || ""}
                  width={16}
                  height={16}
                />
              </a>
            )}

            {pagination.items.map((item, index) => (
              <div
                key={`page-${index}`}
                className="flex flex-row items-center justify-start"
              >
                <a
                  href={item.link || "#"}
                  className={`relative leading-5 font-medium p-1 sm:p-2 ${
                    item.active ? "underline text-[#1d1d1f]" : ""
                  }`}
                >
                  {item.number}
                </a>
              </div>
            ))}

            {pagination.nextArrow && (
              <a href={pagination.nextArrow.link || "#"} className="p-1">
                <Image
                  className="w-3 sm:w-4 relative rounded-[2.67px] h-3 sm:h-4 overflow-hidden flex-shrink-0"
                  src={pagination.nextArrow.src}
                  alt={pagination.nextArrow.alt || ""}
                  width={16}
                  height={16}
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListAnimations;
