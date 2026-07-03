import React from "react";

interface TestimonialCardProps {
  rating: number;
  quote: string;
  name: string;
  subtext: string;
}

export default function TestimonialCard({ rating, quote, name, subtext }: TestimonialCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
      {/* Stars */}
      <div className="flex space-x-1 mb-4 text-[#FFC107]">
        {Array.from({ length: rating }).map((_, i) => (
          <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="font-inter text-sm text-gray-600 italic leading-relaxed mb-6 flex-grow">
        "{quote}"
      </p>

      {/* Author Details */}
      <div className="border-t border-gray-50 pt-4 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center font-poppins font-bold text-sm text-[#0B4DB6] uppercase">
          {name.charAt(0)}
        </div>
        <div>
          <h5 className="font-poppins font-bold text-sm text-[#1F2937] leading-none mb-1">
            {name}
          </h5>
          <span className="font-inter text-xs text-gray-500 font-medium">
            {subtext}
          </span>
        </div>
      </div>
    </div>
  );
}
