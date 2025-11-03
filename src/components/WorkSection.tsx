import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectDashboard from "@/assets/project-dashboard.jpg";
import projectAutomation from "@/assets/project-automation.jpg";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Built a full-featured e-commerce solution with payment integration, inventory management, and real-time analytics.",
    tags: ["React", "Node.js", "Stripe", "PostgreSQL"],
    category: "Development",
    image: projectEcommerce,
  },
  {
    title: "SaaS Dashboard Design",
    description: "Designed and developed a comprehensive analytics dashboard with data visualization and user management.",
    tags: ["Figma", "React", "Tailwind CSS", "Chart.js"],
    category: "Design & Development",
    image: projectDashboard,
  },
  {
    title: "Marketing Automation System",
    description: "Created automated workflows connecting CRM, email marketing, and analytics tools for a B2B company.",
    tags: ["Zapier", "APIs", "Webhooks", "N8N"],
    category: "Automation",
    image: projectAutomation,
  },
  {
    title: "Business Website Suite",
    description: "Developed 10+ professional Wix websites for various industries including real estate, healthcare, and retail.",
    tags: ["Wix Studio", "SEO", "Custom Code", "Integrations"],
    category: "Wix Development",
  },
  {
    title: "Mobile-First Web App",
    description: "Designed and built a progressive web app with offline capabilities and native-like performance.",
    tags: ["React", "PWA", "Service Workers", "UI/UX"],
    category: "Development",
  },
  {
    title: "Design System & Component Library",
    description: "Created a comprehensive design system with reusable components for a fintech startup.",
    tags: ["Figma", "Storybook", "React", "TypeScript"],
    category: "Design",
  },
];

export const WorkSection = () => {
  return (
    <section id="work" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Work</h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A collection of projects showcasing my expertise in development, design, and automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur-sm overflow-hidden"
            >
              {project.image && (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
              )}
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
