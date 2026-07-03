import React from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeader({ badge, title, subtitle, light = false }: SectionHeaderProps) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 reveal">
      {badge && (
        <span
          className={`inline-block px-3 py-1 text-xs font-bold font-poppins uppercase tracking-wider rounded-full mb-3 ${
            light
              ? "bg-white/20 text-[#FFC107]"
              : "bg-blue-50 text-[#0B4DB6]"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`font-poppins font-bold text-3xl sm:text-4xl tracking-tight mb-4 ${
          light ? "text-white" : "text-[#1F2937]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`font-inter text-base sm:text-lg leading-relaxed ${light ? "text-gray-300" : "text-gray-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
