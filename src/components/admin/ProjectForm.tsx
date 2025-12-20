import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { X, Plus, Image as ImageIcon, Upload } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type Project = Tables<"projects">;

interface ProjectFormProps {
  project: Project | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export const ProjectForm = ({ project, onSuccess, onCancel }: ProjectFormProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
    technologies: "",
    featured: false,
    display_order: 0,
    category: "",
    completion_date: "",
    duration: "",
    team_size: undefined as number | undefined,
    client: "",
    challenges: "",
    results: [] as string[],
    github_url: "",
    gallery_images: [] as string[],
    problem_statement: "",
    solution_approach: "",
    key_features: [] as string[],
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [resultInput, setResultInput] = useState("");
  const [isUploadingGallery, setIsUploadingGallery] = useState(false);

  const [featureInput, setFeatureInput] = useState("");

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description || "",
        url: project.url || "",
        technologies: project.technologies?.join(", ") || "",
        featured: project.featured || false,
        display_order: project.display_order || 0,
        category: project.category || "",
        completion_date: project.completion_date || "",
        duration: project.duration || "",
        team_size: project.team_size || undefined,
        client: project.client || "",
        challenges: project.challenges || "",
        results: project.results || [],
        github_url: project.github_url || "",
        gallery_images: project.gallery_images || [],
        problem_statement: project.problem_statement || "",
        solution_approach: project.solution_approach || "",
        key_features: project.key_features || [],
      });
    }
  }, [project]);

  const uploadGalleryImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split(".").pop();
    const fileName = `gallery-${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const { error: uploadError } = await supabase.storage
      .from("project-images")
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from("project-images")
      .getPublicUrl(fileName);

    return publicUrl;
  };

  const handleAddGalleryImages = async () => {
    if (galleryFiles.length === 0) return;
    
    setIsUploadingGallery(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of galleryFiles) {
        const url = await uploadGalleryImage(file);
        uploadedUrls.push(url);
      }
      
      setFormData({
        ...formData,
        gallery_images: [...formData.gallery_images, ...uploadedUrls],
      });
      setGalleryFiles([]);
      
      toast({
        title: "Success!",
        description: `${uploadedUrls.length} image(s) uploaded successfully.`,
      });
    } catch (error: any) {
      toast({
        title: "Upload Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsUploadingGallery(false);
    }
  };

  const removeGalleryImage = (index: number) => {
    setFormData({
      ...formData,
      gallery_images: formData.gallery_images.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let screenshotUrl = project?.screenshot_url || "";

      // Upload main image if provided
      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from("project-images")
          .upload(fileName, imageFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("project-images")
          .getPublicUrl(fileName);

        screenshotUrl = publicUrl;
      }

      const projectData = {
        title: formData.title,
        description: formData.description,
        url: formData.url,
        screenshot_url: screenshotUrl,
        technologies: formData.technologies.split(",").map(t => t.trim()).filter(Boolean),
        featured: formData.featured,
        display_order: formData.display_order,
        category: formData.category || null,
        completion_date: formData.completion_date || null,
        duration: formData.duration || null,
        team_size: formData.team_size || null,
        client: formData.client || null,
        challenges: formData.challenges || null,
        results: formData.results.length > 0 ? formData.results : null,
        github_url: formData.github_url || null,
        gallery_images: formData.gallery_images.length > 0 ? formData.gallery_images : [],
        problem_statement: formData.problem_statement || null,
        solution_approach: formData.solution_approach || null,
        key_features: formData.key_features.length > 0 ? formData.key_features : null,
      };

      if (project) {
        const { error } = await supabase
          .from("projects")
          .update(projectData)
          .eq("id", project.id);

        if (error) throw error;

        toast({
          title: "Success!",
          description: "Project updated successfully.",
        });
      } else {
        const { error } = await supabase
          .from("projects")
          .insert([projectData]);

        if (error) throw error;

        toast({
          title: "Success!",
          description: "Project added successfully.",
        });
      }

      setFormData({
        title: "",
        description: "",
        url: "",
        technologies: "",
        featured: false,
        display_order: 0,
        category: "",
        completion_date: "",
        duration: "",
        team_size: undefined,
        client: "",
        challenges: "",
        results: [],
        github_url: "",
        gallery_images: [],
        problem_statement: "",
        solution_approach: "",
        key_features: [],
      });
      setImageFile(null);
      setGalleryFiles([]);
      setResultInput("");
      setFeatureInput("");
      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="text-sm font-medium">
            Project Title *
          </label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="E-commerce Platform"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-medium">
            Description
          </label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="A full-featured e-commerce platform..."
            rows={4}
          />
        </div>

        <div>
          <label htmlFor="url" className="text-sm font-medium">
            Website URL
          </label>
          <Input
            id="url"
            type="url"
            value={formData.url}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label htmlFor="github" className="text-sm font-medium">
            GitHub URL
          </label>
          <Input
            id="github"
            type="url"
            value={formData.github_url}
            onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
            placeholder="https://github.com/username/repo"
          />
        </div>

        {/* Main Screenshot */}
        <div>
          <label htmlFor="screenshot" className="text-sm font-medium">
            Main Screenshot (Cover Image)
          </label>
          <Input
            id="screenshot"
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />
          {project?.screenshot_url && !imageFile && (
            <div className="mt-2 relative w-32 h-20 rounded-md overflow-hidden border">
              <img 
                src={project.screenshot_url} 
                alt="Current screenshot" 
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Gallery Images */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            Project Gallery Images
          </Label>
          
          {/* Existing gallery images */}
          {formData.gallery_images.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {formData.gallery_images.map((url, index) => (
                <div key={index} className="relative group aspect-video rounded-lg overflow-hidden border bg-muted">
                  <img 
                    src={url} 
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(index)}
                    className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add new gallery images */}
          <div className="flex gap-2">
            <Input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
              className="flex-1"
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleAddGalleryImages}
              disabled={galleryFiles.length === 0 || isUploadingGallery}
            >
              {isUploadingGallery ? (
                "Uploading..."
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-1" />
                  Add
                </>
              )}
            </Button>
          </div>
          {galleryFiles.length > 0 && (
            <p className="text-xs text-muted-foreground">
              {galleryFiles.length} file(s) selected. Click "Add" to upload.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="text-sm font-medium">
            Category
          </label>
          <Input
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="Web App, Mobile App, Design, Automation"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="completion_date" className="text-sm font-medium">
              Completion Date
            </label>
            <Input
              id="completion_date"
              type="date"
              value={formData.completion_date}
              onChange={(e) => setFormData({ ...formData, completion_date: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="duration" className="text-sm font-medium">
              Duration
            </label>
            <Input
              id="duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="3 months"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="team_size" className="text-sm font-medium">
              Team Size
            </label>
            <Input
              id="team_size"
              type="number"
              value={formData.team_size || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  team_size: e.target.value ? parseInt(e.target.value) : undefined,
                })
              }
              placeholder="5"
            />
          </div>

          <div>
            <label htmlFor="client" className="text-sm font-medium">
              Client
            </label>
            <Input
              id="client"
              value={formData.client}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              placeholder="Client name (optional)"
            />
          </div>
        </div>

        {/* Case Study Section */}
        <div className="border-t pt-4 mt-4">
          <h3 className="text-lg font-semibold mb-4">Case Study Details</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="problem_statement" className="text-sm font-medium">
                The Challenge / Problem Statement
              </label>
              <Textarea
                id="problem_statement"
                value={formData.problem_statement}
                onChange={(e) => setFormData({ ...formData, problem_statement: e.target.value })}
                placeholder="What problem was the client facing? What pain points needed to be solved?"
                rows={3}
              />
            </div>

            <div>
              <label htmlFor="solution_approach" className="text-sm font-medium">
                The Solution / Approach
              </label>
              <Textarea
                id="solution_approach"
                value={formData.solution_approach}
                onChange={(e) => setFormData({ ...formData, solution_approach: e.target.value })}
                placeholder="How did you approach and solve the problem? What was your strategy?"
                rows={3}
              />
            </div>

            <div>
              <Label>Key Features</Label>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add feature (press Enter)"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const value = featureInput.trim();
                        if (value) {
                          setFormData({
                            ...formData,
                            key_features: [...formData.key_features, value],
                          });
                          setFeatureInput("");
                        }
                      }
                    }}
                  />
                </div>
                {formData.key_features.length > 0 && (
                  <div className="space-y-2">
                    {formData.key_features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-secondary rounded">
                        <span className="flex-1 text-sm">{feature}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setFormData({
                              ...formData,
                              key_features: formData.key_features.filter((_, i) => i !== index),
                            });
                          }}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="challenges" className="text-sm font-medium">
            Challenges Faced (Legacy)
          </label>
          <Textarea
            id="challenges"
            value={formData.challenges}
            onChange={(e) => setFormData({ ...formData, challenges: e.target.value })}
            placeholder="Describe key challenges encountered during the project"
            rows={3}
          />
        </div>

        <div>
          <label htmlFor="technologies" className="text-sm font-medium">
            Technologies (comma-separated)
          </label>
          <Input
            id="technologies"
            value={formData.technologies}
            onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
            placeholder="React, TypeScript, Tailwind"
          />
        </div>

        <div>
          <Label>Results & Impact</Label>
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="Add result (press Enter)"
                value={resultInput}
                onChange={(e) => setResultInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const value = resultInput.trim();
                    if (value) {
                      setFormData({
                        ...formData,
                        results: [...formData.results, value],
                      });
                      setResultInput("");
                    }
                  }
                }}
              />
            </div>
            {formData.results.length > 0 && (
              <div className="space-y-2">
                {formData.results.map((result, index) => (
                  <div key={index} className="flex items-start gap-2 p-2 bg-secondary rounded">
                    <span className="flex-1 text-sm">{result}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          results: formData.results.filter((_, i) => i !== index),
                        });
                      }}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <input
              id="featured"
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="h-4 w-4"
            />
            <label htmlFor="featured" className="text-sm font-medium">
              Featured
            </label>
          </div>

          <div className="flex-1">
            <label htmlFor="order" className="text-sm font-medium">
              Display Order
            </label>
            <Input
              id="order"
              type="number"
              value={formData.display_order}
              onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading ? "Saving..." : project ? "Update Project" : "Add Project"}
          </Button>
          {project && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};
