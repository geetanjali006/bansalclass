"use client";

import React, { useState } from "react";
import SectionHeader from "../tier1-components/SectionHeader";
import Button from "../tier1-components/Button";

interface ContactLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    address: string;
    phone: string;
    email: string;
    hours: string;
    mapEmbedUrl: string;
  };
}

export default function ContactLayout({ data }: ContactLayoutProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", course: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Contact Details & Google Maps Column */}
          <div className="lg:col-span-5 space-y-8 reveal-left">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 space-y-6">
              <h4 className="font-poppins font-bold text-lg text-[#1F2937] mb-4">Admissions Office</h4>
              <div className="space-y-4 font-inter text-sm text-gray-600">
                <p className="flex items-start space-x-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{data.address}</span>
                </p>
                <p className="flex items-center space-x-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#1FA84A] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${data.phone}`} className="hover:text-[#0B4DB6] transition-colors">{data.phone}</a>
                </p>
                <p className="flex items-center space-x-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#FFC107] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href={`mailto:${data.email}`} className="hover:text-[#0B4DB6] transition-colors">{data.email}</a>
                </p>
                <p className="flex items-start space-x-3 border-t border-gray-200/50 pt-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>
                    <span className="block font-semibold text-[#1F2937] mb-0.5">Office Hours:</span>
                    {data.hours}
                  </span>
                </p>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative">
              <iframe
                title="Athena Academy Location Map"
                src={data.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-gray-50 p-8 rounded-2xl border border-gray-100 reveal-right">
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-[#1FA84A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-poppins font-bold text-xl text-gray-800 mb-2">Message Sent!</h4>
                <p className="font-inter text-sm text-gray-600 max-w-sm mx-auto mb-6">
                  Thank you for writing to us. We have received your query and will get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-6 py-2 bg-[#0B4DB6] text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h4 className="font-poppins font-bold text-lg text-[#1F2937] mb-6">Send an Enquiry</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Snehal Anand"
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0B4DB6] focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit number"
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0B4DB6] focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0B4DB6] focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Course Interested In <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-[#0B4DB6] focus:ring-2 focus:ring-blue-100 transition-all"
                    >
                      <option value="" disabled>Select a course</option>
                      <option value="Foundation Class 8th">Foundation - Class 8th</option>
                      <option value="Foundation Class 9th">Foundation - Class 9th</option>
                      <option value="Foundation Class 10th">Foundation - Class 10th</option>
                      <option value="JEE Preparation">JEE (Main + Advanced)</option>
                      <option value="NEET Preparation">NEET (UG)</option>
                      <option value="Long Term Batch">Long Term Batch</option>
                      <option value="Repeater Batch">Repeater / Dropper Batch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    Your Message / Query
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter your query here..."
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0B4DB6] focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <div>
                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-3 text-base"
                  >
                    {status === "submitting" ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white mr-2" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <span>Send Message</span>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
