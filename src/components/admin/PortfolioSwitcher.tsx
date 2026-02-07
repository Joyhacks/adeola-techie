import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Loader2, Plus, Trash2, Check, ExternalLink, Copy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Portfolio {
  id: string;
  slug: string;
  name: string;
  is_active: boolean;
  created_at: string;
}

interface PortfolioSwitcherProps {
  onPortfolioChange?: (portfolioId: string) => void;
  selectedPortfolioId?: string;
}

export const PortfolioSwitcher = ({ onPortfolioChange, selectedPortfolioId }: PortfolioSwitcherProps) => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [cloneFromId, setCloneFromId] = useState<string>("none");
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from("portfolios")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) throw error;
      setPortfolios(data || []);
      
      // Select first portfolio if none selected
      if (data && data.length > 0 && !selectedPortfolioId) {
        const active = data.find(p => p.is_active) || data[0];
        onPortfolioChange?.(active.id);
      }
    } catch (error) {
      console.error("Error fetching portfolios:", error);
      toast.error("Failed to load portfolios");
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleNameChange = (name: string) => {
    setNewName(name);
    setNewSlug(generateSlug(name));
  };

  const clonePortfolioContent = async (sourcePortfolioId: string, targetPortfolioId: string) => {
    // Clone section_content
    const { data: sectionContent } = await supabase
      .from("section_content")
      .select("section_key, content")
      .eq("portfolio_id", sourcePortfolioId);

    if (sectionContent && sectionContent.length > 0) {
      const clonedSections = sectionContent.map(s => ({
        section_key: s.section_key,
        content: s.content,
        portfolio_id: targetPortfolioId,
      }));
      await supabase.from("section_content").insert(clonedSections);
    }

    // Clone site_settings
    const { data: siteSettings } = await supabase
      .from("site_settings")
      .select("key, value")
      .eq("portfolio_id", sourcePortfolioId);

    if (siteSettings && siteSettings.length > 0) {
      const clonedSettings = siteSettings.map(s => ({
        key: s.key,
        value: s.value,
        portfolio_id: targetPortfolioId,
      }));
      await supabase.from("site_settings").insert(clonedSettings);
    }

    // Clone projects
    const { data: projects } = await supabase
      .from("projects")
      .select("title, description, url, screenshot_url, technologies, category, featured, display_order, duration, client, challenges, results, github_url, gallery_images, problem_statement, solution_approach, key_features, completion_date, team_size")
      .eq("portfolio_id", sourcePortfolioId);

    if (projects && projects.length > 0) {
      const clonedProjects = projects.map(p => ({
        ...p,
        portfolio_id: targetPortfolioId,
      }));
      await supabase.from("projects").insert(clonedProjects);
    }
  };

  const createPortfolio = async () => {
    if (!newName.trim() || !newSlug.trim()) {
      toast.error("Name and slug are required");
      return;
    }

    setCreating(true);
    try {
      const { data, error } = await supabase
        .from("portfolios")
        .insert({ name: newName.trim(), slug: newSlug.trim() })
        .select()
        .single();

      if (error) throw error;

      // Clone content if a source portfolio was selected
      if (cloneFromId && cloneFromId !== "none") {
        await clonePortfolioContent(cloneFromId, data.id);
        toast.success("Portfolio created with cloned content!");
      } else {
        toast.success("Portfolio created!");
      }

      setPortfolios(prev => [...prev, data]);
      setNewName("");
      setNewSlug("");
      setCloneFromId("none");
      setDialogOpen(false);
      onPortfolioChange?.(data.id);
    } catch (error: any) {
      console.error("Error creating portfolio:", error);
      if (error.code === "23505") {
        toast.error("A portfolio with this slug already exists");
      } else {
        toast.error("Failed to create portfolio");
      }
    } finally {
      setCreating(false);
    }
  };

  const setActivePortfolio = async (id: string) => {
    try {
      // First, set all to inactive
      await supabase
        .from("portfolios")
        .update({ is_active: false })
        .neq("id", id);

      // Then set the selected one to active
      const { error } = await supabase
        .from("portfolios")
        .update({ is_active: true })
        .eq("id", id);

      if (error) throw error;

      setPortfolios(prev =>
        prev.map(p => ({ ...p, is_active: p.id === id }))
      );
      toast.success("Active portfolio updated");
    } catch (error) {
      console.error("Error setting active portfolio:", error);
      toast.error("Failed to update active portfolio");
    }
  };

  const deletePortfolio = async (id: string) => {
    if (portfolios.length <= 1) {
      toast.error("Cannot delete the last portfolio");
      return;
    }

    try {
      const { error } = await supabase
        .from("portfolios")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setPortfolios(prev => prev.filter(p => p.id !== id));
      toast.success("Portfolio deleted");
      
      // Select another portfolio if the deleted one was selected
      if (selectedPortfolioId === id) {
        const remaining = portfolios.filter(p => p.id !== id);
        if (remaining.length > 0) {
          onPortfolioChange?.(remaining[0].id);
        }
      }
    } catch (error) {
      console.error("Error deleting portfolio:", error);
      toast.error("Failed to delete portfolio");
    }
  };

  const copyUrl = (slug: string) => {
    const url = `${window.location.origin}/p/${slug}`;
    navigator.clipboard.writeText(url);
    toast.success("URL copied to clipboard");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Portfolios</CardTitle>
            <CardDescription>Manage multiple portfolio sites</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Portfolio
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Portfolio</DialogTitle>
                <DialogDescription>
                  Create a new portfolio with its own content and settings.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Portfolio Name</Label>
                  <Input
                    id="name"
                    value={newName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="John Doe Portfolio"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">URL Slug</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">/p/</span>
                    <Input
                      id="slug"
                      value={newSlug}
                      onChange={(e) => setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                      placeholder="john-doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Clone Content From</Label>
                  <Select value={cloneFromId} onValueChange={setCloneFromId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Start blank or clone..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Start with blank template</SelectItem>
                      {portfolios.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          Clone from: {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Clone sections, settings, and projects from an existing portfolio
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createPortfolio} disabled={creating}>
                  {creating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Create
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {portfolios.map((portfolio) => (
            <div
              key={portfolio.id}
              className={`flex items-center justify-between p-3 rounded-lg border transition-colors cursor-pointer ${
                selectedPortfolioId === portfolio.id
                  ? "border-primary bg-primary/5"
                  : "hover:border-primary/50"
              }`}
              onClick={() => onPortfolioChange?.(portfolio.id)}
            >
              <div className="flex items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{portfolio.name}</span>
                    {portfolio.is_active && (
                      <Badge variant="default" className="text-xs">Active</Badge>
                    )}
                    {selectedPortfolioId === portfolio.id && (
                      <Badge variant="outline" className="text-xs">Editing</Badge>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">/p/{portfolio.slug}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    copyUrl(portfolio.slug);
                  }}
                  title="Copy URL"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(`/p/${portfolio.slug}`, "_blank");
                  }}
                  title="Preview"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
                {!portfolio.is_active && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePortfolio(portfolio.id);
                    }}
                    title="Set as active"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                )}
                {portfolios.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      deletePortfolio(portfolio.id);
                    }}
                    title="Delete"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
