"use client";

import React, { useState } from "react";
import Image from "next/image";

const talentProfiles = [
  {
    name: "Hammad T.",
    role: "AI Solutions Architect",
    former: "Banque Misr",
    description: "Drives NLP, MLOps, and LLMOps innovation for high regulatory companies",
    image: "/images/69c104f7e6691c10c50ab707_Hammad.png",
    logo: "/images/68deefb09d4883a19f9f9785_Testimonial%20Image%20Container.png",
  },
  {
    name: "Taiwo O.",
    role: "AI Native Full-Stack Engineer",
    former: "Fiserv",
    description: "Builds AI-native, cloud platforms with Kubernetes Docker, and AWS.",
    image: "/images/69c11613fbd8abfea21cd472_Taiwo.png",
    logo: "/images/68deefeaacada62240afa229_Testimonial%20Image%20Container%20(1).png",
  },
  {
    name: "Syed A.",
    role: "Senior Data Engineer",
    former: "The Weather Company",
    description: "Engineers scalable data platforms powering AI-driven analytics & efficiency",
    image: "/images/69c11609b6e8cfff00067b93_Syed%20A.png",
    logo: "/images/68def01646efdb3798594907_Testimonial%20Image%20Container%20(2).png",
  },
  {
    name: "El-Moatasem M.",
    role: "Mobile Developer (AI-Native)",
    former: "IBM",
    description: "Builds AI-native mobile apps with deep expertise in Swift and Objective-C.",
    image: "/images/69c1161ae5c4226219fe8220_El%20Moatasem.png",
    logo: "/images/68def039460b8ae841c65a48_Testimonial%20Image%20Container%20(3).png",
  },
  {
    name: "Rachana B.",
    role: "AI Systems Engineer",
    former: "Deloitte",
    description: "Deploys ML and GenAI models that power enterprise decision systems",
    image: "/images/69c104ab6eb482509053c804_Rachana%20B.png",
    logo: "/images/68def05f0aa3a69217347f03_Testimonial%20Image%20Container%20(4).png",
  },
  {
    name: "Muhammad S.",
    role: "Agentic AI Developer",
    former: "Amazon",
    description: "Accelerates GenAI impact with expert LLM fine-tuning and scalable deployment.",
    image: "/images/69c104d25250ac450d49c4c5_Muhammed.png",
    logo: "/images/68def086e3a06c41a9a3b6ec_Testimonial%20Image%20Container%20(5).png",
  },
];

export default function TalentSliderSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, talentProfiles.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, talentProfiles.length - 2)) % Math.max(1, talentProfiles.length - 2));
  };

  const visibleProfiles = [];
  for (let i = 0; i < 3; i++) {
    visibleProfiles.push(talentProfiles[(currentIndex + i) % talentProfiles.length]);
  }

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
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
              Hire engineers trained to build modern AI systems
            </h2>
            <p 
              className="mt-4 max-w-xl"
              style={{
                fontSize: "18px",
                lineHeight: "27px",
                color: "rgb(66, 77, 83)",
              }}
            >
              Augment your team with AI engineers or deploy a fully-managed team to build and scale AI systems.
            </p>
          </div>
          
          <div className="flex gap-3 mt-6 lg:mt-0">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-[#E8EBEA] flex items-center justify-center text-[#10292C] hover:bg-[#F0F4F3] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-[#E8EBEA] flex items-center justify-center text-[#10292C] hover:bg-[#F0F4F3] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 5L13 10L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Talent Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProfiles.map((profile, index) => (
            <div
              key={`${profile.name}-${index}`}
              className="bg-white rounded-2xl overflow-hidden border border-[#E8EBEA] hover:shadow-lg transition-all duration-300"
            >
              <div className="relative aspect-[3/4] bg-gradient-to-b from-[#F0F4F3] to-[#E8F0E8]">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Image
                    src={profile.logo}
                    alt={profile.former}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold" style={{ color: "rgb(19, 33, 40)" }}>{profile.name}</h3>
                    <p className="text-sm" style={{ color: "rgb(113, 122, 126)" }}>{profile.role}</p>
                  </div>
                </div>
                <p className="text-sm" style={{ color: "rgb(66, 77, 83)", lineHeight: "21px" }}>
                  {profile.description}
                </p>
                <p className="mt-2 text-xs" style={{ color: "rgb(161, 166, 169)" }}>
                  Formerly at {profile.former}
                </p>
              </div>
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
