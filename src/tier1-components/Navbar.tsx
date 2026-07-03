"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  data: {
    brandName: string;
    brandSubtitle: string;
    logoUrl: string;
    links: NavLink[];
    ctaText: string;
    demoCtaText?: string;
  };
  onOpenEnquiry: (course?: string) => void;
}

export default function Navbar({ data, onOpenEnquiry }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-4 z-40 w-[95%] max-w-7xl mx-auto transition-all duration-300 rounded-full bg-white/95 backdrop-blur-md shadow-md border border-gray-100/80 ${
        isScrolled ? "py-2 shadow-lg shadow-blue-500/5" : "py-3"
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Group on the left */}
          <a href="#home" className="flex items-center space-x-2.5 sm:space-x-3 group flex-shrink-0 select-none">
            {/* High-res Gold Seal Logo */}
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0">
              <Image
                src="/assets/seal_logo_highres.jpg"
                alt="Bansal Classes 1981 Seal"
                fill
                className="object-contain"
                priority
              />
            </div>
            
            {/* Vertical Divider */}
            <div className="h-8 w-px bg-gray-200 self-center" />

            {/* Extended Main Logo */}
            <div className="relative w-52 h-11 sm:w-60 sm:h-13">
              <Image
                src={data.logoUrl}
                alt={`${data.brandName} Logo`}
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </a>

          {/* Navigation links in the middle */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {data.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="font-poppins text-xs lg:text-sm font-semibold text-gray-600 hover:text-[#0B4DB6] px-3 py-1.5 rounded-full hover:bg-gray-50 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons on the right (Enquire + Special Demo Button) inside the nav bar */}
          <div className="hidden md:flex items-center space-x-2 flex-shrink-0">
            {/* Special Demo Classes Button (Green Accent) */}
            {data.demoCtaText && (
              <button
                onClick={() => onOpenEnquiry("Free Demo Class")}
                className="px-4 py-2 bg-[#1FA84A] hover:bg-green-600 text-white font-poppins font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer hover:scale-102 active:scale-98"
              >
                {data.demoCtaText}
              </button>
            )}
            
            {/* Enquire Now Button (Primary Blue) */}
            <button
              onClick={() => onOpenEnquiry()}
              className="px-4 py-2 bg-[#0B4DB6] hover:bg-blue-700 text-white font-poppins font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer hover:scale-102 active:scale-98"
            >
              {data.ctaText}
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full text-gray-600 hover:bg-gray-100 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white rounded-b-3xl border-t border-gray-100 ${
          isMobileMenuOpen ? "max-h-[450px] opacity-100 visible mt-2" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1">
          {data.links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-poppins font-medium text-gray-700 hover:bg-gray-50 hover:text-[#0B4DB6] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 px-3 flex flex-col space-y-2">
            {data.demoCtaText && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenEnquiry("Free Demo Class");
                }}
                className="w-full py-3 bg-[#1FA84A] hover:bg-green-600 text-white font-poppins font-semibold text-center rounded-full transition-colors cursor-pointer shadow-sm text-sm"
              >
                {data.demoCtaText}
              </button>
            )}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3 bg-[#0B4DB6] hover:bg-blue-700 text-white font-poppins font-semibold text-center rounded-full transition-colors cursor-pointer shadow-sm text-sm"
            >
              {data.ctaText}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
