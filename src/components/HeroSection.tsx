import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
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

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section ref={sectionRef} className="min-h-[calc(100vh-4rem)] flex items-center px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16 relative overflow-hidden">
      {/* Parallax background glow */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>
      <motion.div style={{ y: contentY, opacity }} className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr] gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* Compact mobile profile — visible below lg */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex lg:hidden items-center gap-3 mb-2"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary flex-shrink-0">
              {profile.headshot_url ? (
                <img src={profile.headshot_url} alt={profile.profile_name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                  <span className="text-sm font-bold text-primary">
                    {profile.profile_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
              )}
            </div>
            <div>
              <p className="font-semibold text-sm">{profile.profile_name}</p>
              <p className="text-xs text-muted-foreground">{profile.profile_title}</p>
            </div>
          </motion.div>

          {/* Profile Card — hidden on mobile, shown on lg+ */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="hidden lg:block w-full"
          >
            <div className="profile-card-glow rounded-3xl bg-card/60 backdrop-blur-sm border border-border/50 p-6 xl:p-8 flex flex-col items-center text-center">
              <div className="w-40 h-48 xl:w-48 xl:h-56 rounded-2xl overflow-hidden mb-5 bg-secondary">
                {profile.headshot_url ? (
                  <img
                    src={profile.headshot_url}
                    alt={profile.profile_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                    <span className="text-4xl xl:text-5xl font-bold text-primary">
                      {profile.profile_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                )}
              </div>

              <h2 className="text-lg xl:text-xl font-bold mb-1">{profile.profile_name}</h2>
              <p className="text-sm text-muted-foreground mb-1">{profile.profile_title}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-5">
                <MapPin className="w-3 h-3" />
                <span>Nigeria</span>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3 mb-5">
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-sm font-medium text-primary">Open for Projects</span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">
              Transforming Your Ideas into{" "}
              <span className="gradient-text">Reality</span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mx-auto lg:mx-0">
              Passionate about creating intuitive and engaging user experiences. 
              Specialize in transforming ideas into beautifully crafted products.
            </p>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 md:gap-10 pt-2">
              {[
                { value: "+5", label: ["Years of", "Experience"] },
                { value: "+50", label: ["Projects", "Completed"] },
                { value: "+30", label: ["Worldwide", "Clients"] },
              ].map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    {stat.label[0]}<br />{stat.label[1]}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 sm:gap-4 pt-2">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="w-full sm:w-auto rounded-xl bg-primary hover:bg-primary/90 px-8 shadow-lg shadow-primary/20"
              >
                Let's Talk
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollToSection("work")}
                className="group rounded-xl w-full sm:w-auto"
              >
                My Work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
