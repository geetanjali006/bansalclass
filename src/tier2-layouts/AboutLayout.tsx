"use client";

import React from "react";
import Image from "next/image";

interface AboutLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    paragraphs: string[];
    imageUrl: string;
  };
}

export default function AboutLayout({ data }: AboutLayoutProps) {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Decorative backdrop shapes */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-50/50 rounded-full filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-50/50 rounded-full filter blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with frame */}
          <div className="lg:col-span-5 flex justify-center reveal-left">
            <div className="relative w-full max-w-md aspect-square sm:aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden border border-gray-100 shadow-xl bg-[#F8FAFC]">
              {/* Outer decorative line accent */}
              <div className="absolute inset-4 border border-[#0B4DB6]/10 rounded-2xl pointer-events-none z-20" />
              
              <Image
                src={data.imageUrl}
                alt="Bansal Classes Campus"
                fill
                className="object-cover z-10"
                priority
              />
              
              {/* Corner accent decorations */}
              <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-[#E2B835] z-20" />
              <div className="absolute bottom-6 right-6 w-4 h-4 border-b-2 border-r-2 border-[#E2B835] z-20" />
            </div>
          </div>

          {/* Right Column: Information */}
          <div className="lg:col-span-7 space-y-8 reveal-right">
            <div className="space-y-4">
              <span className="inline-block bg-blue-50 text-[#0B4DB6] text-xs font-bold font-poppins uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                {data.sectionHeader.badge}
              </span>
              <h2 className="font-poppins font-black text-3xl sm:text-4xl text-[#00205B] tracking-tight leading-tight">
                {data.sectionHeader.title}
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#0B4DB6] to-[#E2B835] rounded-full" />
            </div>

            <div className="space-y-6">
              {data.paragraphs.map((paragraph, index) => (
                <p 
                  key={index}
                  className="font-inter text-base sm:text-lg text-gray-600 leading-relaxed font-light"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Sub-features or key highlights under About */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div className="space-y-2">
                <span className="block font-serif font-bold text-lg text-[#00205B]">
                  Pioneering Pedagogy
                </span>
                <span className="block font-inter text-xs text-gray-500 leading-normal">
                  Rooted in the legendary academic systems developed in Kota.
                </span>
              </div>
              <div className="space-y-2">
                <span className="block font-serif font-bold text-lg text-[#00205B]">
                  Proven Success
                </span>
                <span className="block font-inter text-xs text-gray-500 leading-normal">
                  Continuous guidance guiding thousands to IIT-JEE & NEET achievements.
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
