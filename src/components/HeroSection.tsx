import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface ProfileData {
  headshot_url: string | null;
  profile_name: string;
  profile_title: string;
  social_github: string | null;
  social_linkedin: string | null;
  social_twitter: string | null;
  social_instagram: string | null;
}

const defaultProfile: ProfileData = {
  headshot_url: null,
  profile_name: "Ilori Adeola Joy",
  profile_title: "Full-Stack Developer & Designer",
  social_github: null,
  social_linkedin: null,
  social_twitter: null,
  social_instagram: null,
};

export const HeroSection = () => {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key, value");
      if (data) {
        const settings: Partial<ProfileData> = {};
        data.forEach((item) => {
          settings[item.key as keyof ProfileData] = item.value;
        });
        setProfile({ ...defaultProfile, ...settings });
      }
    };
    fetchProfile();
  }, []);

  const socialLinks = [
    { url: profile.social_github, icon: Github, label: "GitHub" },
    { url: profile.social_linkedin, icon: Linkedin, label: "LinkedIn" },
    { url: profile.social_twitter, icon: Twitter, label: "Twitter" },
    { url: profile.social_instagram, icon: Instagram, label: "Instagram" },
  ].filter(link => link.url);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center px-4 sm:px-6 pt-24 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-[380px_1fr] gap-12 lg:gap-16 items-center">
          
          {/* Left: Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="profile-card-glow rounded-3xl bg-card/60 backdrop-blur-sm border border-border/50 p-8 flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="w-48 h-56 rounded-2xl overflow-hidden mb-6 bg-secondary">
                {profile.headshot_url ? (
                  <img
                    src={profile.headshot_url}
                    alt={profile.profile_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                    <span className="text-5xl font-bold text-primary">
                      {profile.profile_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                )}
              </div>

              {/* Name & Title */}
              <h2 className="text-xl font-bold mb-1">{profile.profile_name}</h2>
              <p className="text-sm text-muted-foreground mb-1">{profile.profile_title}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
                <MapPin className="w-3 h-3" />
                <span>Nigeria</span>
              </div>

              {/* Social Icons */}
              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3 mb-6">
                  {socialLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-secondary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      aria-label={link.label}
                    >
                      <link.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}

              {/* CTA */}
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full rounded-xl bg-primary hover:bg-primary/90"
              >
                Let's Talk
              </Button>
            </div>
          </motion.div>

          {/* Right: Headline + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-sm font-medium text-emerald-500">Open for Projects</span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">
              Transforming Your Ideas into{" "}
              <span className="gradient-text">Reality</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Passionate about creating intuitive and engaging user experiences. 
              Specialize in transforming ideas into beautifully crafted products.
            </p>

            {/* Stats */}
            <div className="flex gap-10 pt-2">
              <div>
                <div className="text-4xl sm:text-5xl font-bold text-foreground">+5</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Years of<br />Experience
                </div>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-bold text-foreground">+50</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Projects<br />Completed
                </div>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-bold text-foreground">+30</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Worldwide<br />Clients
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="rounded-xl bg-primary hover:bg-primary/90 px-8 shadow-lg shadow-primary/20"
              >
                Let's Talk
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollToSection("work")}
                className="group rounded-xl"
              >
                My Work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
