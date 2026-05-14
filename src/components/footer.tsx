"use client";
import type { NextPage } from 'next';
import Link from "next/link";
import { motion } from "framer-motion";

const Footer: NextPage = () => {
  return (
    <div className="w-full bg-white flex justify-center">
      {/* Center all footer content */}
      <div className="w-full max-w-[1400px] m-auto flex-col justify-start items-center inline-flex">
        <div className="w-full min-h-[500px] py-8 sm:py-12 md:py-0 md:h-[500px] flex flex-col justify-start items-center md:flex-row">
          {/* Left side - Title and Icon */}
          <div className="grow shrink basis-0 flex-col justify-center items-start gap-4 text-center md:text-left">
            <div className="self-stretch text-[#1d1d1f] text-[30px] sm:text-[40px] lg:text-[54px] font-medium font-['Poppins'] leading-[40px] sm:leading-[50px] lg:leading-[65px]">
              Ensemble, construisons un avenir durable.
            </div>
            <div data-svg-wrapper className="mt-4">
              <svg
                width="80"
                height="24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="cursor-pointer"
              >
                <path
                  d="M1.88889 9.55556V14.4444H5.22222V23H9.66666V14.4444H13L14.1111 9.55556H9.66666V7.11111C9.66666 6.78696 9.78373 6.47608 9.9921 6.24687C10.2005 6.01766 10.4831 5.88889 10.7778 5.88889H14.1111V1H10.7778C9.30435 1 7.89127 1.64385 6.8494 2.7899C5.80753 3.93596 5.22222 5.49034 5.22222 7.11111V9.55556H1.88889Z"
                  stroke="#0F9444"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M73.5 6.5H73.51M63 2H73C75.7614 2 78 4.23858 78 7V17C78 19.7614 75.7614 22 73 22H63C60.2386 22 58 19.7614 58 17V7C58 4.23858 60.2386 2 63 2ZM72 11.37C72.1234 12.2022 71.9813 13.0522 71.5938 13.799C71.2063 14.5458 70.5931 15.1514 69.8416 15.5297C69.0901 15.9079 68.2384 16.0396 67.4078 15.9059C66.5771 15.7723 65.8098 15.3801 65.2148 14.7852C64.6199 14.1902 64.2277 13.4229 64.0941 12.5922C63.9604 11.7616 64.0921 10.9099 64.4703 10.1584C64.8486 9.40685 65.4542 8.79374 66.201 8.40624C66.9478 8.01874 67.7978 7.87659 68.63 8C69.4789 8.12588 70.2649 8.52146 70.8717 9.12831C71.4785 9.73515 71.8741 10.5211 72 11.37Z"
                  stroke="#0F9444"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Right side - Button (Maintenant intégré directement) */}
          <div className="grow shrink basis-0 self-stretch flex justify-center md:justify-end items-center mt-4 md:mt-0 px-4 sm:px-0">
            {/* Bouton "Nous rejoindre" intégré directement ici */}
            <Link href="/rejoindre" passHref>
              <motion.button
                className="flex justify-center items-center 
                         w-full sm:max-w-[400px] md:max-w-[522px] h-[100px] sm:h-[130px] md:h-[193px] 
                         rounded-full border-2 px-[20px] sm:px-[40px] md:px-[64px] gap-[10px]
                         bg-white border-[#1D1D1F] shadow-[0px_16px_40px_0px_rgba(0,0,0,0.25)]
                         cursor-pointer"
                initial="default"
                whileHover="hover"
                variants={{
                  default: {
                    backgroundColor: "#FFFFFF",
                    scale: 1,
                    boxShadow: "0px 16px 40px 0px rgba(0, 0, 0, 0.25)",
                  },
                  hover: {
                    backgroundColor: "#0F9444",
                    scale: 1.02,
                    boxShadow: "0px 20px 60px rgba(0, 0, 0, 0.4)",
                  },
                }}
                transition={{
                  type: "spring",
                  mass: 1,
                  stiffness: 52,
                  damping: 12.5,
                }}
              >
                <motion.span
                  variants={{
                    default: { color: "#1D1D1F" },
                    hover: { color: "#FFFFFF" },
                  }}
                  className="font-poppins font-medium text-[20px] sm:text-[30px] md:text-[40px] lg:text-[54px] 
                           leading-[30px] sm:leading-[40px] md:leading-[50px] lg:leading-[65px] 
                           tracking-[0%] w-full max-w-[394px] text-center"
                >
                  Nous rejoindre
                </motion.span>
              </motion.button>
            </Link>
          </div>
        </div>

        <div className="self-stretch pb-16 sm:pb-24 md:pb-32 flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-12 px-4 sm:px-6 md:px-0">
          {/* Navigation Links */}
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="text-[#1d1d1f] text-2xl font-normal font-['Poppins'] leading-[34px]">
              Navigation
            </div>
            <div className="flex flex-col gap-4">
              {["Accueil", "Ressourcerie", "Épicerie", "Ateliers", "Animations", "À propos", "Actus"].map((item) => (
                <div
                  key={item}
                  className="text-[#75757a] text-base font-normal font-['Poppins'] leading-snug"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Postal Address */}
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="text-[#1d1d1f] text-2xl font-normal font-['Poppins'] leading-[34px]">
              Adresse postale
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-[#75757a] text-base font-normal font-['Poppins'] leading-snug">
                Coop 5 pour 100
              </div>
              <div className="text-[#75757a] text-base font-normal font-['Poppins'] leading-snug">
                33 route de Trouville
              </div>
              <div className="text-[#75757a] text-base font-normal font-['Poppins'] leading-snug">
                14 000 CAEN
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="text-[#1d1d1f] text-2xl font-normal font-['Poppins'] leading-[34px]">
              Contact
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-[#75757a] text-base font-normal font-['Poppins'] leading-snug">
                09 81 12 16 73
              </div>
              <div className="text-[#75757a] text-base font-normal font-['Poppins'] leading-snug">
                contact@coop5pour100.com
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col justify-start items-start gap-4 w-full md:w-auto">
            <div className="text-[#1d1d1f] text-2xl font-normal font-['Poppins'] leading-[34px]">
              Newsletter
            </div>
            <div className="w-full max-w-[338px] flex items-center p-4 border border-[#75757a] rounded-[999px] gap-2.5">
              <input
                className="flex-1 text-[#75757a] text-base font-normal font-['Poppins'] leading-snug outline-none bg-transparent"
                placeholder="Votre email"
              />
              <div data-svg-wrapper className="cursor-pointer">
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.53 20.47C8.82 20.76 8.82 21.24 8.53 21.53C8.24 21.82 7.76 21.82 7.47 21.53L3.47 17.53C3.18 17.24 3.18 16.76 3.47 16.47L7.47 12.47C7.76 12.18 8.24 12.18 8.53 12.47C8.82 12.76 8.82 13.24 8.53 13.53L5.81 16.25H15C17.9 16.25 20.25 13.9 20.25 11C20.25 8.1 17.9 5.75 15 5.75H5C4.59 5.75 4.25 5.41 4.25 5C4.25 4.59 4.59 4.25 5 4.25H15C18.73 4.25 21.75 7.27 21.75 11C21.75 14.73 18.73 17.75 15 17.75H5.81L8.53 20.47Z"
                    fill="#75757A"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="w-full flex justify-center bg-[#fff]">
          <div className="w-full max-w-[1400px] h-auto min-h-[49px] flex flex-col sm:flex-row items-center justify-between py-4 sm:py-0 px-4 sm:px-0">
            {/* Left aligned text */}
            <div className="w-full max-w-[400px] h-auto text-[#75757A] text-[14px] sm:text-[16px] md:text-[19px] leading-[28.5px] font-light font-['Poppins'] mb-4 sm:mb-0">
              © 2025 Coop5pour100. All Rights Reserved.
            </div>

            {/* Right aligned button */}
            <button className="w-full sm:w-[200px] h-[49px] gap-[10px] px-[20px] py-[10px] rounded-full bg-[#F5F5F7] flex justify-center items-center">
              <span className="w-full sm:w-[160px] h-auto text-[#1D1D1F] text-[14px] sm:text-[16px] md:text-[19px] leading-[28.5px] font-light font-['Poppins']">
                Manage Cookies
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
