import React from "react";
import Image from "next/image";

interface FacultyCardProps {
  name: string;
  subject: string;
  experience: string;
  qualification: string;
  photoUrl: string;
}

export default function FacultyCard({ name, subject, experience, qualification, photoUrl }: FacultyCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      {/* Faculty Headshot */}
      <div className="relative aspect-[4/3] w-full bg-gray-50 overflow-hidden">
        <Image
          src={photoUrl}
          alt={`${name} Profile`}
          fill
          sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        {/* Subject Label Overlay */}
        <div className="absolute bottom-3 left-3 bg-[#0B4DB6]/90 backdrop-blur-sm text-white text-xs font-bold font-poppins px-3 py-1.5 rounded-lg shadow-sm">
          {subject}
        </div>
      </div>

      {/* Info Details */}
      <div className="p-6">
        <h4 className="font-poppins font-bold text-lg text-[#1F2937] mb-1 group-hover:text-[#0B4DB6] transition-colors">
          {name}
        </h4>
        <p className="font-inter text-xs text-[#1FA84A] font-semibold mb-3">
          {experience}
        </p>
        <p className="font-inter text-xs text-gray-500 leading-relaxed border-t border-gray-50 pt-3">
          📚 {qualification}
        </p>
      </div>
    </div>
  );
}
