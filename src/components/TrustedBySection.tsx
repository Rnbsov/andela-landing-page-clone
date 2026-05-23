"use client";

import React from "react";
import Image from "next/image";

interface Logo {
  name: string;
  src: string;
  width: number;
  height: number;
  isSvg?: boolean;
}

// SVG logos from SVGL (https://svgl.app)
const svgLogos: Logo[] = [
  { name: "Microsoft", src: "/images/microsoft.svg", width: 120, height: 40, isSvg: true },
  { name: "GitHub", src: "/images/github.svg", width: 120, height: 40, isSvg: true },
  { name: "Coursera", src: "/images/coursera.svg", width: 130, height: 40, isSvg: true },
  { name: "Netflix", src: "/images/netflix.svg", width: 120, height: 40, isSvg: true },
  { name: "Spotify", src: "/images/spotify.svg", width: 120, height: 40, isSvg: true },
  { name: "Slack", src: "/images/slack.svg", width: 120, height: 40, isSvg: true },
  { name: "Stripe", src: "/images/stripe.svg", width: 100, height: 40, isSvg: true },
  { name: "Shopify", src: "/images/shopify.svg", width: 120, height: 40, isSvg: true },
  { name: "Airbnb", src: "/images/airbnb.svg", width: 120, height: 40, isSvg: true },
  { name: "Salesforce", src: "/images/salesforce.svg", width: 120, height: 40, isSvg: true },
  { name: "IBM", src: "/images/ibm.svg", width: 100, height: 40, isSvg: true },
  { name: "LinkedIn", src: "/images/linkedin.svg", width: 120, height: 40, isSvg: true },
  { name: "OpenAI", src: "/images/openai.svg", width: 120, height: 40, isSvg: true },
  { name: "Docker", src: "/images/docker.svg", width: 120, height: 40, isSvg: true },
  { name: "Notion", src: "/images/notion.svg", width: 120, height: 40, isSvg: true },
  { name: "Figma", src: "/images/figma.svg", width: 100, height: 40, isSvg: true },
  { name: "Discord", src: "/images/discord.svg", width: 120, height: 40, isSvg: true },
  { name: "Zoom", src: "/images/zoom.svg", width: 120, height: 40, isSvg: true },
  { name: "Twilio", src: "/images/twilio.svg", width: 110, height: 40, isSvg: true },
  { name: "Redis", src: "/images/redis.svg", width: 110, height: 40, isSvg: true },
  { name: "Supabase", src: "/images/supabase.svg", width: 120, height: 40, isSvg: true },
  { name: "Dropbox", src: "/images/dropbox.svg", width: 120, height: 40, isSvg: true },
  { name: "Atlassian", src: "/images/atlassian.svg", width: 120, height: 40, isSvg: true },
];

// PNG logos from original Andela site extraction
const pngLogos: Logo[] = [
  { name: "Goldman Sachs", src: "/images/6913ca9652c340d2d590badb_Goldman%20Sachs_Logo_0%202.png", width: 140, height: 40 },
  { name: "WPP", src: "/images/6913ca96674d2d29e7f67b0e_WPP_Logo_0%201.png", width: 100, height: 40 },
  { name: "SoFi", src: "/images/6913ca96d4897f46b34400e1_SoFi_ids9d_MXAK_0%201.png", width: 100, height: 40 },
  { name: "Indeed", src: "/images/6913ca96adf3cdf316b9d37e_Indeed_iduIR7_80I_0%201.png", width: 120, height: 40 },
  { name: "Johnson & Johnson", src: "/images/6913ca96fa5aa58227d0341c_Johnson%20%26%20Johnson_Logo_0%201.png", width: 100, height: 40 },
  { name: "Lattice", src: "/images/6913ca962244712318b37576_Lattice_idYmLD7Ypk_0%201.png", width: 120, height: 40 },
  { name: "Gopuff", src: "/images/6913ca963fb37126e549c161_Gopuff_idL4KxNiH7_0%201.png", width: 120, height: 40 },
  { name: "Resy", src: "/images/6913ca96707a0160c7a195c2_Resy_idF_NIqpvs_1%201.png", width: 100, height: 40 },
  { name: "The Weather Company", src: "/images/6913ca96845e6f0707fbd252_The%20Weather%20Company_idFDba8mcm_1%201.png", width: 140, height: 40 },
];

const allLogos: Logo[] = [...svgLogos, ...pngLogos];

export default function TrustedBySection() {
  return (
    <section className="py-16 bg-white border-t border-[#E8EBEA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <p 
          className="text-center mb-10"
          style={{
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: "var(--font-inter), Inter, sans-serif",
            color: "rgb(161, 166, 169)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          Trusted by tech leaders
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-12 opacity-70">
          {allLogos.map((logo) => (
            <div key={logo.name} className="relative h-10 flex items-center justify-center">
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="h-8 w-auto object-contain"
                {...(logo.isSvg ? { unoptimized: true } : {})}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
