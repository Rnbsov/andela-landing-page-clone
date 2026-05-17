"use client";

import React from "react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white" style={{ padding: "128px 0px" }}>
      <div className="mx-auto" style={{ maxWidth: "1440px", padding: "0px 80px" }}>
        {/* Centered Text Content */}
        <div
          className="flex flex-col items-center text-center"
          style={{ marginBottom: "80px", maxWidth: "1280px" }}
        >
          <h1
            className="font-heading"
            style={{
              fontSize: "72px",
              fontWeight: 400,
              fontFamily: "var(--font-droid-serif), 'Droid Serif', serif",
              lineHeight: "86.4px",
              letterSpacing: "-0.72px",
              color: "rgb(19, 33, 40)",
              marginBottom: "24px",
              maxWidth: "791px",
            }}
          >
            The Human Layer Powering Production AI
          </h1>

          <p
            style={{
              fontSize: "18px",
              fontWeight: 400,
              fontFamily: "var(--font-inter), Inter, sans-serif",
              lineHeight: "27px",
              letterSpacing: "-0.3px",
              color: "rgb(66, 77, 83)",
              marginBottom: "24px",
              maxWidth: "768px",
            }}
          >
            Andela provides the human compute layer behind modern AI systems — training models, deploying AI-native engineers, and upskilling workforces.
          </p>

          {/* Check items */}
          <div
            className="flex flex-row items-center justify-center"
            style={{ gap: "16px", maxWidth: "1280px" }}
          >
            {["Train & build AI systems", "Deploy AI-native engineers", "Upskill your workforce for AI"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="20" height="20" rx="10" fill="#338632" />
                    <path
                      d="M6 10L9 13L14 7"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 400,
                      fontFamily: "var(--font-inter), Inter, sans-serif",
                      lineHeight: "24px",
                      letterSpacing: "-0.3px",
                      color: "rgb(19, 33, 40)",
                    }}
                  >
                    {item}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Buttons */}
        <div
          className="flex flex-row items-center justify-center"
          style={{ gap: "16px", maxWidth: "1280px" }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-90"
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
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-90"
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
            Take AI Maturity Assessment
          </a>
        </div>

        {/* Hero Video placeholder - using a gradient background as fallback */}
        <div
          className="relative mt-16 mx-auto overflow-hidden"
          style={{
            maxWidth: "1280px",
            height: "477.688px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #F0F4F3 0%, #E8F0E8 100%)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div
                className="mx-auto mb-4 flex items-center justify-center"
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(51, 134, 50, 0.1)",
                }}
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 5V19L19 12L8 5Z"
                    fill="#338632"
                  />
                </svg>
              </div>
              <p
                style={{
                  fontSize: "16px",
                  color: "rgb(66, 77, 83)",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                }}
              >
                Hero Video
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
