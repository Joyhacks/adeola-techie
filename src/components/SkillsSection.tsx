import { Figma, Code, Zap, Palette, Boxes, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { StaggerContainer, StaggerItem } from "@/components/StaggerContainer";

const skills = [
  { icon: Figma, name: "Figma", percentage: 95 },
  { icon: Code, name: "Wix", percentage: 90 },
  { icon: Zap, name: "Flutterflow", percentage: 85 },
  { icon: Code, name: "React", percentage: 88 },
  { icon: Palette, name: "HTML/CSS", percentage: 92 },
  { icon: Boxes, name: "UI/UX Design", percentage: 90 },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 gap-x-16 gap-y-8" staggerDelay={0.15}>
          {skills.map((skill, index) => (
            <StaggerItem key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <skill.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{skill.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{skill.percentage}%</span>
              </div>
              <Progress value={skill.percentage} className="h-2" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
