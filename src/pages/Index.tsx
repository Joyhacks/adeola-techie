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
import { ParallaxSection } from "@/components/ParallaxSection";

const Index = () => {
  return (
    <PageTransition>
      <div className="min-h-screen relative">
        <ScrollProgress />
        <Navigation />
        <HeroSection />
        <LogoMarquee />
        <ParallaxSection speed={0.2} glowColor="hsl(270 70% 60%)">
          <ScrollReveal>
            <AboutSection />
          </ScrollReveal>
        </ParallaxSection>
        <ParallaxSection speed={0.25}>
          <ScrollReveal delay={0.1}>
            <ServicesSection />
          </ScrollReveal>
        </ParallaxSection>
        <ParallaxSection speed={0.15} glowColor="hsl(280 80% 70%)">
          <ScrollReveal delay={0.1}>
            <ProcessSection />
          </ScrollReveal>
        </ParallaxSection>
        <ParallaxSection speed={0.2}>
          <ScrollReveal delay={0.1}>
            <WorkSection />
          </ScrollReveal>
        </ParallaxSection>
        <ParallaxSection speed={0.3} glowColor="hsl(270 70% 60%)">
          <ScrollReveal delay={0.2}>
            <TechStackSection />
          </ScrollReveal>
        </ParallaxSection>
        <ParallaxSection speed={0.15}>
          <ScrollReveal delay={0.2}>
            <SkillsSection />
          </ScrollReveal>
        </ParallaxSection>
        <ParallaxSection speed={0.2} glowColor="hsl(300 70% 65%)">
          <ScrollReveal delay={0.2}>
            <TestimonialsSection />
          </ScrollReveal>
        </ParallaxSection>
        <ScrollReveal delay={0.2}>
          <FAQSection />
        </ScrollReveal>
        <ParallaxSection speed={0.15} glowColor="hsl(270 70% 60%)">
          <ScrollReveal delay={0.2}>
            <ContactSection />
          </ScrollReveal>
        </ParallaxSection>
        <FooterSection />
      </div>
    </PageTransition>
  );
};

export default Index;
