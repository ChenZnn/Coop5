import type { NextPage } from "next";
import Image from "next/image";

interface Commitment {
  id: number;
  title: string;
  description: string;
}

interface Icon {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface CommitmentSectionProps {
  sectionTitle: string;
  titleIcon?: Icon;
  commitments: Commitment[];
  className?: string;
}

const CommitmentSection: NextPage<CommitmentSectionProps> = ({
  sectionTitle,
  titleIcon = {
    src: "/images/BrandAssetsImage.png",
    alt: "Brand Assets",
    width: 22.5,
    height: 20
  },
  commitments,
  className = "",
}) => {
  return (
    <div
      className={`w-full relative flex flex-col lg:flex-row items-start justify-start py-16 px-4 lg:px-0 gap-2 max-w-[1400px] text-left text-xl font-poppins text-black ${className}`}
    >
      {/* Titre de la section */}
      <div className="w-full lg:w-[480px] flex flex-row items-center gap-2 mb-6 lg:mb-0 p-2.5 flex-shrink-0 overflow-hidden">
        <Image
          src={titleIcon.src}
          alt={titleIcon.alt}
          width={titleIcon.width}
          height={titleIcon.height}
          className="w-[22.5px] h-[20px] object-cover relative"
        />
        <h2 className="text-black text-2xl font-normal relative leading-7">
          {sectionTitle}
        </h2>
      </div>

      {/* Liste des engagements */}
      <div className="flex flex-col items-start justify-center gap-8">
        {commitments.map((commitment) => (
          <div
            key={commitment.id}
            className="w-full lg:w-[910px] flex flex-col items-start justify-start gap-4"
          >
            <div className="w-full flex flex-col sm:flex-row items-start justify-start gap-2">
              {/* Titre de l'engagement */}
              <div className="w-full sm:w-[280px] self-stretch overflow-hidden flex-shrink-0 py-2.5 flex flex-col items-start justify-start">
                <h3 className="text-lg text-black font-medium self-stretch relative leading-7">
                  {commitment.title}
                </h3>
              </div>
              {/* Description de l'engagement */}
              <div className="flex-1 flex flex-col items-start justify-start text-[#75757a]">
                <p>{commitment.description}</p>
              </div>
            </div>

            {/* Diviseur */}
            <hr className="self-stretch relative border-t border-[#1d1d1f] h-px" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommitmentSection;
