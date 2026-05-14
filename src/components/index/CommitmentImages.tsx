'use client';
import Image from 'next/image';
import type { NextPage } from 'next';

interface CommitmentImage {
  url: string;
  alt?: string;
}

interface CommitmentImagesProps {
  images: CommitmentImage[]; // Attend un tableau de 3 objets image
  text1?: string;
  text2?: string;
  text3?: string;
}

const CommitmentImages: NextPage<CommitmentImagesProps> = ({
  images = [],
  text1 = '',
  text2 = '',
  text3 = '',
}) => {
  const texts = [text1, text2, text3];

  return (
    <div className="w-full max-w-[1400px] flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-4 md:gap-0 text-left text-[18px] sm:text-[20px] text-[#1d1d1f] font-['Poppins']">
      {images.map((image, index) => (
        <div
          key={`commitment-${index}`}
          className="flex flex-col items-center justify-center gap-[10px] mb-8 sm:mb-0"
        >
          <Image
            src={image.url}
            alt={image.alt || ''}
            width={405}
            height={405}
            className="w-full sm:w-[300px] md:w-[350px] lg:w-[405px] h-auto sm:h-[300px] md:h-[350px] lg:h-[405px] object-cover rounded-[12px]"
          />
          <div className="relative leading-[28px] font-medium text-center">
            {texts[index]}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommitmentImages;
