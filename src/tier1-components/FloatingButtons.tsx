"use client";

import React, { useState, useEffect } from "react";

interface FloatingButtonsProps {
  whatsappUrl: string;
  whatsappText: string;
  callUrl: string;
  onOpenEnquiry: () => void;
}

export default function FloatingButtons({ whatsappUrl, whatsappText, callUrl, onOpenEnquiry }: FloatingButtonsProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const finalWhatsappUrl = `${whatsappUrl}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* Scroll to Top */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-lg text-[#0B4DB6] hover:bg-[#0B4DB6] hover:text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
          aria-label="Scroll to top"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Quick Enquiry Toggle */}
      <button
        onClick={onOpenEnquiry}
        className="w-12 h-12 rounded-full bg-[#FFC107] text-[#1F2937] hover:bg-[#e0ab07] shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Quick Enquiry Form"
        title="Quick Enquiry"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {/* WhatsApp Link */}
      <a
        href={finalWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white hover:bg-[#1ebd5b] shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Support"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.463L0 24zm6.59-4.846c1.6.95 3.197 1.487 4.85 1.488 5.517 0 10.017-4.493 10.02-10.014.001-2.673-1.042-5.187-2.936-7.082C16.636 1.65 14.135.608 11.474.608c-5.522 0-10.021 4.495-10.024 10.016-.002 1.902.485 3.76 1.411 5.372L1.83 22.08l6.233-1.636z" />
        </svg>
      </a>

      {/* Call Now */}
      <a
        href={callUrl}
        className="w-12 h-12 rounded-full bg-[#0B4DB6] text-white hover:bg-blue-700 shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95"
        aria-label="Call admissions desk"
        title="Call Now"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>
    </div>
  );
}
