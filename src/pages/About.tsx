import { Navigation } from "@/components/Navigation";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { FooterSection } from "@/components/FooterSection";

const About = () => {
  return (
    <div className="min-h-screen relative">
      <div className="tech-vibes" aria-hidden="true" />
      <Navigation />
      <AboutSection />
      <SkillsSection />
      <WorkflowSection />
      <FooterSection />
    </div>
  );
};

export default About;
