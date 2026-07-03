import React from "react";

interface TickerProps {
  items: string[];
}

export default function Ticker({ items }: TickerProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full bg-[#090e1a] text-white text-[11px] sm:text-xs py-2.5 overflow-hidden border-b border-gray-800 relative z-50">
      <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] cursor-pointer">
        {/* Render twice for continuous loop */}
        {items.map((item, i) => (
          <span key={`a-${i}`} className="mx-8 font-medium font-inter flex items-center flex-shrink-0">
            {item}
          </span>
        ))}
        {items.map((item, i) => (
          <span key={`b-${i}`} className="mx-8 font-medium font-inter flex items-center flex-shrink-0">
            {item}
          </span>
        ))}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
