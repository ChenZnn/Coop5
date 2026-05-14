"use client";
import type { NextPage } from 'next';
import { motion } from "framer-motion";
import Link from "next/link";

const ButtonJoinUs: NextPage = () => {
  return (
    <Link href="/rejoindre" passHref>
      <motion.button
        // Classe générale avec suppression du positionnement absolu
        className="flex justify-center items-center 
                   w-full max-w-[522px] h-[120px] sm:h-[150px] md:h-[193px] 
                   rounded-full border-2 px-[20px] sm:px-[40px] md:px-[64px] gap-[10px]
                   bg-white border-[#1D1D1F] shadow-[0px_16px_40px_0px_rgba(0,0,0,0.25)]
                   cursor-pointer"
        // Framer Motion animation variants
        initial="default"
        whileHover="hover"
        variants={{
          default: {
            backgroundColor: "#FFFFFF", // Couleur avant hover
            scale: 1, // Taille initiale
            boxShadow: "0px 16px 40px 0px rgba(0, 0, 0, 0.25)", // Ombre initiale
          },
          hover: {
            backgroundColor: "#0F9444", // Couleur pendant hover
            scale: 1, // Effet d'agrandissement
            boxShadow: "0px 20px 60px rgba(0, 0, 0, 0.4)", // Ombre pendant hover
          },
        }}
        transition={{
          type: "spring",
          mass: 1,
          stiffness: 52,
          damping: 12.5,
        }}
      >
        {/* Texte du bouton */}
        <motion.span
          variants={{
            default: { color: "#1D1D1F" }, // Couleur avant hover
            hover: { color: "#FFFFFF" },  // Couleur pendant hover
          }}
          className="font-poppins font-medium text-[24px] sm:text-[36px] md:text-[54px] leading-[30px] sm:leading-[45px] md:leading-[65px] tracking-[0%] w-full max-w-[394px] text-center"
        >
          Nous rejoindre
        </motion.span>
      </motion.button>
    </Link>
  );
};

export default ButtonJoinUs;
