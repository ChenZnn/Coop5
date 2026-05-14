"use client";
import type { NextPage } from 'next';

interface CommitmentRowProps {
  text?: string;
}

const CommitmentRow: NextPage<CommitmentRowProps> = ({
  text = ""
}) => {
  return (
    <div className="w-full max-w-[1400px] flex flex-row items-center justify-start px-4 sm:px-6 md:px-0 py-16 sm:py-24 md:py-[128px] text-left text-[20px] sm:text-[22px] md:text-[24px] text-[#1d1d1f] font-['Poppins']">
      <div className="flex flex-1 flex-row items-end justify-center">
        <div className="flex flex-1 flex-col items-center justify-start">
          <div className="w-full relative leading-[28px] sm:leading-[32px] md:leading-[34px]">
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommitmentRow;
