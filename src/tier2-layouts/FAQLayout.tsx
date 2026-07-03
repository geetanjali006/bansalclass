"use client";

import React, { useState } from "react";
import SectionHeader from "../tier1-components/SectionHeader";
import AccordionItem from "../tier1-components/AccordionItem";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQLayoutProps {
  data: {
    sectionHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: FAQItem[];
  };
}

export default function FAQLayout({ data }: FAQLayoutProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={data.sectionHeader.badge}
          title={data.sectionHeader.title}
          subtitle={data.sectionHeader.subtitle}
        />

        {/* Accordions Wrapper */}
        <div className="space-y-4 reveal-scale">
          {data.items.map((item, i) => (
            <AccordionItem
              key={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              onToggle={() => handleToggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
