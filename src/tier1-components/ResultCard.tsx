import React from "react";
import Image from "next/image";

interface ResultCardProps {
  name: string;
  rank: string;
  score: string;
  exam: string;
  photoUrl: string;
}

export default function ResultCard({ name, rank, score, exam, photoUrl }: ResultCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      {/* Photo Box */}
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
        <Image
          src={photoUrl}
          alt={`${name} Photo`}
          fill
          sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        {/* Absolute Badges */}
        <div className="absolute top-3 left-3 bg-[#FFC107] text-[#1F2937] text-xs font-bold font-poppins px-3 py-1.5 rounded-lg shadow-md tracking-wider">
          {rank}
        </div>
        <div className="absolute bottom-3 right-3 bg-[#0B4DB6]/90 backdrop-blur-sm text-white text-xs font-bold font-poppins px-3 py-1.5 rounded-lg shadow-md">
          {score}
        </div>
      </div>

      {/* Info Details */}
      <div className="p-5 text-center">
        <h4 className="font-poppins font-bold text-base text-[#1F2937] mb-1 group-hover:text-[#0B4DB6] transition-colors">
          {name}
        </h4>
        <p className="font-inter text-xs text-gray-500 font-medium">
          {exam}
        </p>
      </div>
    </div>
  );
}
