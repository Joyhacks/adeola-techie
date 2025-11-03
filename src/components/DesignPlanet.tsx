import { Palette } from "lucide-react";
import { PlanetCard } from "./PlanetCard";
import { Badge } from "@/components/ui/badge";

export const DesignPlanet = () => {
  const skills = ["Figma", "Adobe XD", "UI/UX Design", "Prototyping", "Design Systems"];

  return (
    <PlanetCard
      icon={Palette}
      title="Design"
      description="Crafting beautiful, intuitive user experiences that blend aesthetics with functionality. Every pixel tells a story."
      color="purple"
      delay={0}
    >
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge
            key={skill}
            variant="outline"
            className="border-primary/30 bg-primary/10 hover:bg-primary/20 transition-colors"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </PlanetCard>
  );
};
