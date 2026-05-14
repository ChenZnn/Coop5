import type { NextPage } from 'next';

const PaginationContainer: NextPage = () => {
  return (
    <div className="w-full relative flex flex-col items-center justify-center py-16 box-border max-w-[1400px] text-left text-sm text-neutral-500 font-inter">
      <div className="flex flex-row items-start justify-start">
        <div className="flex flex-row items-center justify-start p-2.5 gap-8">
          {/* Chevron gauche */}
          <img
            className="w-4 h-4 relative rounded-[2.67px] overflow-hidden flex-shrink-0 object-contain"
            alt="Chevron gauche"
            src="/images/chevron.png"
          />

          {/* Page actuelle */}
          <div className="relative underline leading-5 font-medium text-neutral-900">
            01
          </div>

          {/* Page 02 */}
          <div className="flex flex-row items-center justify-start">
            <div className="relative leading-5 font-medium">02</div>
          </div>

          {/* Page 03 */}
          <div className="flex flex-row items-center justify-start">
            <div className="relative leading-5 font-medium">03</div>
          </div>

          {/* Ellipsis ... */}
          <div className="relative leading-5 font-medium">...</div>

          {/* Dernière page */}
          <div className="relative leading-5 font-medium">12</div>

          {/* Chevron droit */}
          <div className="flex flex-row items-center">
            <img
              className="w-4 h-4 relative rounded-[2.67px] overflow-hidden flex-shrink-0"
              alt="Chevron droit"
              src="/images/chevron-1.png"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaginationContainer;
