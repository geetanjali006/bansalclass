import React from "react";

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

interface FooterProps {
  data: {
    aboutText: string;
    socials: SocialLink[];
    copyright: string;
  };
  brandName: string;
  brandSubtitle: string;
  quickLinks: Array<{ label: string; href: string }>;
  courses: Array<{ title: string }>;
  contact: {
    address: string;
    phone: string;
    email: string;
  };
}

export default function Footer({ data, brandName, brandSubtitle, quickLinks, courses, contact }: FooterProps) {
  // Mapping social icon names to SVGs
  const getSocialIcon = (name: string) => {
    const baseClass = "w-5 h-5 fill-current";
    switch (name.toLowerCase()) {
      case "facebook":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className={baseClass} viewBox="0 0 24 24">
            <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
          </svg>
        );
      case "twitter":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className={baseClass} viewBox="0 0 24 24">
            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
          </svg>
        );
      case "instagram":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className={baseClass} viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        );
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        );
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 font-inter pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* About & Branding Column */}
        <div className="space-y-6">
          <div className="flex flex-col">
            <span className="font-poppins font-black text-xl tracking-tight text-white leading-none">
              {brandName}
            </span>
            <span className="font-poppins text-[10px] tracking-[0.15em] font-bold text-[#FFC107] uppercase mt-1.5">
              {brandSubtitle}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            {data.aboutText}
          </p>
          <div className="flex space-x-4">
            {data.socials.map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-800 hover:bg-[#0B4DB6] hover:text-white flex items-center justify-center transition-colors text-gray-400"
                aria-label={`Follow us on ${social.name}`}
              >
                {getSocialIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="font-poppins font-bold text-sm text-white uppercase tracking-wider mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link, i) => (
              <li key={i}>
                <a href={link.href} className="hover:text-white transition-colors flex items-center space-x-2">
                  <span className="text-[#FFC107]">➔</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses Column */}
        <div>
          <h4 className="font-poppins font-bold text-sm text-white uppercase tracking-wider mb-6">
            Our Courses
          </h4>
          <ul className="space-y-3 text-sm">
            {courses.slice(0, 5).map((course, i) => (
              <li key={i}>
                <a href="#courses" className="hover:text-white transition-colors flex items-center space-x-2">
                  <span className="text-blue-500">▪</span>
                  <span>{course.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="space-y-4">
          <h4 className="font-poppins font-bold text-sm text-white uppercase tracking-wider mb-6">
            Contact Us
          </h4>
          <div className="text-sm space-y-3 text-gray-400">
            <p className="flex items-start space-x-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{contact.address}</span>
            </p>
            <p className="flex items-center space-x-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#1FA84A] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors">{contact.phone}</a>
            </p>
            <p className="flex items-center space-x-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#FFC107] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors truncate">{contact.email}</a>
            </p>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-800 pt-8 text-center text-xs text-gray-500 font-inter">
        <p>{data.copyright}</p>
      </div>
    </footer>
  );
}
