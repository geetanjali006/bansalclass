import React from "react";
import SectionHeader from "../tier1-components/SectionHeader";

interface FeatureItem {
  title: string;
  desc: string;
}

interface WhyChooseUsLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: FeatureItem[];
  };
}

export default function WhyChooseUsLayout({ data }: WhyChooseUsLayoutProps) {
  return (
    <section id="why-choose-us" className="py-20 sm:py-28 bg-[#F9FAFB] relative overflow-hidden">
      {/* Small background graphic panels */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full filter blur-3xl opacity-40 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full filter blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="reveal">
          <SectionHeader
            badge={data.sectionHeader.badge}
            title={data.sectionHeader.title}
            subtitle={data.sectionHeader.subtitle}
          />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {data.items.map((feat, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${(i % 4) * 100}ms` }}
              className="reveal-scale float-hover bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4"
            >
              {/* Checkmark Icon Container */}
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-green-50 text-[#1FA84A] flex items-center justify-center mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              {/* Text Blocks */}
              <p className="font-inter text-sm sm:text-base text-gray-600 leading-relaxed">
                <strong className="font-semibold text-[#1F2937] block sm:inline mr-1">{feat.title}:</strong>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
