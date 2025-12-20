import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Coffee, Rocket, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const highlights = [
  { icon: Calendar, label: "5+ Years Experience" },
  { icon: Rocket, label: "50+ Projects Delivered" },
  { icon: Coffee, label: "Always Learning" },
  { icon: MapPin, label: "Nigeria" }
];

const skills = [
  "React", "TypeScript", "Node.js", "Python",
  "UI/UX Design", "Figma", "PostgreSQL", "AWS"
];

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

export const AboutSection = () => {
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

  return (
    <section id="about" className="py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto lg:mx-0 relative">
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 transform rotate-3" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 transform -rotate-3" />
              
              {/* Profile image */}
              <div className="relative rounded-2xl bg-card border border-border overflow-hidden aspect-square flex items-center justify-center">
                {profile.headshot_url ? (
                  <img
                    src={profile.headshot_url}
                    alt={profile.profile_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent mb-6 flex items-center justify-center">
                      <span className="text-5xl font-bold text-primary-foreground">
                        {profile.profile_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold gradient-text">{profile.profile_name}</h3>
                    <p className="text-muted-foreground">{profile.profile_title}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Floating highlights */}
            <div className="hidden lg:flex flex-wrap gap-3 mt-6 justify-center lg:justify-start">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border/50"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Turning Ideas Into <span className="gradient-text">Digital Reality</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Hi, I'm <span className="text-foreground font-semibold">{profile.profile_name}</span> — {profile.profile_bio}
              </p>
              <p>
                My journey in tech started with a curiosity for how things work and evolved into a deep love 
                for creating elegant solutions to complex problems. I believe great software isn't just about 
                code — it's about understanding people and building products that genuinely help them.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, or mentoring aspiring developers. I'm always excited to take on new challenges and 
                bring fresh ideas to life.
              </p>
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="flex gap-3">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary hover:bg-primary/10 hover:text-primary transition-colors"
                    aria-label={link.label}
                  >
                    <link.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            )}

            {/* Skills */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
              >
                Get in Touch
              </a>
              <a
                href="/Ilori_Adeola_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-border rounded-full font-medium hover:bg-secondary transition-colors"
              >
                Download CV
              </a>
            </div>

            {/* Mobile highlights */}
            <div className="flex lg:hidden flex-wrap gap-3 pt-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-1.5 bg-card/80 backdrop-blur-sm rounded-full border border-border/50 text-sm"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
