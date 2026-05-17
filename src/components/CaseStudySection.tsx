"use client";

import React, { useState } from "react";
import Image from "next/image";

const caseStudies = [
  {
    id: "zendesk",
    company: "Zendesk",
    title: "Resolving 100K Tickets with AI-Powered Zendesk",
    description: "Transforming 100K backlogged tickets into a streamlined, growth-driving customer support engine.",
    stat: "3x",
    statLabel: "Reduced resolution times",
    image: "/images/69377337daf11bebf1ff677b_2.jpg",
  },
  {
    id: "gopuff",
    company: "GoPuff",
    title: "GoPuff Boosts Uptime with Azure Flex & HA Postgres",
    description: "Strengthening backend performance from failure-prone to always-on for real-time operations.",
    stat: "80%",
    statLabel: "Database uptime boost",
    image: "/images/6937735139516d07b5f2dddd_image%20(1).png",
  },
  {
    id: "sofi",
    company: "SoFi",
    title: "SoFi Powers AI-Driven Risk Intelligence",
    description: "Transforming risk management from reactive protection to real-time, AI-powered fraud detection and decisioning.",
    stat: "33%",
    statLabel: "Faster project delivery",
    image: "/images/693771ef14adc53803408908_Frame%202087327136.png",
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
            Leading enterprises build and scale AI with Andela.
          </h2>
          <p 
            className="mt-4 max-w-2xl mx-auto"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            Proven AI engineering expertise, trusted partnerships, and results in production.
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
            Book a discovery call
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
            Explore our model
          </a>
        </div>
      </div>
    </section>
  );
}
