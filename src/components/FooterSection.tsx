import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Instagram, Mail, MapPin, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

const services = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "Automation",
  "Consulting",
];

interface SocialLinks {
  github: string | null;
  linkedin: string | null;
  twitter: string | null;
  instagram: string | null;
}

export const FooterSection = () => {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({
    github: null,
    linkedin: null,
    twitter: null,
    instagram: null,
  });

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

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribing(true);
    // Simulate subscription (you can integrate with a real newsletter service)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Thanks for subscribing! You'll hear from me soon.");
    setEmail("");
    setSubscribing(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialIcons = [
    { icon: Github, url: socialLinks.github, label: "GitHub" },
    { icon: Linkedin, url: socialLinks.linkedin, label: "LinkedIn" },
    { icon: Twitter, url: socialLinks.twitter, label: "Twitter" },
    { icon: Instagram, url: socialLinks.instagram, label: "Instagram" },
  ].filter((item) => item.url);

  return (
    <footer className="relative bg-card border-t border-border">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/favicon.png" alt="Ilori Adeola Joy" className="w-10 h-10 rounded-full" />
              <span className="text-lg font-semibold">Ilori Adeola Joy</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6">
              Full-stack developer and designer crafting exceptional digital experiences.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <MapPin className="w-4 h-4" />
              <span>Lagos, Nigeria</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4" />
              <a href="mailto:hello@iloriadeola.com" className="hover:text-primary transition-colors">
                hello@iloriadeola.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-muted-foreground">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Stay Updated</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get notified about new projects and tech insights.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background"
              />
              <Button type="submit" className="w-full" disabled={subscribing}>
                {subscribing ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ilori Adeola Joy. All rights reserved.
            </p>

            {/* Social Icons */}
            {socialIcons.length > 0 && (
              <div className="flex items-center gap-3">
                {socialIcons.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-full bg-secondary hover:bg-primary/10 hover:text-primary transition-colors"
                    aria-label={item.label}
                  >
                    <item.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            )}

            {/* Back to Top */}
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-primary"
            >
              Back to Top
              <ArrowUp className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};
