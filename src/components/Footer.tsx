"use client";

import React from "react";
import Image from "next/image";

const footerLinks = {
  "Recruiting": [
    "Job Posting & ATS",
    "Candidate Pipeline",
    "Resume Parsing",
    "Interview Scheduling",
  ],
  "HR Core": [
    "Employee Onboarding",
    "Directory & Org Chart",
    "Document Management",
    "Time-Off Tracking",
  ],
  "Full Suite": [
    "Payroll Integration",
    "Performance Reviews",
    "Analytics Dashboard",
    "Compliance Tools",
  ],
  "Company": [
    "About GrowHR",
    "Pricing",
    "Blog",
    "Careers",
  ],
  "Support": [
    "Help Center",
    "API Docs",
    "Integrations",
    "Contact Us",
  ],
};

export default function Footer() {
  return (
    <footer className="py-16 bg-white border-t border-[#E8EBEA]">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 
                className="font-semibold mb-4"
                style={{ color: "rgb(19, 33, 40)", fontSize: "14px" }}
              >
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="transition-colors hover:text-[#338632]"
                      style={{ color: "rgb(113, 122, 126)", fontSize: "14px", lineHeight: "20px" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-[#E8EBEA] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/images/grow-logo.png"
              alt="GrowHR"
              width={24}
              height={24}
              className="h-6 w-auto"
            />
            <span className="font-semibold text-[#10292C]">GrowHR</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="transition-colors hover:text-[#338632]"
              style={{ color: "rgb(113, 122, 126)", fontSize: "14px" }}
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="transition-colors hover:text-[#338632]"
              style={{ color: "rgb(113, 122, 126)", fontSize: "14px" }}
            >
              Terms
            </a>
            <a 
              href="#" 
              className="transition-colors hover:text-[#338632]"
              style={{ color: "rgb(113, 122, 126)", fontSize: "14px" }}
            >
              Cookie preferences
            </a>
            <a 
              href="#" 
              className="transition-colors hover:text-[#338632]"
              style={{ color: "rgb(113, 122, 126)", fontSize: "14px" }}
            >
              Code of Conduct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
