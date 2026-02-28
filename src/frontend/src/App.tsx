import { BentoGrid } from "./components/BentoGrid";
import { BlogSection } from "./components/BlogSection";
import { Footer } from "./components/Footer";
import { GuideFloraTab } from "./components/GuideFloraTab";
import { HeroSection } from "./components/HeroSection";
import { IncubationStrip } from "./components/IncubationStrip";
import { Navbar } from "./components/Navbar";
import { NewsTicker } from "./components/NewsTicker";
import { NewsletterCTA } from "./components/NewsletterCTA";
import { SocialProof } from "./components/SocialProof";
import { StatsStrip } from "./components/StatsStrip";
import { TestimonialCarousel } from "./components/TestimonialCarousel";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
    >
      {/* Fixed top ticker */}
      <NewsTicker />

      {/* Sticky navbar (below ticker) */}
      <Navbar />

      <main>
        {/* Section 3: Hero */}
        <HeroSection />

        {/* Section 4: Stats Marquee */}
        <StatsStrip />

        {/* Section 5: Bento Grid */}
        <BentoGrid />

        {/* Section 6: Testimonials */}
        <TestimonialCarousel />

        {/* Section 7: Social Proof */}
        <SocialProof />

        {/* Section 8: Incubation Partners */}
        <IncubationStrip />

        {/* Section 9: Guide Me FLORA Tabs */}
        <GuideFloraTab />

        {/* Section 10: Blog */}
        <BlogSection />

        {/* Section 11: Newsletter / Funding Guide CTA */}
        <NewsletterCTA />
      </main>

      {/* Section 12: Footer */}
      <Footer />
    </div>
  );
}
