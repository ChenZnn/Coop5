// components/rejoindre/frame38228.tsx
'use client';

import type { NextPage } from 'next';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// Définition des interfaces avec les propriétés correctement définies
interface ButtonProps {
  label: string;
  icon: string;
  color: string;
  link?: string; // Marqué comme optionnel
  newTab?: boolean; // Marqué comme optionnel
}

interface Frame38228Props {
  title?: string;
  buttons: ButtonProps[];
}

const Frame38228: NextPage<Frame38228Props> = ({ title, buttons }) => {
  // Si aucun bouton n'est fourni, utiliser les valeurs par défaut
  const defaultButtons: ButtonProps[] = [
    { 
      label: 'Nous écrire', 
      icon: '/images/rejoindre/mail.svg', 
      color: '#0F9444',
      link: '#', 
      newTab: false 
    },
    { 
      label: 'Nous appeler', 
      icon: '/images/rejoindre/phone.svg', 
      color: '#0F9444',
      link: '#',
      newTab: false 
    },
    { 
      label: 'Vous engager', 
      icon: '/images/rejoindre/handShake.svg', 
      color: '#0F9444',
      link: '#', 
      newTab: false 
    },
    { 
      label: 'Nous soutenir', 
      icon: '/images/rejoindre/heart.svg', 
      color: '#0F9444',
      link: '#', 
      newTab: false 
    },
  ];

  const displayButtons = buttons && buttons.length > 0 ? buttons : defaultButtons;

  return (
    <div className="w-full py-12">
      {title && (
        <h2 className="text-center text-4xl font-bold mb-10">{title}</h2>
      )}
      <div className="w-full flex flex-wrap justify-center gap-4">
        {displayButtons.map((button, index) => (
          <Link 
            href={button.link || "#"} 
            key={index}
            target={button.newTab ? "_blank" : "_self"}
            style={{ textDecoration: 'none' }}
            passHref
          >
            <motion.div
              className="relative flex justify-center items-center w-[692px] h-[193px] rounded-full border-2 px-[64px] bg-white border-[#1D1D1F] shadow-lg overflow-hidden cursor-pointer"
              initial="default"
              whileHover="hover"
              whileTap="tap"
              variants={{
                default: { 
                  backgroundColor: '#FFFFFF', 
                  scale: 1, 
                  boxShadow: '0px 16px 40px 0px rgba(0,0,0,0.25)' 
                },
                hover: { 
                  backgroundColor: button.color, 
                  scale: 1, 
                  boxShadow: '0px 20px 60px rgba(0,0,0,0.4)' 
                },
                tap: { 
                  backgroundColor: button.color, 
                  scale: 1,
                  boxShadow: '0px 20px 60px rgba(0,0,0,0.4)' 
                }
              }}
              transition={{ type: 'spring', mass: 1, stiffness: 100, damping: 15 }}
            >
              <div className="relative flex items-center justify-center w-full">
                <motion.div
                  className="flex items-center"
                  variants={{
                    default: { x: 0 },
                    hover: { x: -20 },
                    tap: { x: -20 }
                  }}
                >
                  <motion.span
                    className="font-poppins font-medium text-[54px] leading-[65px]"
                    variants={{
                      default: { color: '#1D1D1F' },
                      hover: { color: '#FFFFFF' },
                      tap: { color: '#FFFFFF' }
                    }}
                  >
                    {button.label}
                  </motion.span>
                  
                  <motion.div
                    className="ml-[10px]"
                    initial={{ opacity: 0, scale: 0.5 }}
                    variants={{
                      default: { 
                        opacity: 0,
                        scale: 0.5,
                      },
                      hover: { 
                        opacity: 1,
                        scale: 1,
                      },
                      tap: { 
                        opacity: 1,
                        scale: 1,
                      }
                    }}
                    transition={{ 
                      type: 'spring', 
                      stiffness: 300, 
                      damping: 20 
                    }}
                  >
                    <Image
                      src={button.icon}
                      alt={button.label}
                      width={65}
                      height={65}
                      priority
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Frame38228;
