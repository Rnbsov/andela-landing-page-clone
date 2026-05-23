"use client";

import React from "react";

const blogPosts = [
  {
    category: "HR Strategy",
    title: "Why Startups Should Skip Enterprise HRIS in Year 1",
    excerpt: "Enterprise HRIS systems take 6 months to implement and cost $50K+. For a 10-person startup, that's overkill. Here's how to start lean and grow organically.",
    readTime: "5 min read",
  },
  {
    category: "Recruiting",
    title: "The Future of Hiring: Verified Candidates Over Resumes",
    excerpt: "Traditional resumes are easy to inflate. Verified skill scores, portfolio projects, and university-backed credentials are changing how companies evaluate talent.",
    readTime: "8 min read",
  },
  {
    category: "People Ops",
    title: "Building a Hiring Process That Scales From 10 to 1000",
    excerpt: "The hiring process that works for 10 people breaks at 50. Learn how to build an ATS-driven, structured process that scales with your company's growth.",
    readTime: "6 min read",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20 lg:py-28 gradient-white-lightgrey">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p 
              className="text-sm uppercase tracking-wider mb-4"
              style={{ color: "rgb(161, 166, 169)", letterSpacing: "0.1em" }}
            >
              INSIGHTS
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
            Insights for modern people leaders
          </h2>
          <p 
            className="mt-4 max-w-xl"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            Research, analysis, and practical guides on recruiting, onboarding, and scaling HR operations.
          </p>
          </div>
          
          <a
            href="#"
            className="inline-flex items-center gap-2 mt-6 lg:mt-0 font-medium transition-opacity hover:opacity-80"
            style={{ color: "rgb(51, 134, 50)", fontSize: "16px" }}
          >
            See all articles
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.title}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E8EBEA] hover:shadow-lg transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-[#F0F4F3] to-[#E8F0E8] flex items-center justify-center">
                <div className="w-16 h-16 rounded-xl bg-white/80 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#338632]">
                    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6.5 2H20V22H6.5A2.5 2.5 0 014 19.5V4.5A2.5 2.5 0 016.5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              
              <div className="p-6">
                <span 
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "rgb(51, 134, 50)" }}
                >
                  {post.category}
                </span>
                
                <h3 
                  className="mt-3 font-heading group-hover:text-[#338632] transition-colors"
                  style={{
                    fontSize: "20px",
                    fontWeight: 400,
                    lineHeight: "28px",
                    color: "rgb(19, 33, 40)",
                  }}
                >
                  {post.title}
                </h3>
                
                <p 
                  className="mt-2 line-clamp-2"
                  style={{ fontSize: "14px", color: "rgb(113, 122, 126)", lineHeight: "21px" }}
                >
                  {post.excerpt}
                </p>
                
                <div className="mt-4 text-xs" style={{ color: "rgb(161, 166, 169)" }}>
                  {post.readTime}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
