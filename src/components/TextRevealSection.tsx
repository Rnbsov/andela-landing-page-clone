"use client";

import React from "react";

export default function TextRevealSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-20">
        <div className="max-w-5xl mx-auto text-center">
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
            Connecting brilliance with opportunity
          </h2>
          <p 
            className="mt-8 max-w-3xl mx-auto"
            style={{
              fontSize: "18px",
              lineHeight: "27px",
              color: "rgb(66, 77, 83)",
            }}
          >
            Andela exists to bridge that gap. We identify, develop, and connect the world's brightest technologists with opportunities that match their potential — regardless of where they were born.
          </p>
          <div className="mt-8">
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
      </div>
    </section>
  );
}
