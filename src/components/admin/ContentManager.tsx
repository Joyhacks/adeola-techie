import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Loader2, Plus, Trash2, Save, Image as ImageIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ImageUpload } from "./ImageUpload";
import type { Json } from "@/integrations/supabase/types";

interface ContentManagerProps {
  portfolioId?: string;
}

export const ContentManager = ({ portfolioId }: ContentManagerProps) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState<Record<string, Record<string, unknown>>>({});

  useEffect(() => {
    fetchContent();
  }, [portfolioId]);

  const fetchContent = async () => {
    try {
      let query = supabase.from("section_content").select("*");
      
      if (portfolioId) {
        query = query.eq("portfolio_id", portfolioId);
      } else {
        query = query.is("portfolio_id", null);
      }

      const { data, error } = await query;

      if (error) throw error;

      const contentMap: Record<string, Record<string, unknown>> = {};
      data?.forEach((item) => {
        const contentValue = item.content;
        if (contentValue && typeof contentValue === 'object' && !Array.isArray(contentValue)) {
          contentMap[item.section_key] = contentValue as Record<string, unknown>;
        }
      });
      setContent(contentMap);
    } catch (error) {
      console.error("Error fetching content:", error);
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (sectionKey: string) => {
    setSaving(true);
    try {
      // Check if record exists for this portfolio
      let query = supabase
        .from("section_content")
        .select("id")
        .eq("section_key", sectionKey);
      
      if (portfolioId) {
        query = query.eq("portfolio_id", portfolioId);
      } else {
        query = query.is("portfolio_id", null);
      }
      
      const { data: existing } = await query.maybeSingle();

      if (existing) {
        // Update existing
        const { error } = await supabase
          .from("section_content")
          .update({ content: content[sectionKey] as unknown as Json })
          .eq("id", existing.id);

        if (error) throw error;
      } else {
        // Insert new
        const { error } = await supabase
          .from("section_content")
          .insert({
            section_key: sectionKey,
            content: content[sectionKey] as unknown as Json,
            portfolio_id: portfolioId || null,
          });

        if (error) throw error;
      }

      toast.success(`${sectionKey} section saved!`);
    } catch (error) {
      console.error("Error saving content:", error);
      toast.error("Failed to save content");
    } finally {
      setSaving(false);
    }
  };

  const updateField = (section: string, field: string, value: unknown) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const updateArrayItem = (section: string, arrayField: string, index: number, field: string, value: string) => {
    setContent(prev => {
      const sectionContent = prev[section] || {};
      const items = [...(sectionContent[arrayField] as Array<Record<string, string>> || [])];
      items[index] = { ...items[index], [field]: value };
      return {
        ...prev,
        [section]: {
          ...sectionContent,
          [arrayField]: items
        }
      };
    });
  };

  const addArrayItem = (section: string, arrayField: string, template: Record<string, string>) => {
    setContent(prev => {
      const sectionContent = prev[section] || {};
      const items = [...(sectionContent[arrayField] as Array<Record<string, string>> || [])];
      items.push(template);
      return {
        ...prev,
        [section]: {
          ...sectionContent,
          [arrayField]: items
        }
      };
    });
  };

  const removeArrayItem = (section: string, arrayField: string, index: number) => {
    setContent(prev => {
      const sectionContent = prev[section] || {};
      const items = [...(sectionContent[arrayField] as Array<Record<string, string>> || [])];
      items.splice(index, 1);
      return {
        ...prev,
        [section]: {
          ...sectionContent,
          [arrayField]: items
        }
      };
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Content Management</h2>
        <p className="text-muted-foreground">Edit all sections of your website from here.</p>
      </div>

      <Tabs defaultValue="hero" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="hero">Hero</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="process">Process</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>

        {/* Hero Section */}
        <TabsContent value="hero">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Hero Section
              </CardTitle>
              <CardDescription>Edit the main headline and call-to-action</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ImageUpload
                value={(content.hero?.backgroundImage as string) || ""}
                onChange={(url) => updateField("hero", "backgroundImage", url)}
                folder="hero"
                label="Background Image"
              />
              <ImageUpload
                value={(content.hero?.profileImage as string) || ""}
                onChange={(url) => updateField("hero", "profileImage", url)}
                folder="hero"
                label="Profile Image"
              />
              <div className="space-y-2">
                <Label htmlFor="headline">Headline</Label>
                <Input
                  id="headline"
                  value={(content.hero?.headline as string) || ""}
                  onChange={(e) => updateField("hero", "headline", e.target.value)}
                  placeholder="Enter headline..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Textarea
                  id="subtitle"
                  value={(content.hero?.subtitle as string) || ""}
                  onChange={(e) => updateField("hero", "subtitle", e.target.value)}
                  placeholder="Enter subtitle..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ctaText">CTA Button Text</Label>
                  <Input
                    id="ctaText"
                    value={(content.hero?.ctaText as string) || ""}
                    onChange={(e) => updateField("hero", "ctaText", e.target.value)}
                    placeholder="View My Work"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ctaLink">CTA Link</Label>
                  <Input
                    id="ctaLink"
                    value={(content.hero?.ctaLink as string) || ""}
                    onChange={(e) => updateField("hero", "ctaLink", e.target.value)}
                    placeholder="#work"
                  />
                </div>
              </div>
              <Button onClick={() => saveSection("hero")} disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Hero
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stats Section */}
        <TabsContent value="stats">
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
              <CardDescription>Update your experience metrics and achievements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="yearsExperience">Years of Experience</Label>
                  <Input
                    id="yearsExperience"
                    value={(content.stats?.yearsExperience as string) || ""}
                    onChange={(e) => updateField("stats", "yearsExperience", e.target.value)}
                    placeholder="5+"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="projectsCompleted">Projects Completed</Label>
                  <Input
                    id="projectsCompleted"
                    value={(content.stats?.projectsCompleted as string) || ""}
                    onChange={(e) => updateField("stats", "projectsCompleted", e.target.value)}
                    placeholder="50+"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="happyClients">Happy Clients</Label>
                  <Input
                    id="happyClients"
                    value={(content.stats?.happyClients as string) || ""}
                    onChange={(e) => updateField("stats", "happyClients", e.target.value)}
                    placeholder="30+"
                  />
                </div>
              </div>
              <Button onClick={() => saveSection("stats")} disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Stats
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services Section */}
        <TabsContent value="services">
          <Card>
            <CardHeader>
              <CardTitle>Services</CardTitle>
              <CardDescription>Manage your service offerings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Accordion type="multiple" className="w-full">
                {((content.services?.items as Array<Record<string, string>>) || []).map((item, index) => (
                  <AccordionItem key={index} value={`service-${index}`}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.title || `Service ${index + 1}`}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-2">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input
                          value={item.title || ""}
                          onChange={(e) => updateArrayItem("services", "items", index, "title", e.target.value)}
                          placeholder="Service title..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          value={item.description || ""}
                          onChange={(e) => updateArrayItem("services", "items", index, "description", e.target.value)}
                          placeholder="Service description..."
                          rows={2}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Icon (Lucide icon name)</Label>
                        <Input
                          value={item.icon || ""}
                          onChange={(e) => updateArrayItem("services", "items", index, "icon", e.target.value)}
                          placeholder="Code, Palette, Smartphone..."
                        />
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeArrayItem("services", "items", index)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove Service
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => addArrayItem("services", "items", { title: "", description: "", icon: "Code" })}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Button>
                <Button onClick={() => saveSection("services")} disabled={saving}>
                  {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save Services
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Process Section */}
        <TabsContent value="process">
          <Card>
            <CardHeader>
              <CardTitle>Process Steps</CardTitle>
              <CardDescription>Define your workflow steps</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Accordion type="multiple" className="w-full">
                {((content.process?.steps as Array<Record<string, string>>) || []).map((step, index) => (
                  <AccordionItem key={index} value={`step-${index}`}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                          {index + 1}
                        </span>
                        <span className="font-medium">{step.title || `Step ${index + 1}`}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-2">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input
                          value={step.title || ""}
                          onChange={(e) => updateArrayItem("process", "steps", index, "title", e.target.value)}
                          placeholder="Step title..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          value={step.description || ""}
                          onChange={(e) => updateArrayItem("process", "steps", index, "description", e.target.value)}
                          placeholder="Step description..."
                          rows={2}
                        />
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeArrayItem("process", "steps", index)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove Step
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => addArrayItem("process", "steps", { title: "", description: "" })}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Step
                </Button>
                <Button onClick={() => saveSection("process")} disabled={saving}>
                  {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save Process
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ Section */}
        <TabsContent value="faq">
          <Card>
            <CardHeader>
              <CardTitle>FAQ</CardTitle>
              <CardDescription>Manage frequently asked questions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Accordion type="multiple" className="w-full">
                {((content.faq?.items as Array<Record<string, string>>) || []).map((item, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="hover:no-underline text-left">
                      <span className="font-medium">{item.question || `Question ${index + 1}`}</span>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-2">
                      <div className="space-y-2">
                        <Label>Question</Label>
                        <Input
                          value={item.question || ""}
                          onChange={(e) => updateArrayItem("faq", "items", index, "question", e.target.value)}
                          placeholder="Enter question..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Answer</Label>
                        <Textarea
                          value={item.answer || ""}
                          onChange={(e) => updateArrayItem("faq", "items", index, "answer", e.target.value)}
                          placeholder="Enter answer..."
                          rows={3}
                        />
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeArrayItem("faq", "items", index)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove FAQ
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => addArrayItem("faq", "items", { question: "", answer: "" })}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add FAQ
                </Button>
                <Button onClick={() => saveSection("faq")} disabled={saving}>
                  {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save FAQ
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
