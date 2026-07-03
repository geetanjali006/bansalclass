import React from "react";
import SectionHeader from "../tier1-components/SectionHeader";
import FacultyCard from "../tier1-components/FacultyCard";

interface FacultyItem {
  name: string;
  subject: string;
  experience: string;
  qualification: string;
  photoUrl: string;
}

interface FacultyLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: FacultyItem[];
  };
}

export default function FacultyLayout({ data }: FacultyLayoutProps) {
  return (
    <section id="faculty" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        {/* Faculty Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.items.map((teacher, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${i * 150}ms` }}
              className="reveal-scale"
            >
              <FacultyCard
                name={teacher.name}
                subject={teacher.subject}
                experience={teacher.experience}
                qualification={teacher.qualification}
                photoUrl={teacher.photoUrl}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
