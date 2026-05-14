import type { NextPage } from 'next';

interface ImpactStatsProps {
  leftNumber: string;
  leftDescription: string;
  rightNumber: string;
  rightDescription: string;
  dividerVisible?: boolean; // Option pour masquer le séparateur si nécessaire
}

const ImpactStats: NextPage<ImpactStatsProps> = ({
  leftNumber,
  leftDescription,
  rightNumber,
  rightDescription,
  dividerVisible = true // Par défaut, le séparateur est visible
}) => {
  return (
    <div className="w-full relative flex flex-col sm:flex-row items-center justify-center py-8 pb-12 sm:pb-16 px-4 sm:px-0 box-border gap-10 sm:gap-16 md:gap-24 lg:gap-32 max-w-[1400px] text-left text-black font-poppins">
      <div className="flex flex-row items-start justify-start">
        <div className="self-stretch flex flex-col items-center justify-center gap-4 sm:gap-6 md:gap-8">
          <div className="relative text-[80px] sm:text-[120px] md:text-[180px] lg:text-[250px] leading-[90px] sm:leading-[130px] md:leading-[165px] lg:leading-[195px] font-medium text-center">{leftNumber}</div>
          <div className="self-stretch relative text-[20px] sm:text-[28px] md:text-[36px] lg:text-[40px] leading-[28px] sm:leading-[36px] md:leading-[42px] lg:leading-[48px] font-medium text-center">{leftDescription}</div>
        </div>
      </div>
      
      {dividerVisible && (
        <div className="w-[80%] sm:w-[1px] relative border-t sm:border-r sm:border-t-0 border-black h-[1px] sm:h-[150px] md:h-[220px] lg:h-[301px]"></div>
      )}
      
      <div className="flex flex-row items-start justify-start pt-10 sm:pt-0">
        <div className="self-stretch flex flex-col items-center justify-center gap-4 sm:gap-6 md:gap-8">
          <div className="relative text-[80px] sm:text-[120px] md:text-[180px] lg:text-[250px] leading-[90px] sm:leading-[130px] md:leading-[165px] lg:leading-[195px] font-medium text-center">{rightNumber}</div>
          <div className="self-stretch relative text-[20px] sm:text-[28px] md:text-[36px] lg:text-[40px] leading-[28px] sm:leading-[36px] md:leading-[42px] lg:leading-[48px] font-medium text-center">{rightDescription}</div>
        </div>
      </div>
    </div>
  );
};

export default ImpactStats;
