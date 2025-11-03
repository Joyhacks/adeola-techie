import { Badge } from "@/components/ui/badge";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectDashboard from "@/assets/project-dashboard.jpg";
import projectAutomation from "@/assets/project-automation.jpg";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration and analytics.",
    tags: ["React", "Node.js", "PostgreSQL"],
    image: projectEcommerce,
    year: "2024",
  },
  {
    title: "SaaS Dashboard",
    description: "Analytics platform with real-time data visualization.",
    tags: ["React", "TypeScript", "Chart.js"],
    image: projectDashboard,
    year: "2024",
  },
  {
    title: "Automation System",
    description: "Workflow automation connecting CRM and marketing tools.",
    tags: ["APIs", "Webhooks", "N8N"],
    image: projectAutomation,
    year: "2023",
  },
];

export const WorkSection = () => {
  return (
    <section id="work" className="py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold mb-20 tracking-tight">
          Selected work
        </h2>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div key={index} className="group">
              <div className="relative aspect-[16/10] mb-6 bg-card overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-medium mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-lg mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-muted-foreground">{project.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
