import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Eye, MousePointerClick, TrendingUp, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Project = Tables<"projects">;

interface ProjectWithAnalytics extends Project {
  total_views?: number;
  total_clicks?: number;
  recent_views?: number;
  recent_clicks?: number;
}

export const AnalyticsDashboard = () => {
  const [projects, setProjects] = useState<ProjectWithAnalytics[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalViews, setTotalViews] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      // Load projects with their counts
      const { data: projectsData, error: projectsError } = await supabase
        .from("projects")
        .select("*")
        .order("view_count", { ascending: false });

      if (projectsError) throw projectsError;

      setProjects(projectsData || []);

      // Calculate totals
      const views = projectsData?.reduce((sum, p) => sum + (p.view_count || 0), 0) || 0;
      const clicks = projectsData?.reduce((sum, p) => sum + (p.click_count || 0), 0) || 0;
      
      setTotalViews(views);
      setTotalClicks(clicks);
    } catch (error) {
      console.error("Error loading analytics:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Loading analytics...</p>
      </div>
    );
  }

  const clickThroughRate = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : "0.0";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Project Analytics</h2>
        <p className="text-muted-foreground">
          Track views and clicks for all your projects
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClicks.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Project interactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Click-Through Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clickThroughRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Engagement ratio
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Project Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Project Performance
          </CardTitle>
          <CardDescription>
            Detailed view and click statistics for each project
          </CardDescription>
        </CardHeader>
        <CardContent>
          {projects.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No projects yet. Add some projects to see analytics.
            </p>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => {
                const projectCTR = project.view_count && project.view_count > 0
                  ? ((project.click_count || 0) / project.view_count * 100).toFixed(1)
                  : "0.0";

                return (
                  <div
                    key={project.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{project.title}</h3>
                        {project.featured && (
                          <Badge variant="secondary" className="text-xs">
                            Featured
                          </Badge>
                        )}
                      </div>
                      {project.category && (
                        <p className="text-sm text-muted-foreground">{project.category}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{project.view_count || 0}</span>
                        <span className="text-muted-foreground">views</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MousePointerClick className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{project.click_count || 0}</span>
                        <span className="text-muted-foreground">clicks</span>
                      </div>

                      <div className="flex items-center gap-2 min-w-[80px]">
                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{projectCTR}%</span>
                        <span className="text-muted-foreground">CTR</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
