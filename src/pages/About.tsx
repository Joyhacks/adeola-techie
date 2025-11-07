import { Navigation } from "@/components/Navigation";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { FooterSection } from "@/components/FooterSection";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Scene3D } from "@/components/Scene3D";

const About = () => {
  return (
    <PageTransition>
      <div className="min-h-screen relative">
        <Scene3D />
        <ScrollProgress />
        <div className="tech-vibes" aria-hidden="true" />
        <Navigation />
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <SkillsSection />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <WorkflowSection />
        </ScrollReveal>
        <FooterSection />
      </div>
    </PageTransition>
  );
};

export default About;
