import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, ArrowLeft, Download, Terminal, CheckCircle } from "lucide-react";

const AppDownload = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!roles) {
        navigate("/");
        return;
      }

      setIsAdmin(true);
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/auth");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const steps = [
    "Clone or pull the project from your GitHub repository",
    "Run `npm install` to install dependencies",
    "Run `npx cap add android` to add Android platform",
    "Run `npm run build` to build the project",
    "Run `npx cap sync` to sync web assets to native",
    "Run `npx cap run android` to run on device/emulator",
    "To build APK: Open `android` folder in Android Studio → Build → Build Bundle(s) / APK(s) → Build APK(s)"
  ];

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/admin")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Admin
        </Button>

        <Card className="border-border">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Smartphone className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl md:text-3xl">Build Mobile App (APK)</CardTitle>
            <CardDescription className="text-base">
              Follow these steps to build your portfolio as a native Android app
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-secondary/50 rounded-lg p-4 border border-border">
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4" />
                Prerequisites
              </h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Node.js installed on your machine</li>
                <li>• Android Studio installed with SDK</li>
                <li>• Project exported to GitHub (use "Export to GitHub" button)</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Download className="w-4 h-4" />
                Build Steps
              </h3>
              <ol className="space-y-3">
                {steps.map((step, index) => (
                  <li key={index} className="flex gap-3 text-sm">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
              <h3 className="font-semibold flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                <CheckCircle className="w-4 h-4" />
                Hot Reload Enabled
              </h3>
              <p className="text-sm text-muted-foreground">
                The app is configured to load from the live Lovable preview URL, so any changes you make will appear instantly on your device without rebuilding.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                For iOS builds, you'll need a Mac with Xcode installed. Run `npx cap add ios` and `npx cap run ios` instead.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AppDownload;
