import { Code2, Palette, Zap, Layers } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Development",
    description: "Building robust, scalable web applications with modern technologies.",
    items: ["React & TypeScript", "Node.js & APIs", "Database Design", "Responsive Design"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive interfaces that users love.",
    items: ["Figma & Adobe XD", "Design Systems", "Prototyping", "User Research"],
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Streamlining workflows and connecting systems intelligently.",
    items: ["Zapier & N8N", "API Integration", "Webhooks", "Process Optimization"],
  },
  {
    icon: Layers,
    title: "Wix Expert",
    description: "Crafting professional websites with custom functionality.",
    items: ["Wix Studio", "Custom Code", "SEO Optimization", "E-commerce"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4 bg-muted/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            What I Do
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive expertise across the full development lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 card-hover overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <skill.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {skill.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed text-base">
                  {skill.description}
                </p>

                <ul className="space-y-3">
                  {skill.items.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-foreground/90">
                      <span className="w-1.5 h-1.5 bg-gradient-primary rounded-full mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
