import type { NextPage } from 'next';

interface EventSectionProps {
  title: string;
  description: string;
  contact?: string; // contact devient une seule propriété
  images: {
    main: string;
    secondary: string[];
  }
}

const EventSection: NextPage<EventSectionProps> = ({
  title,
  description,
  contact = "", // contact fusionné ici
  images
}) => {
  return (
    <div className="w-full relative flex flex-col items-start justify-start pt-8 sm:pt-12 md:pt-16 pb-8 px-4 sm:px-6 md:px-0 box-border gap-6 md:gap-8 max-w-[1400px] text-left text-black font-poppins">
      {/* En-tête avec titre, description et contact */}
      <div className="self-stretch flex flex-col md:flex-row items-start justify-start gap-6 md:gap-8 lg:gap-[254px]">
        {/* Titre et description */}
        <div className="flex-1 flex flex-col items-start justify-start gap-1 md:gap-2">
          <div className="self-stretch relative text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] leading-9 sm:leading-10 md:leading-11 lg:leading-12 font-medium">
            {title}
          </div>
          <div className="self-stretch relative text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] leading-[26px] sm:leading-[28px] md:leading-[30px] lg:leading-[34px]">
            {description}
          </div>
        </div>

        {/* Contact info fusionné */}
        <div className="w-full md:w-auto md:max-w-[400px] relative text-[14px] leading-5 md:text-right inline-block mt-4 md:mt-0">
          <span>{contact}</span> {/* Affichage de l'info fusionnée */}
        </div>
      </div>

      {/* Galerie d'images avec défilement horizontal sans barre de défilement */}
      <div className="self-stretch relative pb-4 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-row items-end justify-start gap-4 min-w-max">
          {/* Image principale */}
          <div className="h-[250px] xs:h-[300px] sm:h-[400px] md:h-[535px]">
            <img
              className="h-full w-auto xs:w-[300px] sm:w-[450px] md:w-[550px] lg:w-[692px] relative rounded-[12px] overflow-hidden flex-shrink-0 object-cover"
              alt={`Image principale de ${title}`}
              src={images.main}
            />
          </div>

          {/* Première colonne d'images secondaires */}
          <div className="h-[250px] xs:h-[300px] sm:h-[400px] md:h-[535px] w-[150px] xs:w-[200px] sm:w-[250px] md:w-[336px] flex-shrink-0 flex flex-col items-start justify-start gap-4">
            <img
              className="self-stretch flex-1 relative rounded-[12px] overflow-hidden object-cover"
              alt={`Image secondaire 1 de ${title}`}
              src={images.secondary[0]}
            />
            <img
              className="self-stretch flex-1 relative rounded-[12px] overflow-hidden object-cover"
              alt={`Image secondaire 2 de ${title}`}
              src={images.secondary[1]}
            />
          </div>

          {/* Deuxième colonne d'images secondaires */}
          <div className="h-[250px] xs:h-[300px] sm:h-[400px] md:h-[535px] w-[150px] xs:w-[200px] sm:w-[250px] md:w-[336px] flex-shrink-0 flex flex-col items-start justify-start gap-4">
            <img
              className="self-stretch flex-1 relative rounded-[12px] overflow-hidden object-cover"
              alt={`Image secondaire 3 de ${title}`}
              src={images.secondary[2]}
            />
            <img
              className="self-stretch flex-1 relative rounded-[12px] overflow-hidden object-cover"
              alt={`Image secondaire 4 de ${title}`}
              src={images.secondary[3]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventSection;
