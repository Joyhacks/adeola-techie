import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface PlanetCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "purple" | "cyan" | "pink";
  children?: ReactNode;
  delay?: number;
}

export const PlanetCard = ({ icon: Icon, title, description, color, children, delay = 0 }: PlanetCardProps) => {
  const glowClass = color === "purple" ? "glow-purple" : color === "cyan" ? "glow-cyan" : "glow-pink";
  const colorClass = color === "purple" ? "text-primary" : color === "cyan" ? "text-secondary" : "text-accent";

  return (
    <div
      className="glass-panel rounded-2xl p-8 hover:scale-105 transition-all duration-500 animate-float group relative overflow-hidden"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Hover glow effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${glowClass} -z-10`} />
      
      {/* Cosmic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className={`${colorClass} mb-6 group-hover:animate-glow-pulse transition-all duration-300`}>
          <Icon className="w-16 h-16" />
        </div>
        
        <h3 className="text-3xl font-bold mb-4 text-foreground group-hover:text-gradient transition-all duration-300">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
          {description}
        </p>

        {children && (
          <div className="mt-6 pt-6 border-t border-border/50">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};
