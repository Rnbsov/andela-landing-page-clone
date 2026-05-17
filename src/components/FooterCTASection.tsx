"use client";

import React, { useState } from "react";

export default function FooterCTASection() {
  const [email, setEmail] = useState("");

  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "rgb(16, 41, 44)" }}>
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="font-heading"
            style={{
              fontSize: "48px",
              fontWeight: 400,
              lineHeight: "57.6px",
              letterSpacing: "-0.48px",
              color: "#FFFFFF",
            }}
          >
            Accelerate how your organization builds and scales production AI
          </h2>
          <p 
            className="mt-6"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(161, 166, 169)",
            }}
          >
            Deploy AI engineers, build production AI systems, and upskill your teams to scale enterprise AI.
          </p>
          
          <div className="mt-10">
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
                backgroundColor: "rgb(51, 134, 50)",
                padding: "16px 24px",
                borderRadius: "1600px",
                border: "1px solid rgb(51, 134, 50)",
              }}
            >
              Book a discovery call
            </a>
          </div>
        </div>
        
        {/* Newsletter */}
        <div className="mt-20 pt-12 border-t border-[#2B373D]">
          <div className="max-w-xl mx-auto text-center">
            <p 
              className="mb-4"
              style={{
                fontSize: "16px",
                color: "rgb(255, 255, 255)",
                lineHeight: "24px",
              }}
            >
              Weekly insights on building AI — join 90,964 subscribers.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3.5 rounded-full border border-[#2B373D] bg-[#1a3a3d] text-white placeholder:text-[#717A7E] focus:outline-none focus:ring-2 focus:ring-[#338632]/20 focus:border-[#338632] transition-all"
              />
              <button 
                className="px-6 py-3.5 text-white font-medium rounded-full hover:opacity-90 transition-opacity whitespace-nowrap"
                style={{ backgroundColor: "rgb(51, 134, 50)" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
