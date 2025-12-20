import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Calendar, Users, Clock, CheckCircle2, Target, Lightbulb, Sparkles } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { motion } from "framer-motion";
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
          <div className="flex items-center gap-3 mb-2">
            {project.category && (
              <Badge variant="secondary">{project.category}</Badge>
            )}
            {project.client && (
              <span className="text-sm text-muted-foreground">for {project.client}</span>
            )}
          </div>
          <DialogTitle className="text-2xl md:text-3xl gradient-text">
            {project.title}
          </DialogTitle>
        </DialogHeader>

        {/* Project Gallery */}
        {hasGallery && (
          <ProjectGallery
            images={project.gallery_images || []}
            mainImage={project.screenshot_url || undefined}
            title={project.title}
          />
        )}

        <div className="space-y-8">
          {/* Quick Stats Bar */}
          <div className="flex flex-wrap gap-6 p-4 rounded-xl bg-secondary/50">
            {project.completion_date && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm">
                  {new Date(project.completion_date).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>
            )}
            {project.duration && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm">{project.duration}</span>
              </div>
            )}
            {project.team_size && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm">{project.team_size} team members</span>
              </div>
            )}
          </div>

          {/* Problem Statement */}
          {project.problem_statement && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-xl bg-destructive/5 border border-destructive/20"
            >
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-destructive" />
                <h3 className="text-lg font-semibold">The Challenge</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{project.problem_statement}</p>
            </motion.div>
          )}

          {/* Solution Approach */}
          {project.solution_approach && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-xl bg-primary/5 border border-primary/20"
            >
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">The Solution</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{project.solution_approach}</p>
            </motion.div>
          )}

          {/* Key Features */}
          {project.key_features && project.key_features.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Key Features</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.key_features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                      {index + 1}
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Challenges (legacy field) */}
          {project.challenges && !project.problem_statement && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Key Challenges</h3>
              <p className="text-muted-foreground leading-relaxed">{project.challenges}</p>
            </div>
          )}

          {/* Results & Impact */}
          {project.results && project.results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl bg-emerald-500/5 border border-emerald-500/20"
            >
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <h3 className="text-lg font-semibold">Results & Impact</h3>
              </div>
              <ul className="space-y-3">
                {project.results.map((result, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                    <span className="text-muted-foreground">{result}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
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
