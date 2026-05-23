"use client";

import React from "react";

const testimonials = [
  {
    quote: "We moved from spreadsheets to GrowHR in a week. The ATS alone saved us 10 hours per week on candidate tracking and interview scheduling.",
    author: "Nurali Yerzhan",
    role: "Head of People Operations",
    company: "TechStart Kazakhstan",
    logo: "/images/6913ca962244712318b37576_Lattice_idYmLD7Ypk_0%201.png",
  },
  {
    quote: "GrowHR integration with Grow student marketplace gave us access to pre-verified candidates. Our time-to-hire dropped from 45 days to 18 days.",
    author: "Timur Rakhat",
    role: "CTO",
    company: "DataFlow Solutions",
    logo: "/images/6913ca963fb37126e549c161_Gopuff_idL4KxNiH7_0%201.png",
  },
  {
    quote: "As a 50-person company, we did not need SAP. GrowHR gave us everything — recruiting, onboarding, and time-off — at a fraction of the cost.",
    author: "Aida Karimova",
    role: "HR Director",
    company: "GreenLeaf Tech",
    logo: "/images/6913ca96845e6f0707fbd252_The%20Weather%20Company_idFDba8mcm_1%201.png",
  },
];

export default function StoryCardsSection() {
  return (
    <section className="py-20 lg:py-28 gradient-white-smoke">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((story) => (
            <div
              key={story.author}
              className="bg-white rounded-2xl p-8 border border-[#E8EBEA]"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 1L12.39 6.36L18.18 7.27L14.09 11.64L15.18 17.27L10 14.77L4.82 17.27L5.91 11.64L1.82 7.27L7.61 6.36L10 1Z" fill="#338632" stroke="#338632" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                ))}
              </div>
              
              <blockquote
                className="text-lg leading-relaxed mb-6"
                style={{ color: "rgb(43, 55, 61)" }}
              >
                &ldquo;{story.quote}&rdquo;
              </blockquote>
              
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-medium" style={{ color: "rgb(19, 33, 40)" }}>{story.author}</div>
                  <div className="text-sm" style={{ color: "rgb(113, 122, 126)" }}>
                    {story.role}
                  </div>
                  <div className="text-sm" style={{ color: "rgb(161, 166, 169)" }}>
                    {story.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
