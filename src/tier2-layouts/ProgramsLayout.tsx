"use client";

import React from "react";

interface ProgramItem {
  title: string;
  description: string;
}

interface ProgramsLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: ProgramItem[];
  };
}

export default function ProgramsLayout({ data }: ProgramsLayoutProps) {
  // Staggered delays
  const getDelayClass = (idx: number) => {
    switch (idx % 5) {
      case 0: return "delay-75";
      case 1: return "delay-150";
      case 2: return "delay-300";
      case 3: return "delay-450";
      case 4: return "delay-600";
      default: return "delay-150";
    }
  };

  return (
    <section id="programs" className="py-24 sm:py-32 bg-[#F8FAFC] relative overflow-hidden select-none">
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#eef2f6_1px,transparent_1px),linear-gradient(to_bottom,#eef2f6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span className="text-[10px] sm:text-xs font-poppins font-black uppercase tracking-[0.3em] text-[#0B4DB6] bg-blue-50 px-4 py-1.5 rounded-full inline-block">
            {data.sectionHeader.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-poppins font-black text-[#00205B] uppercase tracking-wider leading-tight">
            {data.sectionHeader.title}
          </h2>
          <p className="text-sm sm:text-base text-gray-500 font-inter max-w-xl mx-auto leading-relaxed">
            {data.sectionHeader.subtitle}
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {data.items.map((program, i) => (
            <div
              key={i}
              className={`animate-fade-in-up ${getDelayClass(i)} bg-white rounded-3xl p-8 sm:p-10 border border-gray-100/80 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between`}
            >
              <div className="space-y-6">
                {/* Visual Accent Icon Badge */}
                <div className="w-12 h-12 rounded-2xl bg-blue-50/80 text-[#0B4DB6] flex items-center justify-center font-poppins font-black text-lg">
                  {program.title.split("(")[1]?.replace(")", "") || "P"}
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-poppins font-extrabold text-xl text-gray-900 leading-tight">
                    {program.title}
                  </h3>
                  <p className="font-inter text-sm leading-relaxed text-gray-600 font-normal">
                    {program.description}
                  </p>
                </div>
              </div>
              
              <div className="pt-6 mt-6 border-t border-gray-50 flex items-center justify-between text-xs font-semibold text-[#0B4DB6]">
                <span>Bansal Quality Standard</span>
                <span>★ ★ ★ ★ ★</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
