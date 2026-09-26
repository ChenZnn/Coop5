"use client";
import type { NextPage } from 'next';
import Image from "next/image";
import Link from "next/link";

const MainContent: NextPage = () => {
  return (
    <div className="w-full relative flex flex-col items-center justify-center px-4 sm:px-6 lg:px-0 text-left text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] text-[#1d1d1f] font-poppins">
      <div className="w-full max-w-[1400px] flex flex-col items-start justify-start gap-[16px] sm:gap-[24px] md:gap-[32px]">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          {/* Bloc 1 - La Ressourcerie */}
          <Link
            href="/ressourcerie"
            className="w-full rounded-xl overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#89e0f2" }}
          >
            <Image
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0"
              width={800}
              height={433}
              alt=""
              src="/images/Texture de fond.png"
            />
            <Image
              className="relative z-[3] block mx-auto w-[75%] sm:w-[70%] md:w-[65%] lg:w-[500px] h-auto object-contain"
              width={582}
              height={431}
              alt="Ressourcerie"
              src="/images/Brocante.png"
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              La Ressourcerie
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              Donnez une seconde vie aux objets du quotidien.
            </div>
          </Link>

          {/* Bloc 2 - L'épicerie */}
          <Link
            href="/epicerie"
            className="w-full rounded-xl overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#f2bd89" }}
          >
            <Image
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0"
              width={800}
              height={433}
              alt=""
              src="/images/Texture de fond.png"
            />
            <Image
              className="relative z-[3] block mx-auto w-[75%] sm:w-[70%] md:w-[60%] lg:w-[400px] h-auto object-contain"
              width={451}
              height={285}
              alt="Épicerie"
              src="/images/Epicerie.png"
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              L'Épicerie
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              Des produits locaux et biologiques à prix solidaires.
            </div>
          </Link>

          {/* Bloc 3 - Les Animations */}
          <Link
            href="/animations"
            className="w-full rounded-xl overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#f2dd89" }}
          >
            <Image
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0"
              width={800}
              height={433}
              alt=""
              src="/images/Texture de fond.png"
            />
            <Image
              className="relative z-[3] block mx-auto w-[70%] sm:w-[65%] md:w-[60%] lg:w-[380px] h-auto object-contain"
              width={448}
              height={313}
              alt="Animations"
              src="/images/illustration-Animations.png"
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              Les Animations
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              Des ateliers et événements pour toute la famille.
            </div>
          </Link>

          {/* Bloc 4 - Les Ateliers */}
          <Link
            href="/ateliers"
            className="w-full rounded-xl overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#f2899e" }}
          >
            <Image
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0"
              width={800}
              height={433}
              alt=""
              src="/images/Texture de fond.png"
            />
            <Image
              className="relative z-[3] block mx-auto w-[70%] sm:w-[65%] md:w-[60%] lg:w-[420px] h-auto object-contain"
              width={498}
              height={348}
              alt="Ateliers"
              src="/images/illustration-Attelier.png"
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              Les Ateliers
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              Apprenez, créez et partagez des savoir-faire.
            </div>
          </Link>

          {/* Bloc 5 - L'écolocation */}
          <Link
            href="/ecolocation"
            className="w-full rounded-xl overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#89f2b3" }}
          >
            <Image
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0"
              width={800}
              height={433}
              alt=""
              src="/images/Texture de fond.png"
            />
            <Image
              className="relative z-[3] block mx-auto w-[60%] sm:w-[55%] md:w-[50%] lg:w-[280px] h-auto object-contain"
              width={394}
              height={246}
              alt="Écolocation"
              src="/images/illustration-Ecolocation.png"
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              L'Écolocation
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              Louez du matériel écologique entre voisins.
            </div>
          </Link>

          {/* Bloc 6 - Le Café-Cantine */}
          <Link
            href="/cafe-cantine"
            className="w-full rounded-xl overflow-hidden flex flex-col items-start justify-end p-4 box-border relative gap-[8px]"
            style={{ backgroundColor: "#89b8f2" }}
          >
            <Image
              className="absolute top-0 left-0 rounded-xl w-full h-full object-cover z-0"
              width={800}
              height={433}
              alt=""
              src="/images/Texture de fond.png"
            />
            <Image
              className="relative z-[3] block mx-auto w-[75%] sm:w-[70%] md:w-[60%] lg:w-[480px] h-auto object-contain"
              width={527}
              height={293}
              alt="Café-Cantine"
              src="/images/Restaurant.png"
            />
            <div className="self-stretch relative leading-[1.2] font-medium z-[1]">
              Le Café-Cantine
            </div>
            <div className="self-stretch relative text-[18px] sm:text-[20px] md:text-[24px] leading-[1.4] z-[2]">
              Mangez sain et local dans un cadre convivial.
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
