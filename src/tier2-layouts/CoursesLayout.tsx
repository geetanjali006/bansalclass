"use client";

import React from "react";

interface CourseItem {
  title: string;
  subTitle: string;
  description: string;
}

interface CoursesLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: CourseItem[];
  };
  onOpenEnquiry: (course?: string) => void;
}

export default function CoursesLayout({ data, onOpenEnquiry }: CoursesLayoutProps) {
  // Mapping indices to staggered Tailwind delay utilities
  const getDelayClass = (idx: number) => {
    switch (idx) {
      case 0: return "delay-75";
      case 1: return "delay-150";
      case 2: return "delay-300";
      case 3: return "delay-450";
      case 4: return "delay-600";
      case 5: return "delay-750";
      default: return "delay-150";
    }
  };

  return (
    <section id="courses" className="py-24 sm:py-32 bg-[#0B63E0] relative z-15 select-none overflow-hidden">
      
      {/* Soft overlay gradients for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.12),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Centered White Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4 reveal">
          <span className="text-[10px] sm:text-xs font-poppins font-black uppercase tracking-[0.3em] text-[#FFC107] bg-white/10 px-4 py-1.5 rounded-full inline-block">
            {data.sectionHeader.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-poppins font-black text-white uppercase tracking-wider leading-tight">
            {data.sectionHeader.title}
          </h2>
        </div>

        {/* Float Card Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {data.items.map((course, i) => (
            <div
              key={i}
              onClick={() => onOpenEnquiry(course.title + " - " + course.subTitle)}
              className={`reveal-scale ${getDelayClass(i)} bg-white rounded-[32px] p-8 sm:p-10 shadow-lg hover:shadow-2xl hover:shadow-black/25 flex flex-col justify-start h-full group hover:-translate-y-3.5 transition-all duration-500 ease-out cursor-pointer transform`}
            >
              {/* Card Header Group */}
              <div className="text-center space-y-1">
                <h3 className="font-poppins font-extrabold text-xl sm:text-2xl text-gray-900 group-hover:text-[#0B63E0] transition-colors duration-300 leading-tight">
                  {course.title}
                </h3>
                <span className="block font-inter font-black text-xs sm:text-sm text-[#0B63E0] group-hover:text-[#FFC107] transition-colors duration-300 uppercase tracking-[0.25em]">
                  {course.subTitle}
                </span>
              </div>

              {/* Card Description */}
              <p className="font-inter text-sm sm:text-[14.5px] leading-relaxed text-gray-600 font-medium text-center mt-6 group-hover:text-gray-700 transition-colors duration-300">
                {course.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
