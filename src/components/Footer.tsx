"use client";

import React from "react";
import Image from "next/image";

const footerLinks = {
  "Train & build AI": [
    "Data Readiness for AI",
    "AI model alignment",
    "Enterprise AI retrieval",
    "AI in Production",
  ],
  "Hire AI engineers": [
    "AI Application Engineering",
    "AI Systems Engineering",
    "Platform Engineering",
  ],
  "For talent": [
    "Building with Andela",
    "Find Opportunities",
    "Help Center",
    "Codewars",
  ],
  "About": [
    "About Us",
    "Why Andela?",
    "Press & Media",
    "Careers",
  ],
  "Upskill teams on AI": [
    "LLM Engineering",
    "Agentic AI",
    "AI In Production",
    "AI Leadership",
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
          <div className="flex items-center gap-4">
            <Image
              src="/images/69b2b87d88b723bf4373d094_andela_logo.svg"
              alt="Andela"
              width={100}
              height={30}
              className="h-6 w-auto"
            />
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
