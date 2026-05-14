"use client";
import type { NextPage } from "next";

interface CommitmentItem {
  title: string;
  description: string;
}

interface CommitmentSectionProps {
  title?: string;
  commitments?: CommitmentItem[];
}

const CommitmentSection: NextPage<CommitmentSectionProps> = ({
  title,
  commitments = [],
}) => {
  return (
    <div className="w-full position-relative flex flex-row items-start justify-start pb-16 md:pb-24 lg:pb-32 box-border gap-2.5 max-w-[1400px] mx-auto text-left text-xl text-[#1d1d1f] font-[Poppins]">
      {title && (
        <h2 className="text-2xl md:text-3xl mb-0 md:mb-4 text-left w-full">
          {title}
        </h2>
      )}

      <div className="w-full flex flex-col md:flex-row items-start justify-start max-w-[1400px]">
        {/* Image */}
        <div className="self-stretch w-full md:w-auto md:flex-1 h-[250px] md:h-auto relative overflow-hidden mb-8 md:mb-0">
          {/* L'image peut être ajoutée ici */}
        </div>

        {/* Contenu */}
        <div className="w-full md:w-auto md:flex-1 flex flex-col items-start justify-start">
          {commitments.map((commitment, index) => (
            <div key={index} className="w-full">
              <div className="w-full md:w-[900px] flex flex-col items-start justify-start py-6 md:py-8 px-0 box-border">
                <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-start gap-4 md:gap-0">
                  <div className="w-full md:w-[300px] flex flex-col items-start md:items-center justify-start">
                    <h3 className="self-stretch relative leading-7 font-medium text-lg md:text-xl">
                      {commitment.title}
                    </h3>
                  </div>
                  <div className="w-full md:flex-1 flex flex-row items-end justify-start md:justify-center text-[#75757a]">
                    <p className="w-full md:w-[600px] relative leading-7 text-sm md:text-base inline-block flex-shrink-0">
                      {commitment.description}
                    </p>
                  </div>
                </div>
              </div>
              {index < commitments.length - 1 && (
                <div className="w-full md:w-[911px] relative border-t border-solid border-[#1d1d1f] box-border h-px" />
              )}
            </div>
          ))}

          {commitments.length === 0 && (
            <div className="py-4 text-center text-gray-500 w-full">
              Aucun engagement à afficher
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommitmentSection;
