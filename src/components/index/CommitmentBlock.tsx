"use client";
import type { NextPage } from 'next';

interface CommitmentBlockProps {
  title?: string;
}

const CommitmentBlock: NextPage<CommitmentBlockProps> = ({
  title = ""
}) => {
  return (
    <div className="w-full relative flex flex-row items-start justify-start px-0 py-8 max-w-[1400px] text-left text-[24px] text-[#1d1d1f] font-['Poppins']">
      <div className="flex-1 flex flex-col items-start justify-start">
        <div className="w-full relative leading-[34px]">
          {title}
        </div>
      </div>
      <div className="flex-1 h-[68px]" />
    </div>
  );
};

export default CommitmentBlock;
