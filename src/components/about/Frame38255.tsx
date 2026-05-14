import type { NextPage } from 'next';

interface StatItem {
  legende: string; // Remplace 'title' par 'legende'
  valeur: string; // Remplace 'value' par 'valeur'
}

interface StatisticsBarProps {
  stats: StatItem[];
  className?: string;
}

const StatisticsBar: NextPage<StatisticsBarProps> = ({ stats, className = "" }) => {
  return (
    <div className={`w-full relative flex flex-col md:flex-row items-start justify-start py-8 px-0 gap-8 text-left text-xl text-[#1d1d1f] font-poppins ${className}`}>
      {stats.map((stat, index) => (
        <div key={index} className="flex-1 h-auto md:h-[254px] flex flex-row items-center justify-start gap-8 mb-8 md:mb-0">
          <div className="w-[2px] h-full border-r-2 border-[#1d1d1f]" />
          <div className="flex-1 h-auto md:h-[254px] flex flex-col items-start justify-between gap-0">
            <div className="self-stretch text-[24px]">{stat.legende}</div> {/* Utilise 'legende' */}
            <div className="self-stretch text-[60px] md:text-[110px] leading-[65px] font-medium h-auto md:h-[94px]">
              {stat.valeur} {/* Utilise 'valeur' */}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatisticsBar;
