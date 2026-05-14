import type { NextPage } from 'next';

const NavigationContainer: NextPage = () => {
  return (
    <div className="w-full relative h-[41px] flex flex-row items-center justify-between gap-0 max-w-[900px] text-left text-[16px] text-[#75757a] font-poppins">
      <div className="w-[457.5px] flex flex-row items-center justify-start gap-2 opacity-50 text-[#75757a]">
      <img className="w-4 h-4 object-contain" alt="" src="/images/chevron.png" />
      <div className="relative leading-[22px]">Précédent</div>
      </div>
      <div className="flex flex-row items-center justify-start gap-2 text-[#75757a]">
        <div className="relative leading-[22px]">Suivant</div>
        <div className="flex flex-row items-center justify-start">
          <img className="w-4 h-4 object-contain" alt="" src="/images/chevron-1.png" />
        </div>
      </div>
    </div>
  );
};

export default NavigationContainer;