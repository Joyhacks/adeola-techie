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
    <section className="py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Technologies
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Row 1 */}
          <div className="overflow-hidden mb-4 sm:mb-6">
            <div 
              className="flex gap-3 sm:gap-4 animate-scroll-left hover:[animation-play-state:paused]"
              style={{ width: 'fit-content' }}
            >
              {duplicatedRow1.map((tech, index) => (
                <div key={`${tech.name}-${index}`} className="flex-shrink-0 group">
                  <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-3 sm:p-4 w-[110px] sm:w-[140px] h-[80px] sm:h-[100px] flex flex-col items-center justify-center gap-2 sm:gap-3 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
                    <tech.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                    <div className="text-center">
                      <p className="text-xs sm:text-sm font-medium text-foreground">{tech.name}</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground">{tech.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden">
            <div 
              className="flex gap-3 sm:gap-4 animate-scroll-right hover:[animation-play-state:paused]"
              style={{ width: 'fit-content' }}
            >
              {duplicatedRow2.map((tech, index) => (
                <div key={`${tech.name}-${index}`} className="flex-shrink-0 group">
                  <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-3 sm:p-4 w-[110px] sm:w-[140px] h-[80px] sm:h-[100px] flex flex-col items-center justify-center gap-2 sm:gap-3 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:scale-105">
                    <tech.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                    <div className="text-center">
                      <p className="text-xs sm:text-sm font-medium text-foreground">{tech.name}</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground">{tech.category}</p>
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
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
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
