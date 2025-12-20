import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Upload, User, Loader2 } from "lucide-react";

export const ProfileSettings = () => {
  const [headshotUrl, setHeadshotUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHeadshot();
  }, []);

  const fetchHeadshot = async () => {
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "headshot_url")
        .maybeSingle();

      if (error) throw error;
      setHeadshotUrl(data?.value || null);
    } catch (error) {
      console.error("Error fetching headshot:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setUploading(true);

    try {
      // Upload to storage
      const fileExt = file.name.split(".").pop();
      const fileName = `headshot-${Date.now()}.${fileExt}`;
      const filePath = `profile/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("project-images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from("project-images")
        .getPublicUrl(filePath);

      const newUrl = urlData.publicUrl;

      // Update site_settings
      const { error: updateError } = await supabase
        .from("site_settings")
        .update({ value: newUrl })
        .eq("key", "headshot_url");

      if (updateError) throw updateError;

      setHeadshotUrl(newUrl);
      toast.success("Headshot updated successfully!");
    } catch (error) {
      console.error("Error uploading headshot:", error);
      toast.error("Failed to upload headshot");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    try {
      const { error } = await supabase
        .from("site_settings")
        .update({ value: null })
        .eq("key", "headshot_url");

      if (error) throw error;

      setHeadshotUrl(null);
      toast.success("Headshot removed");
    } catch (error) {
      console.error("Error removing headshot:", error);
      toast.error("Failed to remove headshot");
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          Profile Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label>Headshot Image</Label>
          
          <div className="flex items-center gap-6">
            {/* Preview */}
            <div className="w-32 h-32 rounded-full overflow-hidden bg-muted border-2 border-border flex items-center justify-center">
              {headshotUrl ? (
                <img
                  src={headshotUrl}
                  alt="Profile headshot"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-muted-foreground">
                  <User className="w-12 h-12 mx-auto mb-1" />
                  <span className="text-xs">No image</span>
                </div>
              )}
            </div>

            {/* Upload controls */}
            <div className="space-y-3">
              <div>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  disabled={uploading}
                  className="hidden"
                  id="headshot-upload"
                />
                <Label htmlFor="headshot-upload" className="cursor-pointer">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={uploading}
                    asChild
                  >
                    <span>
                      {uploading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload New Photo
                        </>
                      )}
                    </span>
                  </Button>
                </Label>
              </div>

              {headshotUrl && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleRemove}
                  className="text-destructive hover:text-destructive"
                >
                  Remove Photo
                </Button>
              )}

              <p className="text-xs text-muted-foreground">
                Recommended: Square image, at least 400x400px
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
