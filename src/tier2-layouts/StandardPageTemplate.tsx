"use client";

import React, { useState, useEffect } from "react";
import Ticker from "../tier1-components/Ticker";
import Navbar from "../tier1-components/Navbar";
import Footer from "../tier1-components/Footer";
import FloatingButtons from "../tier1-components/FloatingButtons";
import EnquiryModal from "../tier1-components/EnquiryModal";

// Import Layouts
import HeroLayout from "./HeroLayout";
import StatsLayout from "./StatsLayout";
import AboutLayout from "./AboutLayout";
import LeadershipLayout from "./LeadershipLayout";
import ProgramsLayout from "./ProgramsLayout";
import CoursesLayout from "./CoursesLayout";
import ResultsLayout from "./ResultsLayout";
import BlogLayout from "./BlogLayout";
import WhyChooseUsLayout from "./WhyChooseUsLayout";
import FacultyLayout from "./FacultyLayout";
import FacilitiesLayout from "./FacilitiesLayout";
import TestimonialsLayout from "./TestimonialsLayout";
import GalleryLayout from "./GalleryLayout";
import AdmissionFlowLayout from "./AdmissionFlowLayout";
import FAQLayout from "./FAQLayout";
import ContactLayout from "./ContactLayout";
import Button from "../tier1-components/Button";

interface StandardPageTemplateProps {
  content: any;
}

export default function StandardPageTemplate({ content }: StandardPageTemplateProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetCourse, setTargetCourse] = useState("");

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenEnquiry = (courseName?: string) => {
    setTargetCourse(courseName || "");
    setIsModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsModalOpen(false);
    setTargetCourse("");
  };

  return (
    <div className="flex flex-col min-h-screen text-gray-800">
      {/* 1. Latest News Scrolling Announcement Ticker */}
      {content.ticker && <Ticker items={content.ticker.items} />}

      {/* 2. Sticky Header / Navbar */}
      {content.navbar && (
        <Navbar data={content.navbar} onOpenEnquiry={handleOpenEnquiry} />
      )}

      {/* Main Sections flow */}
      <main className="flex-grow">
        {/* 3. Hero Section */}
        {content.hero && (
          <HeroLayout data={content.hero} onOpenEnquiry={handleOpenEnquiry} />
        )}

        {/* 4. Trust Indicators (Achievements) */}
        {content.stats && <StatsLayout data={content.stats} />}

        {/* Dedicated About Section */}
        {content.about && <AboutLayout data={content.about} />}

        {/* Leadership & Vision Section */}
        {content.leadership && <LeadershipLayout data={content.leadership} />}

        {/* 5. Courses Section */}
        {content.courses && (
          <CoursesLayout data={content.courses} onOpenEnquiry={handleOpenEnquiry} />
        )}

        {/* Diverse range of programs Section */}
        {content.programs && <ProgramsLayout data={content.programs} />}

        {/* 6. Top Results Section */}
        {content.results && <ResultsLayout data={content.results} />}

        {/* 7. Why Choose Us Section */}
        {content.whyChooseUs && <WhyChooseUsLayout data={content.whyChooseUs} />}

        {/* 8. Faculty Section */}
        {content.faculty && <FacultyLayout data={content.faculty} />}

        {/* 9. Facilities Section */}
        {content.facilities && <FacilitiesLayout data={content.facilities} />}

        {/* Extra: Scholarship Test Banner */}
        {content.scholarship && (
          <section className="bg-gradient-to-r from-[#0B4DB6] to-blue-800 py-16 text-white relative overflow-hidden">
            {/* Visual grid backdrop lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="max-w-5xl mx-auto px-6 text-center relative z-10 space-y-6">
              <span className="inline-block bg-[#FFC107] text-[#1F2937] text-xs font-bold font-poppins uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
                {content.scholarship.badge}
              </span>
              <h2 className="font-poppins font-extrabold text-2xl sm:text-4xl tracking-tight leading-tight">
                {content.scholarship.title}
              </h2>
              <p className="font-inter text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
                {content.scholarship.subtitle}
              </p>
              <div className="pt-2">
                <Button
                  onClick={() => handleOpenEnquiry("JEE Preparation")}
                  variant="secondary"
                  className="px-8 py-3.5 text-base text-[#1F2937] font-bold"
                >
                  {content.scholarship.ctaText}
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* 10. Testimonials Section */}
        {content.testimonials && <TestimonialsLayout data={content.testimonials} />}

        {/* 11. Gallery Section */}
        {content.gallery && <GalleryLayout data={content.gallery} />}

        {/* Resources & Insights Blog Section */}
        {content.blog && (
          <BlogLayout data={content.blog} onOpenEnquiry={handleOpenEnquiry} />
        )}

        {/* 12. Admission Process Flow */}
        {content.admissionFlow && <AdmissionFlowLayout data={content.admissionFlow} />}

        {/* Extra: FAQ Accordion */}
        {content.faqs && <FAQLayout data={content.faqs} />}

        {/* 13. Contact Section */}
        {content.contact && <ContactLayout data={content.contact} />}
      </main>

      {/* 14. Footer */}
      {content.footer && (
        <Footer
          data={content.footer}
          brandName={content.navbar.brandName}
          brandSubtitle={content.navbar.brandSubtitle}
          quickLinks={content.navbar.links}
          courses={content.courses.items}
          contact={content.contact}
        />
      )}

      {/* Floating Buttons */}
      {content.floating && (
        <FloatingButtons
          whatsappUrl={content.floating.whatsappUrl}
          whatsappText={content.floating.whatsappText}
          callUrl={content.floating.callUrl}
          onOpenEnquiry={() => handleOpenEnquiry()}
        />
      )}

      {/* Overlays / Modals */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={handleCloseEnquiry}
        defaultCourse={targetCourse}
      />
    </div>
  );
}
