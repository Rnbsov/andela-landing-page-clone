"use client";

import React, { useState } from "react";
import Image from "next/image";

const talentProfiles = [
  {
    name: "Alina K.",
    role: "Frontend Developer",
    former: "Astana IT University",
    description: "React & TypeScript specialist with 3 shipped production apps. Verified coding assessment score: 94%.",
    image: "/images/staff-alina.jpg",
    verified: true,
  },
  {
    name: "Lavrentiy K.",
    role: "Full-Stack Developer",
    former: "SDU",
    description: "React, Node.js & PostgreSQL stack. Built 2 full-stack student projects with 500+ active users. Verified score: 93%.",
    image: "/images/staff-lavrentiy.webp",
    verified: true,
  },
  {
    name: "Janat B.",
    role: "Data Analyst",
    former: "NU",
    description: "SQL, Python, Tableau. Built dashboards for 3 student research projects. GPA 3.9 in Data Science.",
    image: "/images/staff-janattii.jpg",
    verified: true,
  },
  {
    name: "Nurali M.",
    role: "Backend Engineer",
    former: "Satbayev University",
    description: "Node.js & Go developer. Contributed to open-source CLI tools. Verified system design score: 91%.",
    image: "/images/staff-nurali.jpg",
    verified: true,
  },
  {
    name: "Nuray S.",
    role: "Marketing Specialist",
    former: "KIMEP",
    description: "Led 4 student marketing campaigns with 200K+ reach. Google Ads & Meta certified. Copywriting portfolio.",
    image: "/images/staff-nuray.jpg",
    verified: true,
  },
  {
    name: "Tamer L.",
    role: "DevOps Engineer",
    former: "Eurasian National University",
    description: "AWS & Docker certified. Built CI/CD pipelines for 5 university labs. Kubernetes hands-on experience.",
    image: "/images/staff-tamer.jpg",
    verified: true,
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
            Discover pre-verified talent from the Grow marketplace
          </h2>
          <p 
            className="mt-4 max-w-xl"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            Connect with verified student candidates, alumni, and professionals. Import profiles directly into your GrowHR hiring pipeline with one click.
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
                  <div className="relative">
                    <Image
                      src={profile.image}
                      alt={profile.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    {profile.verified && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#338632] rounded-full flex items-center justify-center border-2 border-white">
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-semibold" style={{ color: "rgb(19, 33, 40)" }}>{profile.name}</h3>
                      {profile.verified && (
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-[#E8F0E8] text-[#338632]">
                          Verified
                        </span>
                      )}
                    </div>
                    <p className="text-sm" style={{ color: "rgb(113, 122, 126)" }}>{profile.role}</p>
                  </div>
                </div>
                <p className="text-sm" style={{ color: "rgb(66, 77, 83)", lineHeight: "21px" }}>
                  {profile.description}
                </p>
                <p className="mt-2 text-xs" style={{ color: "rgb(161, 166, 169)" }}>
                  {profile.former}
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
