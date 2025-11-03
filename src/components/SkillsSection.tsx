const capabilities = [
  {
    area: "Development",
    skills: ["React & TypeScript", "Node.js", "Database Design", "API Integration"],
  },
  {
    area: "Design",
    skills: ["UI/UX Design", "Design Systems", "Figma", "Prototyping"],
  },
  {
    area: "Automation",
    skills: ["Workflow Automation", "Zapier & N8N", "Webhooks", "Process Design"],
  },
  {
    area: "Platforms",
    skills: ["Wix Studio", "Custom Code", "SEO", "E-commerce"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 px-4 border-y border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold mb-20 tracking-tight">
          Capabilities
        </h2>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {capabilities.map((capability, index) => (
            <div key={index}>
              <h3 className="text-xl font-medium mb-4">{capability.area}</h3>
              <ul className="space-y-2">
                {capability.skills.map((skill, i) => (
                  <li key={i} className="text-muted-foreground">
                    {skill}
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
