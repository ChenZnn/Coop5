import type { NextPage } from 'next';

interface CommitmentSectionProps {
  title: string;
  titleIcon?: string;
  items: {
    text: string;
    showDivider?: boolean;  // Option pour contrôler l'affichage du séparateur
  }[];
}

const CommitmentSection: NextPage<CommitmentSectionProps> = ({ 
  title, 
  titleIcon = "images/Brand Assets ImageProduit.png", 
  items 
}) => {
  return (
    <div className="w-full relative flex flex-col md:flex-row items-start justify-start py-8 md:py-16 px-4 md:px-0 gap-6 md:gap-2 max-w-screen-xl text-left text-xl font-poppins">
      <div className="w-full md:w-[320px] lg:w-[480px] overflow-hidden flex-shrink-0 flex flex-row items-center justify-start py-2 gap-2 mb-4 md:mb-0">
        {titleIcon && (
          <img className="w-[22.5px] h-[20px] object-cover" alt="" src={titleIcon} />
        )}
        <div className="relative text-[#000000] text-xl sm:text-xl leading-[28px] font-medium">{title}</div>
      </div>
      
      <div className="flex flex-col items-start text-base sm:text-lg md:text-20px justify-center gap-6 md:gap-8 text-[#75757a] w-full">
        {items.map((item, index) => (
          <div key={index} className="w-full flex flex-col items-start justify-start gap-4">
            <div className="w-full flex flex-row items-start justify-start gap-2">
              <div className="flex-1 flex flex-col items-start justify-start">
                <div className="relative text-[#000000] leading-[24px] md:leading-[28px]">{item.text}</div>
              </div>
            </div>
            {(item.showDivider !== false) && <div className="self-stretch border-t border-[#1d1d1f] h-[1px]" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommitmentSection;
