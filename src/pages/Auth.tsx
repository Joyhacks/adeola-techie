import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const bootstrapAdmin = async (userId: string) => {
    // Try to insert admin role; RLS only allows if no admin exists yet
    await supabase
      .from("user_roles")
      .insert({ user_id: userId, role: "admin" })
      .then(() => {}, () => {});
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`
        }
      });

      if (error) throw error;

      if (data.user) {
        await bootstrapAdmin(data.user.id);
        
        toast({
          title: "Account created!",
          description: "Admin account created successfully.",
        });
        navigate("/admin");
      }
    } catch (error: any) {
      toast({
        title: "Sign Up Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Try to bootstrap admin role
        await bootstrapAdmin(data.user.id);

        // Re-check if user is admin
        const { data: roles } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", data.user.id)
          .eq("role", "admin")
          .maybeSingle();

        if (roles) {
          toast({
            title: "Welcome back!",
            description: "Logged in successfully as admin.",
          });
          navigate("/admin");
        } else {
          await supabase.auth.signOut();
          toast({
            title: "Access Denied",
            description: "Admin access required.",
            variant: "destructive",
          });
        }
      }
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDefaultAdmin = async () => {
    setIsLoading(true);
    const defaultEmail = "admin@codebyadeola.com";
    const defaultPassword = "Admin123!";

    try {
      // Try signing up first
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: defaultEmail,
        password: defaultPassword,
        options: {
          emailRedirectTo: `${window.location.origin}/`
        }
      });

      // If user already exists, sign in instead
      if (signUpError?.message?.includes("already registered")) {
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: defaultEmail,
          password: defaultPassword,
        });

        if (signInError) throw signInError;

        if (signInData.user) {
          await bootstrapAdmin(signInData.user.id);

          const { data: roles } = await supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", signInData.user.id)
            .eq("role", "admin")
            .maybeSingle();

          if (roles) {
            toast({
              title: "Welcome!",
              description: "Logged in as admin.",
            });
            navigate("/admin");
          } else {
            await supabase.auth.signOut();
            toast({
              title: "Access Denied",
              description: "Admin access required.",
              variant: "destructive",
            });
          }
        }
      } else if (signUpError) {
        throw signUpError;
      } else if (signUpData.user) {
        await bootstrapAdmin(signUpData.user.id);
        
        toast({
          title: "Admin account created!",
          description: "Logged in successfully.",
        });
        navigate("/admin");
      }
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">
            {isSignUp ? "Create Admin Account" : "Admin Login"}
          </h1>
          <p className="text-muted-foreground">
            {isSignUp ? "Sign up to manage your portfolio" : "Sign in to manage your portfolio"}
          </p>
        </div>

        <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading 
              ? (isSignUp ? "Creating account..." : "Signing in...") 
              : (isSignUp ? "Create Account" : "Sign In")
            }
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {isSignUp ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
          </button>
        </div>

        {!isSignUp && (
          <>
            <div className="mt-4">
              <Button
                type="button"
                onClick={handleDefaultAdmin}
                variant="outline"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Use Default Admin"}
              </Button>
            </div>
            
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground font-mono">
                Default credentials:<br />
                Email: admin@codebyadeola.com<br />
                Password: Admin123!
              </p>
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default Auth;
