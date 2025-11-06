import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { WorkSection } from "@/components/WorkSection";
import { TechStackSection } from "@/components/TechStackSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { PageTransition } from "@/components/PageTransition";

const Index = () => {
  return (
    <PageTransition>
      <div className="min-h-screen relative">
        <div className="tech-vibes" aria-hidden="true" />
        <Navigation />
        <HeroSection />
        <WorkSection />
        <TechStackSection />
        <TestimonialsSection />
        <ContactSection />
        <FooterSection />
      </div>
    </PageTransition>
  );
};

export default Index;
