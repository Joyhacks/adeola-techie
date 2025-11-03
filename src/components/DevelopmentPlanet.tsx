import { Code2 } from "lucide-react";
import { PlanetCard } from "./PlanetCard";
import { Badge } from "@/components/ui/badge";

export const DevelopmentPlanet = () => {
  const technologies = ["React", "TypeScript", "Node.js", "Tailwind CSS", "API Integration", "Database Design"];

  return (
    <PlanetCard
      icon={Code2}
      title="Development"
      description="Transforming ideas into functional reality through clean, scalable code. Building web experiences that are fast, responsive, and maintainable."
      color="pink"
      delay={0.4}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="border-accent/30 bg-accent/10 hover:bg-accent/20 transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </div>
        
        <div className="glass-panel rounded-lg p-4 bg-muted/10">
          <code className="text-xs text-secondary font-mono">
            const magic = (idea) =&gt; code + passion;
            <br />
            deploy(magic);
          </code>
        </div>
      </div>
    </PlanetCard>
  );
};
