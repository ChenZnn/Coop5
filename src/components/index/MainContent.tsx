"use client";
import type { NextPage } from 'next';
import Image from "next/image";

interface BlockText {
  title: string;
  description: string;
}

interface MainContentProps {
  texts: {
    ressourcerie: BlockText;
    epicerie: BlockText;
    animations: BlockText;
    ateliers: BlockText;
    ecolocation: BlockText;
    cafeCantine: BlockText;
  }
}

const MainContent: NextPage<MainContentProps> = ({ texts }) => {
  return (
    <div className="w-full relative flex flex-col items-center justify-center px-4 sm:px-8 text-left text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] text-[#1d1d1f] font-poppins">
      <div className="w-full max-w-[1400px] flex flex-col items-start justify-start gap-[16px] sm:gap-[24px] md:gap-[32px]">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] sm:gap-[24px] md:gap-[32px]">
          {/* Bloc 1 - La Ressourcerie */}
          <div 
            className="w-full rounded-xl h-[350px] sm:h-[400px] md:h-[433px] overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#89e0f2" }}
          >
            <Image 
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0" 
              width={800} 
              height={433} 
              alt="" 
              src="/images/Texture de fond.png" 
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              {texts.ressourcerie.title}
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              {texts.ressourcerie.description}
            </div>
            <Image 
              className="absolute top-[5px] left-[50%] translate-x-[-50%] w-[75%] sm:w-[70%] md:w-[65%] lg:w-[500px] h-auto object-contain z-[3]" 
              width={582} 
              height={431} 
              alt="Ressourcerie" 
              src="/images/Brocante.png" 
            />
          </div>
          
          {/* Bloc 2 - L'épicerie */}
          <div 
            className="w-full rounded-xl h-[350px] sm:h-[400px] md:h-[433px] overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#f2bd89" }}
          >
            <Image 
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0" 
              width={800} 
              height={433} 
              alt="" 
              src="/images/Texture de fond.png" 
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              {texts.epicerie.title}
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              {texts.epicerie.description}
            </div>
            <Image 
              className="absolute top-[20px] left-[50%] translate-x-[-50%] w-[75%] sm:w-[70%] md:w-[60%] lg:w-[400px] h-auto object-contain z-[3]" 
              width={451} 
              height={285} 
              alt="Épicerie" 
              src="/images/Epicerie.png" 
            />
          </div>
          
          {/* Bloc 3 - Les Animations */}
          <div 
            className="w-full rounded-xl h-[350px] sm:h-[400px] md:h-[433px] overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#f2dd89" }}
          >
            <Image 
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0" 
              width={800} 
              height={433} 
              alt="" 
              src="/images/Texture de fond.png" 
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              {texts.animations.title}
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              {texts.animations.description}
            </div>
            <Image 
              className="absolute top-[30px] left-[50%] translate-x-[-50%] w-[70%] sm:w-[65%] md:w-[60%] lg:w-[380px] h-auto object-contain z-[3]" 
              width={448} 
              height={313} 
              alt="Animations" 
              src="/images/illustration-Animations.png" 
            />
          </div>
          
          {/* Bloc 4 - Les Ateliers */}
          <div 
            className="w-full rounded-xl h-[350px] sm:h-[400px] md:h-[433px] overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#f2899e" }}
          >
            <Image 
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0" 
              width={800} 
              height={433} 
              alt="" 
              src="/images/Texture de fond.png" 
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              {texts.ateliers.title}
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              {texts.ateliers.description}
            </div>
            <Image 
              className="absolute top-[15px] left-[50%] translate-x-[-50%] w-[70%] sm:w-[65%] md:w-[60%] lg:w-[420px] h-auto object-contain z-[3]" 
              width={498} 
              height={348} 
              alt="Ateliers" 
              src="/images/illustration-Attelier.png" 
            />
          </div>
          
          {/* Bloc 5 - L'écolocation */}
          <div 
            className="w-full rounded-xl h-[350px] sm:h-[400px] md:h-[433px] overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#89f2b3" }}
          >
            <Image 
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0" 
              width={800} 
              height={433} 
              alt="" 
              src="/images/Texture de fond.png" 
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              {texts.ecolocation.title}
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              {texts.ecolocation.description}
            </div>
            <Image 
              className="absolute top-[40px] left-[50%] translate-x-[-50%] w-[60%] sm:w-[55%] md:w-[50%] lg:w-[280px] h-auto object-contain z-[3]" 
              width={394} 
              height={246} 
              alt="Écolocation" 
              src="/images/illustration-Ecolocation.png" 
            />
          </div>
          
          {/* Bloc 6 - Le Café-Cantine */}
          <div 
            className="w-full rounded-xl h-[350px] sm:h-[400px] md:h-[433px] overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#89b8f2" }}
          >
            <Image 
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0" 
              width={800} 
              height={433} 
              alt="" 
              src="/images/Texture de fond.png" 
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              {texts.cafeCantine.title}
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              {texts.cafeCantine.description}
            </div>
            <Image 
              className="absolute top-[30px] left-[50%] translate-x-[-50%] w-[75%] sm:w-[70%] md:w-[60%] lg:w-[480px] h-auto object-contain z-[3]" 
              width={527} 
              height={293} 
              alt="Café-Cantine" 
              src="/images/Restaurant.png" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
