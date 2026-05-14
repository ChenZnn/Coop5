import type { NextPage } from 'next';

const CollectionSection: NextPage = () => {
  return (
    <div className="w-full relative flex flex-row flex-wrap items-start justify-center md:justify-start content-start p-4 md:p-0 pb-8 box-border gap-4 max-w-[1400px] text-left text-[20px] text-white font-poppins">
      <div className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(50%-8px)] h-[300px] sm:h-[400px] md:h-[500px] rounded-[12px] overflow-hidden flex-shrink-0 flex flex-col items-start justify-end p-4 sm:p-6 md:p-8 box-border relative">
        <img src="/images/ressourcerie/Collection-Image.png" alt="Collecte à domicile" className="absolute top-0 left-0 w-full h-full object-cover" />
        <div className="relative z-10 bg-black bg-opacity-30 p-3 rounded-lg">
        </div>
      </div>

      <div className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(50%-8px)] h-[300px] sm:h-[400px] md:h-[500px] rounded-[12px] overflow-hidden flex-shrink-0 flex flex-col items-start justify-end p-4 sm:p-6 md:p-8 box-border relative">
        <img src="/images/ressourcerie/Collection-Image-1.png" alt="Déchetterie de Mouen" className="absolute top-0 left-0 w-full h-full object-cover" />
        <div className="relative z-10 bg-black bg-opacity-30 p-3 rounded-lg">
        </div>
      </div>

      <div className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(50%-8px)] h-[300px] sm:h-[400px] md:h-[500px] rounded-[12px] overflow-hidden flex-shrink-0 flex flex-col items-start justify-end p-4 sm:p-6 md:p-8 box-border relative">
        <img src="/images/ressourcerie/Collection-Image-2.png" alt="Déchetterie de Colombelles" className="absolute top-0 left-0 w-full h-full object-cover" />
        <div className="relative z-10 bg-black bg-opacity-30 p-3 rounded-lg">
        </div>
      </div>

      <div className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(50%-8px)] h-[300px] sm:h-[400px] md:h-[500px] rounded-[12px] overflow-hidden flex-shrink-0 flex flex-col items-start justify-end p-4 sm:p-6 md:p-8 box-border relative">
        <img src="/images/ressourcerie/Collection-Image-3.png" alt="Déchetterie de Fleury-sur-Orne" className="absolute top-0 left-0 w-full h-full object-cover" />
        <div className="relative z-10 bg-black bg-opacity-30 p-3 rounded-lg">
        </div>
      </div>
    </div>
  );
};

export default CollectionSection;
