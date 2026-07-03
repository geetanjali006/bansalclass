import React from "react";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 text-left flex justify-between items-center bg-white hover:bg-gray-50/50 transition-colors focus:outline-none cursor-pointer"
      >
        <span className="font-poppins font-semibold text-sm sm:text-base text-[#1F2937]">
          {question}
        </span>
        <span className={`w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#0B4DB6] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-[200px] opacity-100 border-t border-gray-50" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-6 font-inter text-sm text-gray-500 leading-relaxed bg-gray-50/30">
          {answer}
        </div>
      </div>
    </div>
  );
}
