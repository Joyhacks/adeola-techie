import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Upload, User, Loader2, Save, Github, Linkedin, Twitter, Instagram } from "lucide-react";

interface ProfileData {
  headshot_url: string | null;
  profile_name: string;
  profile_title: string;
  profile_bio: string;
  social_github: string | null;
  social_linkedin: string | null;
  social_twitter: string | null;
  social_instagram: string | null;
}

const defaultProfile: ProfileData = {
  headshot_url: null,
  profile_name: "Ilori Adeola Joy",
  profile_title: "Full-Stack Developer",
  profile_bio: "A passionate full-stack developer and designer with over 5 years of experience crafting digital experiences that make a difference.",
  social_github: null,
  social_linkedin: null,
  social_twitter: null,
  social_instagram: null,
};

export const ProfileSettings = () => {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("key, value");

      if (error) throw error;

      if (data) {
        const settings: Partial<ProfileData> = {};
        data.forEach((item) => {
          settings[item.key as keyof ProfileData] = item.value;
        });
        setProfile({ ...defaultProfile, ...settings });
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `headshot-${Date.now()}.${fileExt}`;
      const filePath = `profile/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("project-images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("project-images")
        .getPublicUrl(filePath);

      setProfile((prev) => ({ ...prev, headshot_url: urlData.publicUrl }));
      toast.success("Photo uploaded! Click Save to apply changes.");
    } catch (error) {
      console.error("Error uploading:", error);
      toast.error("Failed to upload photo");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);

    try {
      const updates = Object.entries(profile).map(([key, value]) => ({
        key,
        value: value || null,
      }));

      for (const update of updates) {
        const { error } = await supabase
          .from("site_settings")
          .upsert({ key: update.key, value: update.value }, { onConflict: "key" });

        if (error) throw error;
      }

      toast.success("Profile settings saved!");
    } catch (error) {
      console.error("Error saving settings:", error);
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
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
    <div className="space-y-6">
      {/* Photo Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile Photo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="w-32 h-32 rounded-full overflow-hidden bg-muted border-2 border-border flex items-center justify-center">
              {profile.headshot_url ? (
                <img
                  src={profile.headshot_url}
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

            <div className="space-y-3">
              <Input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                disabled={uploading}
                className="hidden"
                id="headshot-upload"
              />
              <Label htmlFor="headshot-upload" className="cursor-pointer">
                <Button type="button" variant="outline" disabled={uploading} asChild>
                  <span>
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Photo
                      </>
                    )}
                  </span>
                </Button>
              </Label>

              {profile.headshot_url && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setProfile((prev) => ({ ...prev, headshot_url: null }))}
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
        </CardContent>
      </Card>

      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.profile_name}
                onChange={(e) => setProfile((prev) => ({ ...prev, profile_name: e.target.value }))}
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Professional Title</Label>
              <Input
                id="title"
                value={profile.profile_title}
                onChange={(e) => setProfile((prev) => ({ ...prev, profile_title: e.target.value }))}
                placeholder="e.g. Full-Stack Developer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profile.profile_bio}
              onChange={(e) => setProfile((prev) => ({ ...prev, profile_bio: e.target.value }))}
              placeholder="Tell visitors about yourself..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card>
        <CardHeader>
          <CardTitle>Social Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="github" className="flex items-center gap-2">
                <Github className="w-4 h-4" /> GitHub
              </Label>
              <Input
                id="github"
                value={profile.social_github || ""}
                onChange={(e) => setProfile((prev) => ({ ...prev, social_github: e.target.value }))}
                placeholder="https://github.com/username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="linkedin" className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </Label>
              <Input
                id="linkedin"
                value={profile.social_linkedin || ""}
                onChange={(e) => setProfile((prev) => ({ ...prev, social_linkedin: e.target.value }))}
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitter" className="flex items-center gap-2">
                <Twitter className="w-4 h-4" /> Twitter / X
              </Label>
              <Input
                id="twitter"
                value={profile.social_twitter || ""}
                onChange={(e) => setProfile((prev) => ({ ...prev, social_twitter: e.target.value }))}
                placeholder="https://twitter.com/username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram" className="flex items-center gap-2">
                <Instagram className="w-4 h-4" /> Instagram
              </Label>
              <Input
                id="instagram"
                value={profile.social_instagram || ""}
                onChange={(e) => setProfile((prev) => ({ ...prev, social_instagram: e.target.value }))}
                placeholder="https://instagram.com/username"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button onClick={handleSave} disabled={saving} className="w-full">
        {saving ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            Save All Changes
          </>
        )}
      </Button>
    </div>
  );
};
