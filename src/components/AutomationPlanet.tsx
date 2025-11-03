import { Zap } from "lucide-react";
import { PlanetCard } from "./PlanetCard";
import { Badge } from "@/components/ui/badge";

export const AutomationPlanet = () => {
  const tools = ["Zapier", "Replit", "Supabase", "APIs", "Webhooks", "N8N"];

  return (
    <PlanetCard
      icon={Zap}
      title="Automation"
      description="Building intelligent workflows that think for themselves. Connecting systems, streamlining processes, and turning repetitive tasks into automated magic."
      color="cyan"
      delay={0.2}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <Badge
              key={tool}
              variant="outline"
              className="border-secondary/30 bg-secondary/10 hover:bg-secondary/20 transition-colors"
            >
              {tool}
            </Badge>
          ))}
        </div>
        
        <div className="glass-panel rounded-lg p-4 text-sm text-muted-foreground">
          <p className="italic">
            "Systems that connect, workflows that flow, automation that grows."
          </p>
        </div>
      </div>
    </PlanetCard>
  );
};
