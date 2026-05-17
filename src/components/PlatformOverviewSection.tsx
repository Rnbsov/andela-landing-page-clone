"use client";

import React from "react";

const pillars = [
  {
    title: "Blended Teams",
    subtitle: "Deploy AI-native engineers into production systems",
    features: [
      "Builders: AI application engineers",
      "Integrators: AI systems and infrastructure engineers",
      "Scalers: AI platform and production engineers",
    ],
    cta: "Learn more",
  },
  {
    title: "AI SYSTEM DEVELOPMENT",
    subtitle: "Train models and build production AI systems",
    features: [
      "Data Readiness for AI: ingestion, annotation, governance",
      "AI Model Alignment: fine-tuning, RLHF, model optimization",
      "Enterprise AI Retrieval: RAG, AI knowledge governance",
      "AI in Production: agentic AI & AI deployment systems",
    ],
    cta: "Learn more",
  },
  {
    title: "Training as a Service (TaaS)",
    subtitle: "Upskill your engineering workforce for AI",
    features: [
      "LLM engineering: RAG systems & model fine-tuning",
      "Agentic AI systems: architecture & multi-step workflows",
      "AI in production: LLMOps, observability & CI/CD",
      "AI strategy & leadership: alignment, compliance and adoption",
    ],
    cta: "Learn more",
  },
];

export default function PlatformOverviewSection() {
  return (
    <section className="py-20 lg:py-28 gradient-white-smoke">
      <div className="max-w-[1440px] mx-auto px-20">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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
            One platform to hire, build AI, and upskill teams
          </h2>
          <p 
            className="mt-5"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            Access AI engineers, production delivery, and workforce training in a single platform designed for enterprise AI transformation.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-white rounded-2xl p-8 border border-[#E8EBEA]"
            >
              <h3 
                className="text-xl font-semibold mb-2"
                style={{ color: "rgb(19, 33, 40)" }}
              >
                {pillar.title}
              </h3>
              
              <p 
                className="mb-6"
                style={{ color: "rgb(66, 77, 83)", fontSize: "16px", lineHeight: "24px" }}
              >
                {pillar.subtitle}
              </p>
              
              <ul className="space-y-3">
                {pillar.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <rect width="20" height="20" rx="10" fill="#338632" />
                      <path d="M6 10L9 13L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ fontSize: "14px", color: "rgb(43, 55, 61)" }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="#" 
                className="inline-flex items-center gap-2 mt-6 font-medium transition-opacity hover:opacity-80"
                style={{ color: "rgb(51, 134, 50)", fontSize: "16px" }}
              >
                {pillar.cta}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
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
        </div>
      </div>
    </section>
  );
}
