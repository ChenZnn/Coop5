"use client";
import { useState, useEffect } from 'react';
import type { NextPage } from 'next';
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { Global, css } from '@emotion/react';

interface CarouselImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface CarouselProps {
  images: CarouselImage[];
  autoplay?: boolean;
  autoplayDelay?: number;
  showNavigation?: boolean;
  showPagination?: boolean;
  effect?: 'slide' | 'fade';
  loop?: boolean;
  spaceBetween?: number;
  className?: string;
  imageWidth?: number;
  imageHeight?: number;
}

const Carousel: NextPage<CarouselProps> = ({
  images,
  autoplay = true,
  autoplayDelay = 5000,
  showNavigation = true,
  showPagination = true,
  effect = 'slide',
  loop = true,
  spaceBetween = 32,
  className = '',
  imageWidth = 1200,
  imageHeight = 680,
}) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const swiperModules = [
    Navigation,
    FreeMode,
    ...(showPagination ? [Pagination] : []),
    ...(autoplay ? [Autoplay] : []),
    ...(effect === 'fade' ? [EffectFade] : []),
  ];

  return (
    <>
      {/* Styles globaux pour les composants Swiper */}
      <Global
        styles={css`
          .swiper-button-next,
          .swiper-button-prev {
            color: white !important;
            background: rgba(0, 0, 0, 0.3) !important;
            width: 44px !important;
            height: 44px !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            z-index: 20 !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
            transition: all 0.3s ease-in-out !important;
          }
          
          .swiper-button-next:hover,
          .swiper-button-prev:hover {
            background: rgba(0, 0, 0, 0.5) !important;
          }
          
          .swiper-button-next:after,
          .swiper-button-prev:after {
            font-size: 20px !important;
          }
          
          .swiper-button-disabled {
            opacity: 0.35 !important;
            cursor: auto !important;
            pointer-events: none !important;
          }
          
          .swiper-pagination-bullet {
            width: 10px !important;
            height: 10px !important;
            background: #fff !important;
            opacity: 0.5 !important;
          }
          
          .swiper-pagination-bullet-active {
            opacity: 1 !important;
            background: #fff !important;
          }

          /* Configuration pour l'aperçu amélioré des côtés */
          .carousel-swiper {
            overflow: visible !important;
            width: 100% !important;
            padding: 0 60px !important;
            margin: 0 auto !important;
            position: relative !important;
            max-width: 90vw !important;
          }
          
          /* Container principal */
          .carousel-container {
            overflow: visible !important; /* Autoriser le défilement horizontal */
            position: relative !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 auto !important;
            padding: 3rem 0 !important;
          }
          
          /* Conteneur interne pour gérer l'overflow approprié */
          .carousel-inner-container {
            overflow: visible !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            position: relative !important;
          }
          
          /* Style des slides avec meilleure visibilité */
          .carousel-swiper .swiper-slide {
            width: auto !important;
            visibility: visible !important;
            opacity: 0.4 !important;
            transform: scale(0.85) !important;
            transition: all 0.3s ease !important;
            pointer-events: auto !important;
            display: flex !important;
            justify-content: center !important;
            cursor: pointer !important;
          }
          
          /* Slide actif - centré et pleine taille */
          .carousel-swiper .swiper-slide-active {
            opacity: 1 !important;
            transform: scale(1) !important;
            z-index: 10 !important;
          }
          
          /* Amélioration pour les slides adjacents */
          .carousel-swiper .swiper-slide-prev,
          .carousel-swiper .swiper-slide-next {
            visibility: visible !important;
            opacity: 0.7 !important;
            transform: scale(0.9) !important;
            z-index: 5 !important;
          }

          /* Retirer le débordement */
          .carousel-swiper {
            position: relative !important;
          }

          /* Version responsive avec aperçu amélioré */
          @media (max-width: 1440px) {
            .image-container {
              width: 1000px !important;
              height: 570px !important;
            }
            .carousel-swiper {
              width: calc(1000px + 320px) !important;
            }
          }
          
          @media (max-width: 1280px) {
            .image-container {
              width: 900px !important;
              height: 510px !important;
            }
            .carousel-swiper {
              width: calc(900px + 300px) !important;
            }
          }
          
          @media (max-width: 1024px) {
            .image-container {
              width: 750px !important;
              height: 425px !important;
            }
            .carousel-swiper {
              width: calc(750px + 250px) !important;
            }
            
            .swiper-button-next {
              right: -40px !important;
            }
            
            .swiper-button-prev {
              left: -40px !important;
            }
          }
          
          @media (max-width: 768px) {
            .carousel-container {
              padding: 24px 0 !important;
            }
            
            .image-container {
              width: 650px !important;
              height: 370px !important;
            }
            .carousel-swiper {
              width: calc(650px + 180px) !important;
            }
            
            .swiper-button-next, 
            .swiper-button-prev {
              width: 36px !important;
              height: 36px !important;
            }
            
            .swiper-button-next:after,
            .swiper-button-prev:after {
              font-size: 16px !important;
            }
          }
          
          @media (max-width: 640px) {
            .image-container {
              width: 90vw !important;
              height: 51vw !important;
            }
            .carousel-swiper {
              width: 100vw !important;
            }
            
            .swiper-button-next, 
            .swiper-button-prev {
              width: 32px !important;
              height: 32px !important;
            }
            
            .swiper-button-next:after,
            .swiper-button-prev:after {
              font-size: 14px !important;
            }
          }
        `}
      />

      <div className={`relative bg-white carousel-container ${className}`}>
        <div className="carousel-inner-container">
          <Swiper
            modules={swiperModules}
            spaceBetween={spaceBetween}
            slidesPerView="auto"
            centeredSlides={true}
            loop={loop}
            effect={effect === 'fade' ? 'fade' : 'slide'}
            autoplay={autoplay ? {
              delay: autoplayDelay,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            } : false}
            pagination={showPagination ? { clickable: true } : false}
            navigation={showNavigation ? {
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
              disabledClass: 'swiper-button-disabled'
            } : false}
            className="carousel-swiper"
            watchSlidesProgress={true}
            slideToClickedSlide={true}
            speed={800}
            loopAdditionalSlides={3}
            initialSlide={0}
            breakpoints={{
              0: {
                spaceBetween: 16,
                slidesPerView: 'auto',
                freeMode: {
                  enabled: true,
                  momentum: true,
                  momentumRatio: 1.5,
                  momentumVelocityRatio: 1.2
                }
              },
              480: {
                spaceBetween: 20,
                slidesPerView: 'auto',
                freeMode: {
                  enabled: true,
                  momentum: true,
                  momentumRatio: 1.5,
                  momentumVelocityRatio: 1.2
                }
              },
              640: {
                spaceBetween: 24,
                slidesPerView: 'auto',
                freeMode: {
                  enabled: true,
                  momentum: true,
                  momentumRatio: 1.5,
                  momentumVelocityRatio: 1.2
                }
              },
              768: {
                spaceBetween: 28,
                slidesPerView: 'auto',
                freeMode: {
                  enabled: true,
                  momentum: true,
                  momentumRatio: 1.5,
                  momentumVelocityRatio: 1.2
                }
              },
              1024: {
                spaceBetween: 32,
                slidesPerView: 'auto',
                freeMode: {
                  enabled: true,
                  momentum: true,
                  momentumRatio: 1.5,
                  momentumVelocityRatio: 1.2
                }
              },
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="overflow-hidden rounded-xl flex justify-center">
                  <div 
                    className="relative rounded-xl overflow-hidden image-container"
                    style={{
                      width: `${imageWidth}px`, 
                      height: `${imageHeight}px`,
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill={true}
                      className="rounded-xl object-cover"
                      priority={index === 0}
                      sizes={`(max-width: 640px) 90vw, (max-width: 768px) 650px, (max-width: 1024px) 750px, (max-width: 1280px) 900px, (max-width: 1440px) 1000px, ${imageWidth}px`}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
            {/* Ajout explicite des boutons de navigation en dehors de Swiper pour un meilleur contrôle */}
            {showNavigation && (
              <>
                <div className="swiper-button-prev"></div>
                <div className="swiper-button-next"></div>
              </>
            )}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default Carousel;
