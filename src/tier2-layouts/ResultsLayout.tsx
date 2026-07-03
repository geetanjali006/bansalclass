"use client";

import React from "react";
import Image from "next/image";
import SectionHeader from "../tier1-components/SectionHeader";

interface ResultItem {
  name: string;
  rank: string;
  score: string;
  exam: string;
  photoUrl: string;
}

interface ResultsLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: ResultItem[];
  };
}

export default function ResultsLayout({ data }: ResultsLayoutProps) {
  // Extracting toppers into hierarchical rows based on database index
  const featuredToppers = data.items.slice(0, 2);
  const row2Toppers = data.items.slice(2, 7);
  const row3Toppers = data.items.slice(7, 11);

  return (
    <section id="results" className="py-24 sm:py-32 bg-white select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        {/* ROW 1: Featured Toppers (Top 2 Big Highlights) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16 max-w-3xl mx-auto pt-6">
          {featuredToppers.map((student, i) => (
            <div key={i} className="reveal-scale text-center group" style={{ transitionDelay: `${i * 150}ms` }}>
              {/* Premium Gold Frame */}
              <div className="relative w-52 h-52 sm:w-56 sm:h-56 mx-auto rounded-[36px] border-4 border-[#FFC107] overflow-hidden bg-gray-50 flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-103">
                <Image
                  src={student.photoUrl}
                  alt={student.name}
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Dark Red Rounded Pill Overlay at bottom overlap */}
                <div className="absolute -bottom-3.5 left-1/2 transform -translate-x-1/2 bg-[#800020] text-white font-poppins font-black text-xs sm:text-sm tracking-wide px-5 py-1.5 rounded-full border-2 border-white shadow-md z-10 select-none whitespace-nowrap">
                  {student.score}
                </div>
              </div>
              
              {/* Topper Name */}
              <span className="block text-[#00205B] font-poppins font-black text-base sm:text-lg uppercase tracking-wider text-center mt-6 group-hover:text-[#FFC107] transition-colors">
                {student.name}
              </span>
            </div>
          ))}
        </div>

        {/* ROW 2: High Achievers (5 Toppers Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 max-w-6xl mx-auto pt-16">
          {row2Toppers.map((student, i) => (
            <div key={i} className="reveal-scale text-center group" style={{ transitionDelay: `${(i % 5) * 100}ms` }}>
              {/* Smaller Gold Frame */}
              <div className="relative w-30 h-30 sm:w-32 sm:h-32 mx-auto rounded-2xl border-3 border-[#FFC107] overflow-hidden bg-gray-50 flex items-center justify-center shadow-md transform transition-transform duration-300 hover:scale-105">
                <Image
                  src={student.photoUrl}
                  alt={student.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              
              {/* Small Percentile Bar */}
              <span className="block bg-white text-[#00205B] font-poppins font-extrabold text-[10px] sm:text-[11px] text-center border border-[#FFC107] px-2.5 py-1 rounded-lg mt-3.5 mx-auto w-fit shadow-sm whitespace-nowrap">
                {student.score}
              </span>
              
              {/* Small Topper Name */}
              <span className="block text-gray-900 font-poppins font-bold text-[10px] sm:text-[11px] text-center mt-1.5 uppercase tracking-wide group-hover:text-[#00205B] transition-colors leading-tight">
                {student.name}
              </span>
            </div>
          ))}
        </div>

        {/* ROW 3: Consistent Scorers (4 Toppers Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto pt-10">
          {row3Toppers.map((student, i) => (
            <div key={i} className="reveal-scale text-center group" style={{ transitionDelay: `${(i % 4) * 100}ms` }}>
              {/* Smaller Gold Frame */}
              <div className="relative w-30 h-30 sm:w-32 sm:h-32 mx-auto rounded-2xl border-3 border-[#FFC107] overflow-hidden bg-gray-50 flex items-center justify-center shadow-md transform transition-transform duration-300 hover:scale-105">
                <Image
                  src={student.photoUrl}
                  alt={student.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              
              {/* Small Percentile Bar */}
              <span className="block bg-white text-[#00205B] font-poppins font-extrabold text-[10px] sm:text-[11px] text-center border border-[#FFC107] px-2.5 py-1 rounded-lg mt-3.5 mx-auto w-fit shadow-sm whitespace-nowrap">
                {student.score}
              </span>
              
              {/* Small Topper Name */}
              <span className="block text-gray-900 font-poppins font-bold text-[10px] sm:text-[11px] text-center mt-1.5 uppercase tracking-wide group-hover:text-[#00205B] transition-colors leading-tight">
                {student.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
