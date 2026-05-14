// components/actusArticles/paragraphe.tsx
import type { NextPage } from 'next';
import { ReactNode } from 'react';

export interface ParagrapheProps {
  content?: string | ReactNode;
  paragraphs?: string[];
  className?: string;
  textClassName?: string;
  spaceBetween?: boolean;
}

const Paragraphe: NextPage<ParagrapheProps> = ({
  content,
  paragraphs = [],
  className = "",
  textClassName = "",
  spaceBetween = true,
}) => {
  // Déterminer le contenu à afficher
  const renderContent = () => {
    if (content) {
      // Si on a fourni du contenu personnalisé (peut être du JSX)
      return content;
    } else if (paragraphs.length > 0) {
      // Si on a un tableau de paragraphes
      return paragraphs.map((paragraph, index) => (
        <p key={index} className="m-0 mb-4 last:mb-0">
          {paragraph}
        </p>
      ));
    } else {
      // Contenu par défaut
      return (
        <>
          <p className="m-0 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          {spaceBetween && <p className="m-0 my-4">&nbsp;</p>}
          <p className="m-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </>
      );
    }
  };

  return (
    <div className={`w-full relative text-left font-poppins text-[#75757a] max-w-[900px] py-8 md:py-16 px-4 md:px-0 ${className}`}>
      <div className={`text-sm leading-[22px] sm:text-base sm:leading-[24px] ${textClassName}`}>
        {renderContent()}
      </div>
    </div>
  );
};

export default Paragraphe;
