"use client";

import React, { useState } from "react";
import Image from "next/image";

interface LeaderDetails {
  name: string;
  role: string;
  tagline: string;
  quote?: string;
  paragraphs: string[];
  imageUrl: string;
}

interface LeadershipLayoutProps {
  data: {
    founder: LeaderDetails;
    director: LeaderDetails;
  };
}

export default function LeadershipLayout({ data }: LeadershipLayoutProps) {
  const [isFounderExpanded, setIsFounderExpanded] = useState(false);

  return (
    <section id="leadership" className="py-24 sm:py-32 bg-[#F8FAFC] relative overflow-hidden select-none border-t border-gray-150">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/60 rounded-full filter blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50/60 rounded-full filter blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-24 sm:space-y-32">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs font-poppins font-black uppercase tracking-[0.3em] text-[#0B4DB6] bg-blue-50 px-4 py-1.5 rounded-full inline-block">
            Leadership & Vision
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-poppins font-black text-[#00205B] uppercase tracking-wider leading-tight">
            Guiding Your Path to Ranks
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#0B4DB6] to-[#E2B835] rounded-full mx-auto" />
        </div>

        {/* 1. Founder Block: Alternating (Image Left, Text Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Founder Image */}
          <div className="lg:col-span-5 flex justify-center order-first reveal-left">
            <div className="relative w-full max-w-md aspect-square sm:aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden border border-gray-100 shadow-xl bg-white">
              <div className="absolute inset-4 border border-[#0B4DB6]/15 rounded-2xl pointer-events-none z-20" />
              <Image
                src={data.founder.imageUrl}
                alt={data.founder.name}
                fill
                className="object-contain p-2 object-center z-10"
                priority
              />
              <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-[#E2B835] z-20" />
              <div className="absolute bottom-6 right-6 w-4 h-4 border-b-2 border-r-2 border-[#E2B835] z-20" />
            </div>
          </div>

          {/* Right: Founder Info */}
          <div className="lg:col-span-7 space-y-6 reveal-right">
            <div className="space-y-2">
              <span className="text-[#E2B835] font-poppins font-black text-sm uppercase tracking-widest block">
                {data.founder.tagline}
              </span>
              <h3 className="font-poppins font-extrabold text-2xl sm:text-3xl text-[#00205B] leading-tight">
                {data.founder.name}
              </h3>
              <span className="inline-block bg-blue-50 text-[#0B4DB6] text-xs font-bold font-inter px-3 py-1 rounded-md">
                {data.founder.role}
              </span>
            </div>

            {/* Stylized Blockquote */}
            {data.founder.quote && (
              <div className="relative bg-white p-6 rounded-2xl border-l-4 border-[#E2B835] shadow-sm italic text-gray-700 font-inter text-sm sm:text-base leading-relaxed">
                “{data.founder.quote}”
              </div>
            )}

            <div className="space-y-4 font-inter text-sm sm:text-base text-gray-600 leading-relaxed font-light">
              <p>{data.founder.paragraphs[0]}</p>
              {isFounderExpanded && (
                <>
                  {data.founder.paragraphs.slice(1).map((para, idx) => (
                    <p key={idx} className="animate-fade-in-up">{para}</p>
                  ))}
                </>
              )}
              <button
                onClick={() => setIsFounderExpanded(!isFounderExpanded)}
                className="text-[#0B4DB6] font-semibold text-xs tracking-wider uppercase inline-flex items-center space-x-1.5 focus:outline-none hover:underline mt-2 cursor-pointer"
              >
                <span>{isFounderExpanded ? "Show Less" : "Read More"}</span>
                <span>{isFounderExpanded ? "↑" : "↓"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Director Block: Alternating (Text Left, Image Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Director Info */}
          <div className="lg:col-span-7 space-y-6 order-last lg:order-first reveal-left">
            <div className="space-y-2">
              <span className="text-[#E2B835] font-poppins font-black text-sm uppercase tracking-widest block">
                {data.director.tagline}
              </span>
              <h3 className="font-poppins font-extrabold text-2xl sm:text-3xl text-[#00205B] leading-tight">
                {data.director.name}
              </h3>
              <span className="inline-block bg-blue-50 text-[#0B4DB6] text-xs font-bold font-inter px-3 py-1 rounded-md">
                {data.director.role}
              </span>
            </div>

            <div className="space-y-4 font-inter text-sm sm:text-base text-gray-600 leading-relaxed font-light">
              {data.director.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right: Director Image */}
          <div className="lg:col-span-5 flex justify-center order-first lg:order-last reveal-right">
            <div className="relative w-full max-w-md aspect-square sm:aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden border border-gray-100 shadow-xl bg-white">
              <div className="absolute inset-4 border border-[#0B4DB6]/15 rounded-2xl pointer-events-none z-20" />
              <Image
                src={data.director.imageUrl}
                alt={data.director.name}
                fill
                className="object-cover z-10"
              />
              <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-[#E2B835] z-20" />
              <div className="absolute bottom-6 right-6 w-4 h-4 border-b-2 border-r-2 border-[#E2B835] z-20" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
