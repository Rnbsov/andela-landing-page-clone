import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustedBySection from "@/components/TrustedBySection";
import PlatformOverviewSection from "@/components/PlatformOverviewSection";
import StoryCardsSection from "@/components/StoryCardsSection";
import StatisticsSection from "@/components/StatisticsSection";
import TextRevealSection from "@/components/TextRevealSection";
import CaseStudySection from "@/components/CaseStudySection";
import TalentSliderSection from "@/components/TalentSliderSection";
import BlogSection from "@/components/BlogSection";
import FooterCTASection from "@/components/FooterCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-full">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <PlatformOverviewSection />
      <StoryCardsSection />
      <StatisticsSection />
      <TextRevealSection />
      <CaseStudySection />
      <TalentSliderSection />
      <BlogSection />
      <FooterCTASection />
      <Footer />
    </main>
  );
}
