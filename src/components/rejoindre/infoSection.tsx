import type { NextPage } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';

interface InfoItem {
  title: string;
  description: ReactNode;
  arrow?: {
    src: string;
    alt?: string;
  };
  link?: string;
}

interface IconTitleSection {
  title: string;
  icon?: {
    src: string;
    alt?: string;
    width?: number;
    height?: number;
  };
}

interface FrameProps {
  leftSection: InfoItem;
  rightSection?: IconTitleSection;
  bottomSection?: InfoItem;
  className?: string;
}

const infoSection: NextPage<FrameProps> = ({
  leftSection,
  rightSection,
  bottomSection,
  className = ""
}) => {
  return (
    <div className={`w-full relative flex flex-col items-start justify-start py-[64px] box-border gap-[32px] max-w-[1400px] text-left text-[20px] text-[#1d1d1f] font-poppins ${className}`}>
      {/* Top row with left and right sections */}
      <div className="w-full flex flex-row items-start justify-between gap-[16px] max-w-[1400px]">
        {/* Left section */}
        <div className="flex-1 flex flex-col items-start justify-start gap-[16px]">
          {leftSection.link ? (
            <Link href={leftSection.link} className="self-stretch hover:opacity-90">
              <div className="self-stretch relative text-[20px] leading-[28px]">
                {leftSection.title}
              </div>
            </Link>
          ) : (
            <div className="self-stretch relative text-[20px] leading-[28px]">
              {leftSection.title}
            </div>
          )}

          <div className="self-stretch text-[14px] leading-[20px] text-[#75757a]">
            {leftSection.description}
          </div>

          {leftSection.arrow && (
            <Image
              className="self-stretch relative max-w-full overflow-hidden max-h-full"
              src={leftSection.arrow.src}
              alt={leftSection.arrow.alt || ""}
              width={1400}
              height={10}
            />
          )}
        </div>

        {/* Right section (optional) */}
        {rightSection && (
          <div className="flex-1 flex flex-col items-end justify-start gap-[16px]">
            <div className="self-stretch flex flex-row items-center justify-end gap-[8px]">
              {rightSection.icon && (
                <Image
                  className="w-auto h-auto overflow-hidden flex-shrink-0 object-cover"
                  src={rightSection.icon.src}
                  alt={rightSection.icon.alt || ""}
                  width={rightSection.icon.width || 20}
                  height={rightSection.icon.height || 20}
                />
              )}
              <div className="relative leading-[28px]">{rightSection.title}</div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom row (optional) */}
      {bottomSection && (
        <div className="w-full flex flex-row items-start justify-between gap-[10px] max-w-[1400px]">
          <div className="flex-1 flex flex-col items-start justify-start gap-[16px] max-w-[1400px]">
            <div className="self-stretch flex flex-col items-start justify-start gap-[8px]">
              {bottomSection.link ? (
                <Link href={bottomSection.link} className="hover:opacity-90">
                  <div className="relative text-[20px] leading-[28px]">
                    {bottomSection.title}
                  </div>
                </Link>
              ) : (
                <div className="relative text-[20px] leading-[28px]">
                  {bottomSection.title}
                </div>
              )}
              
              <div className="relative text-[14px] leading-[20px] text-[#75757a]">
                {bottomSection.description}
              </div>
            </div>

            {bottomSection.arrow && (
              <Image
                className="self-stretch relative max-w-full overflow-hidden max-h-full"
                src={bottomSection.arrow.src}
                alt={bottomSection.arrow.alt || ""}
                width={1400}
                height={10}
              />
            )}
          </div>
          <div className="flex-1 h-[28px] max-w-[1400px]" />
        </div>
      )}
    </div>
  );
};

export default infoSection;
