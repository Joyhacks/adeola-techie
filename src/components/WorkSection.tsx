import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingUp } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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
    outcome: "Increased sales by 150% and reduced checkout time by 40%",
    details: "Complete redesign and rebuild of an e-commerce platform with modern tech stack. Implemented seamless payment processing, real-time inventory sync, and comprehensive analytics dashboard.",
  },
  {
    title: "SaaS Dashboard Design",
    description: "Designed and developed a comprehensive analytics dashboard with data visualization and user management.",
    tags: ["Figma", "React", "Tailwind CSS", "Chart.js"],
    category: "Design & Development",
    image: projectDashboard,
    outcome: "User engagement up 60%, task completion time reduced by 35%",
    details: "End-to-end design and development of an analytics platform. Created intuitive data visualizations, responsive layouts, and seamless user flows that improved team productivity.",
  },
  {
    title: "Marketing Automation System",
    description: "Created automated workflows connecting CRM, email marketing, and analytics tools for a B2B company.",
    tags: ["Zapier", "APIs", "Webhooks", "N8N"],
    category: "Automation",
    image: projectAutomation,
    outcome: "Saved 20+ hours weekly, improved lead response time by 75%",
    details: "Built intelligent automation connecting multiple platforms. Automated lead nurturing, customer onboarding, and reporting workflows that scale effortlessly.",
  },
  {
    title: "Business Website Suite",
    description: "Developed 10+ professional Wix websites for various industries including real estate, healthcare, and retail.",
    tags: ["Wix Studio", "SEO", "Custom Code", "Integrations"],
    category: "Wix Development",
    outcome: "Average 200% increase in organic traffic across all sites",
    details: "Crafted professional Wix websites with custom functionality, SEO optimization, and seamless third-party integrations tailored to each industry's unique needs.",
  },
  {
    title: "Mobile-First Web App",
    description: "Designed and built a progressive web app with offline capabilities and native-like performance.",
    tags: ["React", "PWA", "Service Workers", "UI/UX"],
    category: "Development",
    outcome: "98% user satisfaction, 10k+ active users",
    details: "Built a lightning-fast progressive web app with offline-first architecture, providing users with a seamless experience regardless of connectivity.",
  },
  {
    title: "Design System & Component Library",
    description: "Created a comprehensive design system with reusable components for a fintech startup.",
    tags: ["Figma", "Storybook", "React", "TypeScript"],
    category: "Design",
    outcome: "Development time reduced by 50%, brand consistency 100%",
    details: "Developed a complete design system from scratch with documentation, reusable components, and clear guidelines that accelerated the team's development velocity.",
  },
];

export const WorkSection = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <>
      <section id="work" className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Featured Work
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A curated selection of projects blending design, automation, and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 overflow-hidden cursor-pointer card-hover"
                onClick={() => setSelectedProject(project)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {project.image && (
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute top-4 right-4">
                      <div className="bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                        <Badge variant="secondary" className="text-xs border-0">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                  {project.outcome && (
                    <div className="flex items-start gap-2 mt-3 text-sm text-accent">
                      <TrendingUp className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{project.outcome}</span>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs border-primary/30">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-colors"
                  >
                    View Case Study →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl gradient-text">
              {selectedProject?.title}
            </DialogTitle>
            <DialogDescription className="text-base">
              {selectedProject?.description}
            </DialogDescription>
          </DialogHeader>
          
          {selectedProject?.image && (
            <div className="relative h-64 rounded-lg overflow-hidden my-4">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-accent" />
                Results
              </h4>
              <p className="text-muted-foreground">{selectedProject?.outcome}</p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Details</h4>
              <p className="text-muted-foreground leading-relaxed">
                {selectedProject?.details}
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject?.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="border-primary/30">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
