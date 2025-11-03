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
    <section id="skills" className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What I Do</h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Comprehensive expertise across the full development lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300"
            >
              <skill.icon className="w-12 h-12 text-primary mb-6" />
              
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {skill.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {skill.description}
              </p>

              <ul className="space-y-2">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center text-sm">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
