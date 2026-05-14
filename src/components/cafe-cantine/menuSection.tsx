import type { NextPage } from "next";
import Image from "next/image";

interface MenuSectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink?: string | null;
  menuImage: {
    src: string;
    alt?: string;
    width?: number;
    height?: number;
  };
}

const MenuSection: NextPage<MenuSectionProps> = ({
  title,
  description,
  buttonText,
  buttonLink,
  menuImage,
}) => {
  const ButtonInner = (
    <div className="flex items-center justify-between gap-4 bg-[#0f9444] py-3 px-4 rounded-md w-full max-w-[240px] cursor-pointer hover:bg-[#0d8139] transition-colors duration-300 group">
      <div className="text-white text-lg">{buttonText}</div>
      <div className="relative w-6 h-6 flex items-center justify-center">
        <Image
          className="brightness-[1000%]" // Supprimé "invert" pour rendre l'image blanche
          alt="Barre de téléchargement"
          src="/images/download.svg"
          width={24}
          height={24}
          priority
        />
        <Image
          className="absolute brightness-[1000%] transition-transform duration-300 ease-in-out transform group-hover:translate-y-1" // Supprimé "invert" pour rendre l'image blanche
          alt="Flèche de téléchargement"
          src="/images/Vector.png"
          width={24}
          height={24}
          priority
        />
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[1400px] relative flex flex-col md:flex-row items-start md:items-center justify-start px-4 sm:px-6 md:px-0 py-8 gap-8 sm:gap-12 md:gap-16 lg:gap-32">
      {/* Texte de la section */}
      <div className="flex flex-col items-start justify-start gap-8 sm:gap-12 md:gap-16 w-full md:w-1/2">
        <div className="flex flex-col gap-6 text-[#000000]">
          <div className="text-3xl sm:text-4xl font-medium">
            {title || "Titre manquant"}
          </div>
          <div className="text-base leading-6">
            {description || "Description manquante"}
          </div>
        </div>

        {/* Bouton de téléchargement */}
        {buttonLink ? (
          <a
            href={buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            {ButtonInner}
          </a>
        ) : (
          <div>{ButtonInner}</div>
        )}
      </div>

      {/* Image du menu */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
        <Image
          className="rounded-lg object-cover"
          alt={menuImage.alt || "Image du menu"}
          src={menuImage.src}
          width={menuImage.width || 500}
          height={menuImage.height || 500}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={85}
          priority
        />
      </div>
    </div>
  );
};

export default MenuSection;
