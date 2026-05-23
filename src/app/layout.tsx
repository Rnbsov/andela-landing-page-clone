import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GrowHR — HR That Grows With Your Company",
  description: "Integrated recruiting & HR platform for startups and growing teams. ATS, hiring pipeline, and HR core — all in one place.",
  openGraph: {
    title: "GrowHR — HR That Grows With Your Company",
    description: "Integrated recruiting & HR platform for startups and growing teams. Start free, scale as you grow.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GrowHR — Integrated recruiting and HR platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowHR — HR That Grows With Your Company",
    description: "Integrated recruiting & HR platform for startups and growing teams.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Droid+Serif:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
