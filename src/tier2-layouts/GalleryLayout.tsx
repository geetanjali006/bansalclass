"use client";

import React, { useState } from "react";
import Image from "next/image";
import SectionHeader from "../tier1-components/SectionHeader";

interface GalleryItem {
  title: string;
  category: string;
  imageUrl: string;
}

interface GalleryLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    categories: string[];
    items: GalleryItem[];
  };
}

export default function GalleryLayout({ data }: GalleryLayoutProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? data.items
      : data.items.filter((item) => item.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12 reveal-scale">
          {data.categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 font-poppins font-medium text-xs sm:text-sm rounded-full transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#0B4DB6] text-white shadow-md shadow-blue-500/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid with Filter transitions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((photo, i) => (
            <div
              key={`${photo.title}-${i}`}
              onClick={() => setSelectedImageUrl(photo.imageUrl)}
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 aspect-[4/3] shadow-sm animate-in fade-in zoom-in-95 duration-300 reveal-scale cursor-pointer"
            >
              <Image
                src={photo.imageUrl}
                alt={photo.title}
                fill
                sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[#FFC107] font-poppins text-[10px] font-bold uppercase tracking-wider mb-1">
                  {photo.category}
                </span>
                <h4 className="text-white font-poppins font-bold text-sm sm:text-base leading-tight">
                  {photo.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageUrl && (
        <div
          onClick={() => setSelectedImageUrl(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div className="relative max-w-5xl max-h-[90vh] aspect-auto w-full h-full flex items-center justify-center animate-scale-up">
            <button
              onClick={() => setSelectedImageUrl(null)}
              className="absolute top-4 right-4 text-white text-3xl font-light hover:text-gray-300 cursor-pointer focus:outline-none"
            >
              ×
            </button>
            <img
              src={selectedImageUrl}
              alt="Expanded Preview"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
