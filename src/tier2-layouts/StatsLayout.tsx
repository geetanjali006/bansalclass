"use client";

import React, { useEffect, useState, useRef } from "react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsLayoutProps {
  data: {
    items: StatItem[];
  };
}

function Counter({ targetValue, duration = 2000 }: { targetValue: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = targetValue;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / 50), 30);
    const step = (end - start) / (totalMiliseconds / incrementTime);

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [hasStarted, targetValue, duration]);

  // Formatter for large selections
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toLocaleString();
    }
    return num;
  };

  return (
    <div ref={elementRef} className="font-poppins font-extrabold text-4xl sm:text-5xl text-[#0B4DB6] leading-none mb-2">
      {formatNumber(count)}
    </div>
  );
}

export default function StatsLayout({ data }: StatsLayoutProps) {
  return (
    <section className="bg-blue-50 py-12 sm:py-16 relative border-y border-blue-100/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {data.items.map((stat, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${i * 100}ms` }}
              className="reveal-scale flex flex-col items-center justify-center p-4"
            >
              <div className="flex items-baseline justify-center">
                <Counter targetValue={stat.value} />
                <span className="font-poppins font-extrabold text-3xl sm:text-4xl text-[#0B4DB6] ml-0.5">
                  {stat.suffix}
                </span>
              </div>
              <div className="font-inter text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
