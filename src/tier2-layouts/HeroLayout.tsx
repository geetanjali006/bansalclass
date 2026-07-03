import React, { useState, useEffect } from "react";
import Image from "next/image";

interface HeroLayoutProps {
  data: {
    badge: string;
    headline: string;
    headlineHighlight: string;
    description: string;
    imageUrl: string;
    sealUrl?: string;
    ctas: {
      apply: string;
      enquire: string;
      brochure: string;
      phone: string;
    };
  };
  onOpenEnquiry: (course?: string) => void;
}

export default function HeroLayout({ data, onOpenEnquiry }: HeroLayoutProps) {
  const slides = [
    {
      src: "/assets/vk_bansal.jpg",
      name: "Late V.K. Bansal",
      designation: "Founder, Bansal Classes"
    },
    {
      src: "/assets/sameer_bansal_md.jpg",
      name: "Sameer Bansal",
      designation: "MD & CEO"
    },
    {
      src: "/assets/classroom_center.jpg",
      name: "Elite Classroom",
      designation: "Visakhapatnam Center"
    },
    {
      src: "/assets/building_front.jpg",
      name: "Bansal Classes Tower",
      designation: "Kota Academic Block"
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="relative md:h-[750px] lg:h-[800px] bg-[#F8FAFC] border-b border-gray-200 select-none overflow-hidden flex flex-col md:flex-row">
      
      {/* Soft luxury branding backdrop glows for background depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(11,77,182,0.05),transparent_40%)] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_80%,rgba(226,184,53,0.03),transparent_40%)] pointer-events-none z-0" />

      {/* LEFT AREA: Luxury Text Column */}
      <div className="w-full md:w-[48%] flex items-center py-24 md:py-0 relative z-10">
        <div className="max-w-md mx-auto md:mx-0 px-6 sm:px-10 lg:px-12 xl:px-16 text-left space-y-8 sm:space-y-10">
          
          {/* Sub-Header taglines - Animated entrance (delay-75) */}
          <div className="animate-fade-in-up delay-75 flex flex-wrap items-center gap-2 sm:gap-3.5 font-inter text-[10px] sm:text-xs tracking-[0.34em] font-bold text-[#00205B]/90 uppercase">
            <span>Since 1981</span>
            <span className="text-[#FFC107] font-black">•</span>
            <span>KOTA'S PIONEER BRAND</span>
          </div>

          {/* Main Titles - Animated entrance (delay-150) */}
          <div className="animate-fade-in-up delay-150 space-y-4.5">
            <h1 className="font-serif font-black text-4xl sm:text-5xl md:text-[44px] lg:text-5xl xl:text-[58px] text-[#00205B] tracking-wide leading-none uppercase">
              BANSAL CLASSES
            </h1>
            <p className="font-serif font-medium text-xl sm:text-2xl lg:text-[28px] text-gray-500 tracking-wide pt-1 italic">
              The Place Where Top Rankers Begin.
            </p>
          </div>

          {/* Minimal Key Stats Row - Animated entrance (delay-300) */}
          <div className="animate-fade-in-up delay-300 flex items-center gap-8 sm:gap-14 pt-2">
            <div className="space-y-1">
              <span className="block font-serif font-medium text-2xl sm:text-3xl lg:text-4xl text-[#00205B] tracking-wide">
                25+ Years
              </span>
              <span className="block font-inter text-[9px] sm:text-xs tracking-[0.25em] text-[#E2B835] font-extrabold uppercase">
                Faculty
              </span>
            </div>
            
            {/* Elegant vertical divider line */}
            <div className="h-10 w-px bg-gradient-to-b from-[#00205B]/30 to-transparent" />
            
            <div className="space-y-1">
              <span className="block font-serif font-medium text-2xl sm:text-3xl lg:text-4xl text-[#00205B] tracking-wide">
                100,000+
              </span>
              <span className="block font-inter text-[9px] sm:text-xs tracking-[0.25em] text-[#E2B835] font-extrabold uppercase">
                Selections
              </span>
            </div>
          </div>

          {/* CTA Link - Animated entrance (delay-450) */}
          <div className="animate-fade-in-up delay-450 pt-4">
            <button
              onClick={() => onOpenEnquiry("Admissions 2026-27")}
              className="group inline-flex items-center justify-center space-x-3 font-poppins font-extrabold text-xs sm:text-sm tracking-[0.2em] bg-[#FFC107] hover:bg-[#e0a800] text-[#00205B] px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer uppercase select-none"
            >
              <span>Apply Now</span>
              <span className="inline-block transform transition-transform duration-300 group-hover:translate-x-1.5 font-bold">
                →
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* RIGHT AREA: Extended Slideshow Column (62% on desktop) with responsive CSS clip-path slant */}
      <div className="w-full h-[450px] md:h-full md:w-[62%] md:absolute md:right-0 md:top-0 md:bottom-0 overflow-hidden z-20 hero-clip-slant">
        <div className="w-full h-full relative">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Unzoomed, standard scale layout image */}
              <Image
                src={slide.src}
                alt={slide.name}
                fill
                className={`${
                  slide.src === "/assets/vk_bansal.jpg"
                    ? "object-contain bg-white"
                    : "object-cover"
                } object-center scale-100`}
                priority={index === 0}
              />
              
              {/* Soft dark gradient mask for high-contrast caption legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent z-10" />

              {/* Slide Detail Overlay Label with elegant fade & slide animation */}
              <div 
                className={`absolute bottom-10 left-6 sm:left-12 md:left-24 text-left text-white z-20 font-poppins transition-all duration-700 transform ${
                  index === activeSlide 
                    ? "opacity-100 translate-y-0 scale-100" 
                    : "opacity-0 translate-y-4 scale-95"
                }`}
              >
                <span className="block text-[#E2B835] font-black text-sm sm:text-base md:text-lg tracking-widest uppercase">
                  {slide.name}
                </span>
                <span className="block text-gray-300 font-inter text-[10px] sm:text-[11px] md:text-xs font-semibold uppercase mt-0.5 tracking-widest opacity-90">
                  {slide.designation}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
