"use client";

import React, { useState, useEffect, useRef } from "react";
import SectionHeader from "../tier1-components/SectionHeader";
import TestimonialCard from "../tier1-components/TestimonialCard";

interface TestimonialItem {
  rating: number;
  quote: string;
  name: string;
  subtext: string;
}

interface TestimonialsLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: TestimonialItem[];
  };
}

export default function TestimonialsLayout({ data }: TestimonialsLayoutProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = data.items.length;
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setActiveIndex((prevIndex) =>
          prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
        ),
      6000 // slide delay 6s
    );

    return () => {
      resetTimeout();
    };
  }, [activeIndex, totalSlides]);

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#F9FAFB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        {/* Custom Slider / Testimonials Grid */}
        <div className="relative max-w-4xl mx-auto reveal-scale">
          {/* Slides Container */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {data.items.map((testimonial, i) => (
                <div key={i} className="w-full flex-shrink-0 px-2 sm:px-4">
                  <div className="max-w-2xl mx-auto h-full">
                    <TestimonialCard
                      rating={testimonial.rating}
                      quote={testimonial.quote}
                      name={testimonial.name}
                      subtext={testimonial.subtext}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() =>
              setActiveIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1))
            }
            className="absolute top-1/2 left-[-20px] sm:left-[-50px] -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md text-gray-500 hover:text-[#0B4DB6] hover:shadow-lg flex items-center justify-center transition-all cursor-pointer z-10"
            aria-label="Previous review"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() =>
              setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1))
            }
            className="absolute top-1/2 right-[-20px] sm:right-[-50px] -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md text-gray-500 hover:text-[#0B4DB6] hover:shadow-lg flex items-center justify-center transition-all cursor-pointer z-10"
            aria-label="Next review"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {data.items.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === i ? "w-8 bg-[#0B4DB6]" : "bg-gray-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
