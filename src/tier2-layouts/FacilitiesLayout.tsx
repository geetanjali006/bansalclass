import React from "react";
import SectionHeader from "../tier1-components/SectionHeader";
import FacilityCard from "../tier1-components/FacilityCard";

interface FacilityItem {
  icon: string;
  title: string;
  description: string;
}

interface FacilitiesLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: FacilityItem[];
  };
}

export default function FacilitiesLayout({ data }: FacilitiesLayoutProps) {
  return (
    <section id="facilities" className="py-20 sm:py-28 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal">
          <SectionHeader
            badge={data.sectionHeader.badge}
            title={data.sectionHeader.title}
            subtitle={data.sectionHeader.subtitle}
          />
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.items.map((facility, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${(i % 4) * 100}ms` }}
              className="reveal-scale"
            >
              <FacilityCard
                icon={facility.icon}
                title={facility.title}
                description={facility.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
