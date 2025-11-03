import { Layers } from "lucide-react";
import { PlanetCard } from "./PlanetCard";
import { Badge } from "@/components/ui/badge";

export const WixPlanet = () => {
  const expertise = ["Wix Studio", "Custom Templates", "E-commerce", "SEO Optimization", "Responsive Design"];

  return (
    <PlanetCard
      icon={Layers}
      title="Wix Mastery"
      description="Expert in crafting stunning Wix websites that blend no-code simplicity with custom functionality. From business sites to e-commerce platforms."
      color="purple"
      delay={0.6}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {expertise.map((item) => (
            <Badge
              key={item}
              variant="outline"
              className="border-primary/30 bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </PlanetCard>
  );
};
