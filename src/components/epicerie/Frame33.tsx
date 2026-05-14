// components/epicerie/statisticsPanel.tsx
import type { NextPage } from 'next';

interface CategoryItem {
  id: string;
  title: string[];  // Tableau pour gérer les catégories avec plusieurs lignes de texte
  count: string;    // Chaîne pour permettre le formatage (ex: "06" au lieu de 6)
}

interface StatisticsPanelProps {
  items: CategoryItem[];
  className?: string;
}

const Frame33: NextPage<StatisticsPanelProps> = ({ items, className = "" }) => {
  // Si aucun élément n'est fourni, ne rien afficher
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={`w-full relative flex flex-col sm:flex-row flex-wrap justify-center sm:justify-start gap-10 sm:gap-12 md:gap-16 lg:gap-[95px] py-10 sm:py-12 md:py-16 lg:pb-[64px] text-left font-poppins text-[#000] ${className}`}>
      {items.map((item) => (
        <div 
          key={item.id} 
          className="flex flex-row items-center justify-start gap-4 sm:gap-6 md:gap-[32px] w-full sm:w-[220px] md:w-[250px] lg:w-[278px] min-h-[180px] sm:min-h-[220px] md:min-h-[260px] lg:min-h-[300px] pb-8 sm:pb-0"
        >
          <div className="w-[1px] relative border-r-[1px] border-[#000] box-border h-full" />
          <div className="flex flex-col justify-between w-full h-full">
            <div className="mb-4">
              {item.title.map((line, index) => (
                <div 
                  key={index} 
                  className="relative text-base sm:text-xl md:text-2xl lg:text-[40px] leading-tight sm:leading-snug md:leading-normal lg:leading-[48px] font-medium"
                >
                  {line}
                </div>
              ))}
            </div>
            <div className="flex-grow flex items-end justify-start text-[80px] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-[70%] sm:leading-[75%] md:leading-[80%] lg:leading-[70%] font-medium">
              {item.count}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Frame33;
