"use client";

import React from "react";

interface BlogItem {
  title: string;
  excerpt: string;
  author: string;
  date: string;
}

interface BlogLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: BlogItem[];
  };
  onOpenEnquiry: (topic?: string) => void;
}

export default function BlogLayout({ data, onOpenEnquiry }: BlogLayoutProps) {
  return (
    <section id="blog" className="py-24 sm:py-32 bg-white relative overflow-hidden select-none">
      {/* Subtle details */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-50 rounded-full filter blur-3xl opacity-30 pointer-events-none" />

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

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {data.items.map((article, i) => (
            <div
              key={i}
              className="bg-[#F8FAFC] rounded-3xl p-8 border border-gray-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-400 font-inter">
                  <span>{article.date}</span>
                  <span className="text-gray-300">•</span>
                  <a
                    href={`mailto:${article.author}`}
                    className="text-[#0B4DB6] hover:underline"
                  >
                    {article.author}
                  </a>
                </div>

                <h3 className="font-poppins font-extrabold text-lg sm:text-xl text-gray-900 group-hover:text-[#0B4DB6] transition-colors duration-300 leading-snug">
                  {article.title}
                </h3>
                
                <p className="font-inter text-sm text-gray-600 leading-relaxed font-normal">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-200/50 flex items-center justify-between">
                <button
                  onClick={() => onOpenEnquiry(`Article: ${article.title}`)}
                  className="font-poppins font-bold text-xs tracking-wider text-[#0B4DB6] hover:text-[#0b4db6c7] uppercase inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>Read More</span>
                  <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
