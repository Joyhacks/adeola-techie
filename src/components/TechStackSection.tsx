import { 
  Code2, Database, Cloud, Palette, Zap, 
  Globe, Boxes, GitBranch, Layers, Workflow,
  Terminal, FileJson, Server, Cpu, Package
} from "lucide-react";

interface TechItem {
  name: string;
  category: string;
  icon: React.ElementType;
}

const techStackRow1: TechItem[] = [
  { name: "React", category: "Frontend", icon: Code2 },
  { name: "TypeScript", category: "Frontend", icon: FileJson },
  { name: "Next.js", category: "Frontend", icon: Layers },
  { name: "Tailwind CSS", category: "Frontend", icon: Palette },
  { name: "Node.js", category: "Backend", icon: Server },
  { name: "Python", category: "Backend", icon: Terminal },
  { name: "PostgreSQL", category: "Database", icon: Database },
  { name: "MongoDB", category: "Database", icon: Database },
  { name: "Supabase", category: "Backend", icon: Cloud },
  { name: "Firebase", category: "Backend", icon: Cloud },
  { name: "Git", category: "Tools", icon: GitBranch },
  { name: "Docker", category: "DevOps", icon: Boxes },
  { name: "Vite", category: "Frontend", icon: Zap },
  { name: "GraphQL", category: "Backend", icon: Globe },
];

const techStackRow2: TechItem[] = [
  { name: "Wix Studio", category: "No-Code", icon: Globe },
  { name: "Wix Velo", category: "No-Code", icon: Code2 },
  { name: "Replit", category: "Platform", icon: Terminal },
  { name: "Lovable", category: "Platform", icon: Code2 },
  { name: "Zapier", category: "Automation", icon: Workflow },
  { name: "Make", category: "Automation", icon: Zap },
  { name: "Figma", category: "Design", icon: Palette },
  { name: "Vercel", category: "Cloud", icon: Cloud },
  { name: "Netlify", category: "Cloud", icon: Cloud },
  { name: "AWS", category: "Cloud", icon: Cloud },
  { name: "REST API", category: "Backend", icon: Server },
  { name: "Express", category: "Backend", icon: Package },
  { name: "Redis", category: "Database", icon: Database },
  { name: "Webflow", category: "No-Code", icon: Globe },
];

export const TechStackSection = () => {
  const duplicatedRow1 = [...techStackRow1, ...techStackRow1];
  const duplicatedRow2 = [...techStackRow2, ...techStackRow2];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tech Stack
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="relative">
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Row 1 - Scroll Left to Right */}
          <div className="overflow-hidden mb-6">
            <div 
              className="flex gap-4 animate-scroll-left hover:[animation-play-state:paused]"
              style={{
                width: 'fit-content',
              }}
            >
              {duplicatedRow1.map((tech, index) => (
                <div
                  key={`${tech.name}-${index}`}
                  className="flex-shrink-0 group"
                >
                  <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4 w-[140px] h-[100px] flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
                    <tech.icon className="w-8 h-8 text-primary" />
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">{tech.name}</p>
                      <p className="text-xs text-muted-foreground">{tech.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Scroll Right to Left */}
          <div className="overflow-hidden">
            <div 
              className="flex gap-4 animate-scroll-right hover:[animation-play-state:paused]"
              style={{
                width: 'fit-content',
              }}
            >
              {duplicatedRow2.map((tech, index) => (
                <div
                  key={`${tech.name}-${index}`}
                  className="flex-shrink-0 group"
                >
                  <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4 w-[140px] h-[100px] flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
                    <tech.icon className="w-8 h-8 text-primary" />
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">{tech.name}</p>
                      <p className="text-xs text-muted-foreground">{tech.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }
      `}</style>
    </section>
  );
};
