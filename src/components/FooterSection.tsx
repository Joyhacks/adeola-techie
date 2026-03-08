import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, Instagram, Mail, MapPin, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

interface SocialLinks {
  github: string | null;
  linkedin: string | null;
  twitter: string | null;
  instagram: string | null;
}

export const FooterSection = () => {
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({ github: null, linkedin: null, twitter: null, instagram: null });

  useEffect(() => {
    const fetchSocialLinks = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key, value")
        .in("key", ["social_github", "social_linkedin", "social_twitter", "social_instagram"]);
      if (data) {
        const links: SocialLinks = { github: null, linkedin: null, twitter: null, instagram: null };
        data.forEach((item) => {
          if (item.key === "social_github") links.github = item.value;
          if (item.key === "social_linkedin") links.linkedin = item.value;
          if (item.key === "social_twitter") links.twitter = item.value;
          if (item.key === "social_instagram") links.instagram = item.value;
        });
        setSocialLinks(links);
      }
    };
    fetchSocialLinks();
  }, []);

  const socialIcons = [
    { icon: Github, url: socialLinks.github, label: "GitHub" },
    { icon: Linkedin, url: socialLinks.linkedin, label: "LinkedIn" },
    { icon: Twitter, url: socialLinks.twitter, label: "Twitter" },
    { icon: Instagram, url: socialLinks.instagram, label: "Instagram" },
  ].filter((item) => item.url);

  return (
    <footer className="relative border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/favicon.png" alt="Ilori Adeola Joy" className="w-8 h-8 rounded-full" />
              <span className="text-lg font-semibold">Ilori Adeola Joy</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
              Full-stack developer and designer crafting exceptional digital experiences.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>Lagos, Nigeria</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <a href="mailto:adeolajoyilori@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-3">
              <Mail className="w-4 h-4 flex-shrink-0" />
              <span className="break-all">adeolajoyilori@gmail.com</span>
            </a>
            {socialIcons.length > 0 && (
              <div className="flex items-center gap-2 mt-4">
                {socialIcons.map((item, i) => (
                  <a
                    key={i}
                    href={item.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-secondary hover:bg-primary/10 hover:text-primary transition-colors"
                    aria-label={item.label}
                  >
                    <item.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
              © {new Date().getFullYear()} Ilori Adeola Joy. All rights reserved.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-muted-foreground hover:text-primary text-xs sm:text-sm"
            >
              Back to Top
              <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};
