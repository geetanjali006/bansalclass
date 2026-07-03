import React from "react";
import SectionHeader from "../tier1-components/SectionHeader";

interface StepItem {
  number: string;
  title: string;
  desc: string;
}

interface AdmissionFlowLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    steps: StepItem[];
  };
}

export default function AdmissionFlowLayout({ data }: AdmissionFlowLayoutProps) {
  return (
    <section id="admission-process" className="py-20 sm:py-28 bg-[#F9FAFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        {/* Timeline container */}
        <div className="relative max-w-5xl mx-auto mt-12">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-blue-200 via-[#0B4DB6] to-green-200 z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-6 relative z-10">
            {data.steps.map((step, i) => (
              <div
                key={i}
                style={{ transitionDelay: `${i * 150}ms` }}
                className="reveal-scale text-center flex flex-col items-center group"
              >
                {/* Step circle */}
                <div className="w-20 h-20 rounded-full bg-white border-2 border-blue-100 flex items-center justify-center font-poppins font-bold text-2xl text-[#0B4DB6] shadow-sm group-hover:bg-[#0B4DB6] group-hover:text-white group-hover:border-[#0B4DB6] transition-all duration-300 transform group-hover:scale-105 mb-6 z-10">
                  {step.number}
                </div>

                {/* Arrow connector (mobile/tablet only, except last step) */}
                {i < 3 && (
                  <div className="lg:hidden h-8 w-[2px] bg-blue-200 my-2" />
                )}

                {/* Step content */}
                <h4 className="font-poppins font-bold text-lg text-[#1F2937] mb-2 group-hover:text-[#0B4DB6] transition-colors">
                  {step.title}
                </h4>
                <p className="font-inter text-xs text-gray-500 leading-relaxed max-w-[220px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
