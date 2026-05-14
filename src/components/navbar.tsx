"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { NextPage } from 'next';

const Navbar: NextPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Gestion du scroll pour un effet de navbar fixe avec transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    // Initialiser l'état si la page est déjà scrollée au chargement
    if (typeof window !== "undefined") {
      setScrolled(window.scrollY > 10);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  // Empêcher le défilement du body quand le menu mobile est ouvert
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "auto";
      }
    };
  }, [isMenuOpen]);

  // Fermer le menu mobile lors du changement de route
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/ressourcerie", label: "Ressourcerie" },
    { href: "/cafe-cantine", label: "Café-cantine" },
    { href: "/epicerie", label: "Épicerie" },
    { href: "/ateliers", label: "Ateliers" },
    { href: "/animations", label: "Animations" },
    { href: "/ecolocation", label: "Ecolocation" },
  ];

  const secondaryLinks = [
    { href: "/about", label: "À propos" },
    { href: "/actus", label: "Actus" },
  ];

  const footerLinks = [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/politique-confidentialite", label: "Confidentialité" },
  ];

  const currentYear = new Date().getFullYear();

  const isLinkActive = (href: string): boolean => pathname === href;

  return (
    <header 
      className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 
        ${scrolled ? "shadow-md backdrop-blur-lg bg-white/90" : "bg-white"} 
        ${isMenuOpen ? "h-screen bg-white" : "h-[98px]"} 
        px-4 sm:px-8 md:px-16 py-[25px]`}
    >
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="relative mr-4 md:mr-[148px]">
          <Link href="/" aria-label="Accueil">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M11.0466 37.2217C10.9307 37.2314 10.8095 37.0894 10.6808 37.0639C10.5702 37.0423 10.3855 37.0493 10.3419 37.115C10.2802 37.2102 10.259 37.4213 10.322 37.4927C10.6116 37.8189 11.0035 37.9405 11.4301 37.8683C11.8404 37.7982 12.164 37.5932 12.3081 37.1666C12.5871 36.3415 12.0176 35.7174 11.018 35.7989C10.9757 35.5115 11.0995 35.4168 11.349 35.4295C11.5094 35.4379 11.6712 35.4335 11.8316 35.4251C12.0392 35.4141 12.2305 35.3242 12.1785 35.0977C12.1507 34.9756 11.9687 34.8187 11.8413 34.8037C11.5002 34.7631 11.1489 34.7706 10.8056 34.8019C10.6857 34.8129 10.5054 34.9306 10.4781 35.0329C10.3833 35.3881 10.3229 35.757 10.289 36.1242C10.2634 36.3983 10.5662 36.5755 10.8258 36.4658C10.8941 36.4371 10.962 36.3635 11.0228 36.371C11.2172 36.3952 11.4671 36.39 11.5826 36.5072C11.6813 36.6073 11.7034 36.9317 11.6165 37.0295C11.498 37.1622 11.2463 37.2045 11.0466 37.2217Z"
                fill="white"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M48 23.9998C48 37.2552 37.2544 48 24 48C10.7452 48 0 37.2547 0 23.9998C0 10.7448 10.7452 1.35594e-08 24 1.35594e-08C37.2544 -0.000440746 48 10.7448 48 23.9998Z"
                fill="#3AAD68"
              />
              <path
                d="M10.8338 36.0228C10.6328 36.0228 10.5019 35.9333 10.4459 35.7575L10.4203 35.6799L9.74289 35.8584L9.76934 35.9439C9.90994 36.3961 10.2687 36.6452 10.7809 36.6452C11.4433 36.6452 11.9061 36.2115 11.9061 35.5895C11.9061 34.9817 11.4865 34.574 10.862 34.574C10.8007 34.574 10.7187 34.5784 10.6425 34.589L10.6508 34.2228H11.8083V33.6238H10.0025L9.96988 35.3612L10.0973 35.2986C10.2612 35.2189 10.4662 35.1735 10.6597 35.1735C10.8787 35.1735 11.2459 35.2325 11.2459 35.6297C11.2454 35.8571 11.0727 36.0228 10.8338 36.0228Z"
                fill="white"
              />
              <path
                d="M14.1923 35.4384H14.4709C15.0456 35.4384 15.7054 35.3335 15.7054 34.5211C15.7054 33.9429 15.2991 33.6238 14.5603 33.6238H13.5083V36.598H14.1928V35.4384H14.1923ZM14.1923 34.2228H14.4709C14.9341 34.2228 14.9967 34.3775 14.9967 34.5286C14.9967 34.7896 14.7922 34.8389 14.4145 34.8389H14.1923V34.2228Z"
                fill="white"
              />
              <path
                d="M17.4711 33.5519H17.4354C16.4913 33.5519 15.8319 34.1981 15.8319 35.1228C15.8319 36.0329 16.4913 36.669 17.4354 36.669H17.4372C18.3874 36.6518 19.0516 36.01 19.0516 35.1065C19.0512 34.1915 18.4011 33.5519 17.4711 33.5519ZM18.3425 35.091C18.3425 35.6535 17.9709 36.0462 17.4394 36.0462C16.91 36.0462 16.5407 35.6539 16.5407 35.091C16.5407 34.5604 16.9188 34.1756 17.4394 34.1756C17.963 34.1756 18.3425 34.5604 18.3425 35.091Z"
                fill="white"
              />
              <path
                d="M20.5943 36.669C21.3259 36.669 21.8368 36.181 21.8368 35.4829V33.6238H21.1523V35.467C21.1523 35.56 21.125 36.0228 20.5938 36.0228C20.0627 36.0228 20.0354 35.56 20.0354 35.467V33.6238H19.3509V35.4829C19.3518 36.1815 19.8626 36.669 20.5943 36.669Z"
                fill="white"
              />
              <path
                d="M22.9766 35.4097H23.2119L23.8775 36.5976H24.699L23.9207 35.3326C24.3028 35.2308 24.5342 34.9266 24.5342 34.5128C24.5342 33.9393 24.1234 33.6233 23.3768 33.6233H22.293V36.5976H22.9774V35.4097H22.9766ZM22.9766 34.2227H23.3318C23.6822 34.2227 23.8255 34.3056 23.8255 34.5092C23.8255 34.7631 23.6359 34.8112 23.2873 34.8112H22.9766V34.2227Z"
                fill="white"
              />
              <path
                d="M9.65651 38.6647L10.4776 39.4731L11.7162 38.6264V43.1261H13.0825V37.126H11.8845L9.65651 38.6647Z"
                fill="white"
              />
              <path
                d="M16.226 37.0269C15.2448 37.0269 13.5986 37.4297 13.5986 40.1258C13.5986 42.8224 15.2448 43.2248 16.226 43.2248C17.2071 43.2248 18.8537 42.8224 18.8537 40.1258C18.8537 37.4293 17.2071 37.0269 16.226 37.0269ZM16.226 42.1172C15.1289 42.1172 14.9654 40.8694 14.9654 40.1258C14.9654 39.3823 15.1289 38.1345 16.226 38.1345C17.323 38.1345 17.4874 39.3818 17.4874 40.1258C17.4874 40.8694 17.3234 42.1172 16.226 42.1172Z"
                fill="white"
              />
              <path
                d="M22.0272 37.0269C21.0461 37.0269 19.3994 37.4297 19.3994 40.1258C19.3994 42.8224 21.0461 43.2248 22.0272 43.2248C23.0083 43.2248 24.6545 42.8224 24.6545 40.1258C24.6545 37.4293 23.0087 37.0269 22.0272 37.0269ZM22.0272 42.1172C20.9301 42.1172 20.7662 40.8694 20.7662 40.1258C20.7662 39.3823 20.9301 38.1345 22.0272 38.1345C23.1242 38.1345 23.2886 39.3818 23.2886 40.1258C23.2886 40.8694 23.1247 42.1172 22.0272 42.1172Z"
                fill="white"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M38.6335 24.0364C38.5568 23.9976 38.4814 23.9561 38.3801 23.9015C38.7525 23.4894 39.121 23.124 39.441 22.7207C40.5102 21.3729 41.0352 19.8152 40.9964 18.1086C40.9091 14.3256 38.2633 11.3513 34.6015 10.8206C31.5567 10.3794 28.6196 11.8436 27.0919 14.5155C26.9376 14.7839 26.8036 14.8382 26.5462 14.6896C26.3973 14.6037 26.2298 14.5503 26.0707 14.4838C25.5404 14.2625 25.1045 14.3555 24.6814 14.7606C24.2622 15.1626 23.8638 15.5945 23.4023 15.9414C20.4449 18.1632 16.7676 17.2319 14.8402 14.6253C13.8917 13.3435 13.3641 11.9172 13.4104 10.3124C13.495 7.35847 15.705 4.31151 18.9648 3.84034C21.0818 3.53357 22.8589 4.29123 24.3147 5.7951C25.4527 6.97017 25.4285 6.99926 26.9491 6.41701C27.3528 6.26231 27.7605 6.11862 28.159 5.94981C28.6993 5.72061 28.836 5.29969 28.5124 4.81441C26.9107 2.41183 24.7026 0.820253 21.8615 0.344233C21.6896 0.315584 21.2431 0.259607 20.8116 0.210683C18.0921 0.571665 15.5168 1.38795 13.1645 2.5802C10.2771 5.27016 8.94821 8.54235 9.72482 12.4633C10.5054 16.3989 12.9869 18.9566 16.7059 20.3648C14.5242 23.6912 14.4515 27.0199 17.1348 30.0179C19.5911 32.7634 22.7139 33.0468 26.1006 31.6055C26.1006 31.7748 26.1011 31.9158 26.1006 32.0573C26.0782 36.7514 26.0539 42.9868 26.0367 47.9154C27.4044 47.8003 28.7394 47.5711 30.0322 47.2366C30.0331 47.0656 30.0335 46.9373 30.0335 46.9228C30.0322 45.5745 30.0269 44.2262 30.0335 42.8779C30.0538 39.0451 30.0278 35.2114 30.1247 31.3803C30.1798 29.1941 31.4651 27.4051 33.675 26.9996C36.3799 26.5033 38.9826 28.429 39.3198 31.1762C39.5591 33.1239 38.9416 34.7234 37.2482 35.7914C36.1829 36.4636 34.9982 36.531 33.783 36.2361C33.4864 36.1638 33.1774 36.1268 32.872 36.1145C32.4722 36.0982 32.1579 36.2961 31.9274 36.6125C31.5929 37.0727 31.2636 37.5364 30.9445 38.0071C30.4945 38.6731 30.6915 39.321 31.428 39.6348C35.6298 41.4248 40.6456 39.4233 42.5329 35.2502C44.4211 31.0748 42.7528 26.1145 38.6335 24.0364ZM22.8867 29.2924C20.0253 29.6419 18.2503 27.2799 18.3698 25.1092C18.2913 22.7639 20.2329 20.9696 22.2476 20.7329C25.0098 20.4076 26.6608 22.5576 26.7931 24.5322C26.9689 27.1732 25.0203 29.0319 22.8867 29.2924ZM33.6829 22.3901C31.4761 22.3866 29.613 20.8347 29.3062 18.6763C28.895 15.7858 30.9789 14.1559 33.0007 13.9752C35.777 13.727 37.8234 15.8118 37.8886 18.3307C37.9521 20.7774 35.955 22.4492 33.6829 22.3901Z"
                fill="white"
              />
            </svg>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 z-50 focus:outline-none"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isMenuOpen}
        >
          <svg
            className="w-6 h-6 transition-all duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop menu */}
        <nav className="hidden md:flex justify-between items-center flex-1 ml-8" aria-label="Menu principal">
          <div className="flex items-center gap-4 lg:gap-8 flex-wrap">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[#1d1d1f] text-base font-normal font-['Poppins'] leading-snug transition-colors
                  ${isLinkActive(link.href) ? 'text-[#0f9444]' : 'hover:text-[#0f9444]'}`}
                aria-current={isLinkActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 lg:gap-8 ml-4">
            <div className="flex items-center gap-4 lg:gap-8">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[#1d1d1f] text-base font-normal font-['Poppins'] leading-snug transition-colors
                    ${isLinkActive(link.href) ? 'text-[#0f9444]' : 'hover:text-[#0f9444]'}`}
                  aria-current={isLinkActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/rejoindre"
              className="px-4 py-2 bg-[#0f9444] rounded-full text-[#f5f5f7] text-sm font-medium font-['Inter'] leading-tight hover:bg-[#0d7a37] transition-colors whitespace-nowrap"
            >
              Nous rejoindre
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile menu - using conditional rendering with CSS transitions */}
      <div 
        className={`md:hidden fixed inset-x-0 top-[98px] bottom-0 bg-white transition-opacity duration-300 overflow-y-auto 
          ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!isMenuOpen}
      >
        <nav className="flex flex-col gap-6 py-8 px-6" aria-label="Menu mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[#1d1d1f] text-xl font-normal font-['Poppins'] leading-snug transition-colors
                ${isLinkActive(link.href) ? 'text-[#0f9444]' : 'hover:text-[#0f9444]'}`}
              aria-current={isLinkActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <div className="h-px w-full bg-gray-200 my-2"></div>
          {secondaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[#1d1d1f] text-xl font-normal font-['Poppins'] leading-snug transition-colors
                ${isLinkActive(link.href) ? 'text-[#0f9444]' : 'hover:text-[#0f9444]'}`}
              aria-current={isLinkActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/rejoindre"
            className="px-6 py-3 bg-[#0f9444] rounded-full text-[#f5f5f7] text-base font-medium font-['Inter'] leading-tight hover:bg-[#0d7a37] transition-colors w-fit mt-4"
          >
            Nous rejoindre
          </Link>
        </nav>
        
        <div className="mt-auto p-6 text-sm text-gray-500 border-t border-gray-100">
          <p>© {currentYear} La Ressourcerie 100% Eco</p>
          <div className="flex gap-4 mt-3">
            {footerLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="hover:underline transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
