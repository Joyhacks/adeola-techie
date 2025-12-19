import { Figma, Code, Zap, Palette, Boxes, Sparkles, Laptop, Globe, Cpu } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { StaggerContainer, StaggerItem } from "@/components/StaggerContainer";

const skills = [
  { icon: Figma, name: "Figma", percentage: 95 },
  { icon: Code, name: "Wix", percentage: 90 },
  { icon: Zap, name: "Flutterflow", percentage: 85 },
  { icon: Code, name: "React", percentage: 88 },
  { icon: Palette, name: "HTML/CSS", percentage: 92 },
  { icon: Boxes, name: "UI/UX Design", percentage: 90 },
  { icon: Laptop, name: "JTL", percentage: 85 },
  { icon: Sparkles, name: "Replit", percentage: 88 },
  { icon: Globe, name: "Webflow", percentage: 82 },
  { icon: Cpu, name: "Lovable", percentage: 90 },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 sm:mb-12 md:mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-6 sm:gap-y-8" staggerDelay={0.1}>
          {skills.map((skill, index) => (
            <StaggerItem key={index} className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <skill.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <span className="font-medium text-sm sm:text-base text-foreground">{skill.name}</span>
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground">{skill.percentage}%</span>
              </div>
              <Progress value={skill.percentage} className="h-1.5 sm:h-2" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
