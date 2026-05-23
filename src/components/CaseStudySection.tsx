"use client";

import React, { useState } from "react";
import Image from "next/image";

const caseStudies = [
  {
    id: "techstart",
    company: "TechStart",
    title: "TechStart Cuts Time-to-Hire by 60% with GrowHR",
    description: "A 30-person tech startup replaced spreadsheets with GrowHR's ATS, reducing average time-to-hire from 45 days to 18 days.",
    stat: "60%",
    statLabel: "Faster time-to-hire",
    image: "/images/69377337daf11bebf1ff677b_2.jpg",
  },
  {
    id: "greenleaf",
    company: "GreenLeaf",
    title: "GreenLeaf Scales from 20 to 200 Employees",
    description: "A growing ecommerce company used GrowHR's phased approach — starting with recruiting, then adding onboarding and time-off management as they scaled.",
    stat: "10x",
    statLabel: "Team size growth managed",
    image: "/images/case-study-1.jpg",
  },
  {
    id: "dataflow",
    company: "DataFlow",
    title: "DataFlow Taps Grow Student Marketplace for Talent",
    description: "By connecting GrowHR to the Grow student marketplace, DataFlow hired 15 verified interns who converted to full-time roles within 6 months.",
    stat: "92%",
    statLabel: "Intern-to-hire conversion",
    image: "/images/case-study-2.jpg",
  },
];

export default function CaseStudySection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 lg:py-28 gradient-white-smoke">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="text-center mb-12">
          <p 
            className="text-sm uppercase tracking-wider mb-4"
            style={{ color: "rgb(161, 166, 169)", letterSpacing: "0.1em" }}
          >
            CASE STUDIES
          </p>
          <h2 
            className="font-heading"
            style={{
              fontSize: "48px",
              fontWeight: 400,
              lineHeight: "57.6px",
              letterSpacing: "-0.48px",
              color: "rgb(19, 33, 40)",
            }}
          >
            Companies of all sizes grow their teams with GrowHR.
          </h2>
          <p 
            className="mt-4 max-w-2xl mx-auto"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            From startups to mid-market companies — see how GrowHR transforms recruiting and HR operations.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-[#F0F4F3] rounded-xl">
            {caseStudies.map((study, index) => (
              <button
                key={study.id}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === index
                    ? "bg-white text-[#10292C] shadow-sm"
                    : "text-[#717A7E] hover:text-[#10292C]"
                }`}
              >
                {study.company}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl overflow-hidden border border-[#E8EBEA] shadow-sm">
              <div className="relative aspect-[16/10]">
                <Image
                  src={caseStudies[activeTab].image}
                  alt={caseStudies[activeTab].company}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h3 
              className="font-heading"
              style={{
                fontSize: "36px",
                fontWeight: 400,
                lineHeight: "43.2px",
                letterSpacing: "-0.36px",
                color: "rgb(19, 33, 40)",
              }}
            >
              {caseStudies[activeTab].title}
            </h3>
            <p 
              className="mt-4"
              style={{
                fontSize: "18px",
                lineHeight: "27px",
                color: "rgb(66, 77, 83)",
              }}
            >
              {caseStudies[activeTab].description}
            </p>
            
            <div className="mt-8">
              <div 
                className="font-heading"
                style={{
                  fontSize: "48px",
                  fontWeight: 400,
                  lineHeight: "57.6px",
                  color: "rgb(51, 134, 50)",
                }}
              >
                {caseStudies[activeTab].stat}
              </div>
              <div 
                className="mt-1"
                style={{ fontSize: "16px", color: "rgb(66, 77, 83)" }}
              >
                {caseStudies[activeTab].statLabel}
              </div>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 mt-8 font-medium transition-opacity hover:opacity-80"
              style={{ color: "rgb(51, 134, 50)", fontSize: "16px" }}
            >
              Read case study
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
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
