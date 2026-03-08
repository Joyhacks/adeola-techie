import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WorkSection } from "@/components/WorkSection";
import { TechStackSection } from "@/components/TechStackSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ScrollProgress } from "@/components/ScrollProgress";

const Index = () => {
  return (
    <PageTransition>
      <div className="min-h-screen relative">
        <ScrollProgress />
        <Navigation />
        <HeroSection />
        <LogoMarquee />
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <ServicesSection />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <ProcessSection />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <WorkSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <TechStackSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <SkillsSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <TestimonialsSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <FAQSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <ContactSection />
        </ScrollReveal>
        <FooterSection />
      </div>
    </PageTransition>
  );
};

export default Index;
