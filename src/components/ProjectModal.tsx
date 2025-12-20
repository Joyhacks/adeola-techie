import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Calendar, Users, Clock, CheckCircle2 } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import type { Tables } from "@/integrations/supabase/types";

type Project = Tables<"projects">;

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProjectModal = ({ project, open, onOpenChange }: ProjectModalProps) => {
  if (!project) return null;

  const hasGallery = project.screenshot_url || (project.gallery_images && project.gallery_images.length > 0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl gradient-text">
            {project.title}
          </DialogTitle>
          {project.description && (
            <DialogDescription className="text-base">
              {project.description}
            </DialogDescription>
          )}
        </DialogHeader>

        {/* Project Gallery */}
        {hasGallery && (
          <ProjectGallery
            images={project.gallery_images || []}
            mainImage={project.screenshot_url || undefined}
            title={project.title}
          />
        )}

        <div className="space-y-6">
          {/* Project Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.category && (
              <div className="flex flex-col">
                <span className="text-sm text-muted-foreground mb-1">Category</span>
                <Badge variant="secondary" className="w-fit">
                  {project.category}
                </Badge>
              </div>
            )}
            {project.completion_date && (
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 mt-1 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground">Completed</span>
                  <span className="text-sm font-medium">
                    {new Date(project.completion_date).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            )}
            {project.duration && (
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground">Duration</span>
                  <span className="text-sm font-medium">{project.duration}</span>
                </div>
              </div>
            )}
            {project.team_size && (
              <div className="flex items-start gap-2">
                <Users className="w-4 h-4 mt-1 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground">Team Size</span>
                  <span className="text-sm font-medium">{project.team_size} members</span>
                </div>
              </div>
            )}
          </div>

          {/* Client */}
          {project.client && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Client</h3>
              <p className="text-muted-foreground">{project.client}</p>
            </div>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Challenges */}
          {project.challenges && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Key Challenges</h3>
              <p className="text-muted-foreground leading-relaxed">{project.challenges}</p>
            </div>
          )}

          {/* Results */}
          {project.results && project.results.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Results & Impact</h3>
              <ul className="space-y-2">
                {project.results.map((result, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-4 border-t">
            {project.url && (
              <Button variant="default" asChild>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Live Site
                </a>
              </Button>
            )}
            {project.github_url && (
              <Button variant="outline" asChild>
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};