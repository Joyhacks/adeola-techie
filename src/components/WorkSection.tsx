import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ExternalLink, Search, X, Calendar, Users } from "lucide-react";
import { useEffect, useState, useMemo, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { StaggerContainer, StaggerItem } from "@/components/StaggerContainer";
import { ProjectModal } from "@/components/ProjectModal";
import { trackProjectView, trackProjectClick } from "@/lib/analytics";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useCallback } from "react";

type Project = Tables<"projects">;

export const WorkSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([]);
  const [viewedProjects, setViewedProjects] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    loadProjects();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = entry.target.getAttribute("data-project-id");
            if (projectId && !viewedProjects.has(projectId)) {
              setViewedProjects((prev) => new Set(prev).add(projectId));
              trackProjectView(projectId);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const loadProjects = async () => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error("Error loading projects:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = useMemo(() => {
    const cats = new Set<string>();
    projects.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return ["All", ...Array.from(cats).sort()];
  }, [projects]);

  const allTechnologies = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach((p) => {
      p.technologies?.forEach((t) => techs.add(t));
    });
    return Array.from(techs).sort();
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        searchQuery === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesTechnologies =
        selectedTechnologies.length === 0 ||
        selectedTechnologies.every((tech) =>
          project.technologies?.includes(tech)
        );

      return matchesSearch && matchesCategory && matchesTechnologies;
    });
  }, [projects, searchQuery, selectedCategory, selectedTechnologies]);

  const toggleTechnology = (tech: string) => {
    setSelectedTechnologies((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTechnologies([]);
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "All" ||
    selectedTechnologies.length > 0;

  const handleProjectClick = (project: Project) => {
    trackProjectClick(project.id);
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (observerRef.current && filteredProjects.length > 0) {
      const cards = document.querySelectorAll("[data-project-card]");
      cards.forEach((card) => observerRef.current?.observe(card));
    }
  }, [filteredProjects]);

  return (
    <section id="work" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in development, design, and automation.
          </p>
        </motion.div>

        {/* Search and Filters */}
        {!isLoading && projects.length > 0 && (
          <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
            <div className="relative max-w-md mx-auto sm:mx-0">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-card/60 border-border/50 rounded-xl h-11"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium mb-3">Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="rounded-xl text-xs sm:text-sm"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {allTechnologies.length > 0 && (
              <div>
                <h3 className="text-sm font-medium mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {allTechnologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant={selectedTechnologies.includes(tech) ? "default" : "outline"}
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs"
                      onClick={() => toggleTechnology(tech)}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <p className="text-xs sm:text-sm text-muted-foreground">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs sm:text-sm">
                  <X className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects yet. Check back soon!</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects match your filters.</p>
            <Button variant="ghost" onClick={clearFilters} className="mt-4">
              Clear Filters
            </Button>
          </div>
        ) : (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <Card
                  data-project-card
                  data-project-id={project.id}
                  className="group hover:border-primary/50 transition-all duration-300 bg-card/60 backdrop-blur-sm overflow-hidden h-full cursor-pointer border-border/50 rounded-2xl"
                  onClick={() => handleProjectClick(project)}
                >
                  {project.screenshot_url && (
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <img
                        src={project.screenshot_url}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                    </div>
                  )}
                  <CardHeader className="p-4 sm:p-6">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <div className="flex gap-2 flex-wrap">
                        {project.featured && (
                          <Badge variant="secondary" className="text-xs">
                            Featured
                          </Badge>
                        )}
                        {project.category && (
                          <Badge variant="outline" className="text-xs">
                            {project.category}
                          </Badge>
                        )}
                      </div>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </a>
                      )}
                    </div>
                    <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    {project.description && (
                      <CardDescription className="text-sm leading-relaxed line-clamp-2">
                        {project.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3 px-4 sm:px-6 pb-4 sm:pb-6 pt-0">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies?.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {project.technologies && project.technologies.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {project.completion_date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(project.completion_date).toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                      {project.team_size && (
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          <span>{project.team_size}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <ProjectModal
          project={selectedProject}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      </div>
    </section>
  );
};
