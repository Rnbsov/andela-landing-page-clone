"use client";

import React from "react";

const testimonials = [
  {
    quote: "We have a blended team from Europe, Kenya, Brazil, India, and North America. They integrated with our teams seamlessly — and helped us deliver better solutions, faster.",
    author: "Kathy Rudy",
    role: "Chief Data and Analytics Officer",
    company: "International Service Group",
    logo: "/images/68dc0fa8e1d6ed4dfa9e592e_isg.png",
  },
  {
    quote: "It has become clear who our top tier vendors in terms of quality and partnership are, and there is no doubt Andela is at the top of that list.",
    author: "Aaron Moskowitz",
    role: "VP of Data Engineering",
    company: "Goldman Sachs",
    logo: "/images/68dc10bcf4385aec6f578ff6_Reviewer%20Logo%20Container.png",
  },
  {
    quote: "With Andela, we've broken down geographical borders to find talent where and when we need it — resulting in cost savings and building solutions faster than ever before.",
    author: "Mark Schaefer",
    role: "Sr. Director of Worldwide Partners",
    company: "GitHub",
    logo: "/images/68dc10c43ddeed7cedcca852_Reviewer%20Logo%20Container%20(1).png",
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
                "{story.quote}"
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
