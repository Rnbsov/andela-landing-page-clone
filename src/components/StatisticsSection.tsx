"use client";

import React, { useEffect, useRef, useState } from "react";

const stats = [
  { value: 50, suffix: "+", label: "companies hiring with GrowHR" },
  { value: 12, suffix: "K+", label: "candidates processed through ATS" },
  { value: 95, suffix: "%", label: "customer satisfaction rating" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function StatisticsSection() {
  return (
    <section className="py-20 lg:py-28 gradient-white-lightgrey">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <p 
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            GrowHR is designed for startups and SMBs that need modern HR without the enterprise price tag. Start with a free ATS, then grow into onboarding, payroll, and performance management as your team scales.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-12 lg:gap-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div 
                className="font-heading"
                style={{
                  fontSize: "72px",
                  fontWeight: 400,
                  lineHeight: "86.4px",
                  letterSpacing: "-0.72px",
                  color: "rgb(19, 33, 40)",
                }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p 
                className="mt-3"
                style={{ 
                  fontSize: "16px", 
                  color: "rgb(66, 77, 83)",
                  lineHeight: "24px",
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 flex items-center justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2"
            style={{
              fontSize: "18px",
              fontWeight: 400,
              fontFamily: "var(--font-inter), Inter, sans-serif",
              lineHeight: "18px",
              letterSpacing: "-0.3px",
              color: "rgb(255, 255, 255)",
              backgroundColor: "rgb(19, 33, 40)",
              padding: "16px 24px",
              borderRadius: "1600px",
              border: "1px solid rgb(0, 0, 0)",
            }}
          >
            Start for Free
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2"
            style={{
              fontSize: "18px",
              fontWeight: 400,
              fontFamily: "var(--font-inter), Inter, sans-serif",
              lineHeight: "18px",
              letterSpacing: "-0.3px",
              color: "rgb(51, 134, 50)",
              backgroundColor: "rgba(16, 41, 44, 0)",
              padding: "16px 24px",
              borderRadius: "1600px",
              border: "1px solid rgb(0, 0, 0)",
            }}
          >
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
