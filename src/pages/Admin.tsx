import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { ProjectList } from "@/components/admin/ProjectList";
import { AnalyticsDashboard } from "@/components/admin/AnalyticsDashboard";
import { ProfileSettings } from "@/components/admin/ProfileSettings";
import { ContentManager } from "@/components/admin/ContentManager";
import { PortfolioSwitcher } from "@/components/admin/PortfolioSwitcher";
import { PageBuilder } from "@/components/page-builder/PageBuilder";
import { Settings as SettingsIcon } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type Project = Tables<"projects">;

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [selectedPortfolioId, setSelectedPortfolioId] = useState<string | undefined>();

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const bootstrapAdmin = async (userId: string) => {
    await supabase
      .from("user_roles")
      .insert({ user_id: userId, role: "admin" })
      .then(() => {}, () => {});
  };

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      // Try to bootstrap admin first
      await bootstrapAdmin(user.id);

      // Check if user is admin
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!roles) {
        toast({
          title: "Access Denied",
          description: "Admin access required.",
          variant: "destructive",
        });
        navigate("/");
        return;
      }

      setIsAdmin(true);
      loadProjects();
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/auth");
    } finally {
      setIsLoading(false);
    }
  };

  const loadProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to load projects",
        variant: "destructive",
      });
      return;
    }

    setProjects(data || []);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Panel</h1>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/settings")} variant="outline">
              <SettingsIcon className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="page-builder" className="w-full">
          <TabsList className="grid w-full max-w-3xl grid-cols-6 mb-8">
            <TabsTrigger value="page-builder">Page Builder</TabsTrigger>
            <TabsTrigger value="portfolios">Portfolios</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="page-builder">
            <PageBuilder portfolioId={selectedPortfolioId} />
          </TabsContent>

          <TabsContent value="portfolios">
            <PortfolioSwitcher
              selectedPortfolioId={selectedPortfolioId}
              onPortfolioChange={setSelectedPortfolioId}
            />
          </TabsContent>

          <TabsContent value="projects">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  {editingProject ? "Edit Project" : "Add New Project"}
                </h2>
                <ProjectForm
                  project={editingProject}
                  onSuccess={() => {
                    loadProjects();
                    setEditingProject(null);
                  }}
                  onCancel={() => setEditingProject(null)}
                />
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Your Projects</h2>
                <ProjectList
                  projects={projects}
                  onEdit={setEditingProject}
                  onDelete={loadProjects}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content">
            <ContentManager portfolioId={selectedPortfolioId} />
          </TabsContent>

          <TabsContent value="profile">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold mb-4">Profile Settings</h2>
              <ProfileSettings />
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
