import { User, Mail, Linkedin, Github, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

export const AboutContact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.", {
      description: "Thanks for reaching out to my universe!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* About Card */}
          <div className="glass-panel rounded-2xl p-8 animate-slide-in-left">
            <div className="text-secondary mb-6">
              <User className="w-16 h-16 animate-glow-pulse" />
            </div>
            
            <h2 className="text-4xl font-bold mb-6 text-gradient">
              About the Creator
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                I am <span className="text-foreground font-semibold">Ilori Adeola Joy</span> — a creator who builds systems that think and designs that move.
              </p>
              
              <p>
                With expertise spanning web design, development, and automation, I transform ideas into digital experiences that are both beautiful and intelligent.
              </p>
              
              <p>
                From crafting intuitive UI/UX designs to building complex automation workflows, I bring a holistic approach to every project.
              </p>
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                className="glass-panel border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 glow-purple"
              >
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="glass-panel border-secondary/30 hover:border-secondary hover:bg-secondary/10 transition-all duration-300 glow-cyan"
              >
                <Github className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="glass-panel border-accent/30 hover:border-accent hover:bg-accent/10 transition-all duration-300 glow-pink"
              >
                <Globe className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel rounded-2xl p-8 animate-slide-in-right">
            <div className="text-accent mb-6">
              <Mail className="w-16 h-16 animate-glow-pulse" />
            </div>
            
            <h2 className="text-4xl font-bold mb-6 text-gradient">
              Get in Touch
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="glass-panel border-primary/30 focus:border-primary bg-background/50 placeholder:text-muted-foreground/50"
                />
              </div>
              
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="glass-panel border-primary/30 focus:border-primary bg-background/50 placeholder:text-muted-foreground/50"
                />
              </div>
              
              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="glass-panel border-primary/30 focus:border-primary bg-background/50 placeholder:text-muted-foreground/50 resize-none"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-primary/80 hover:bg-primary glow-purple transition-all duration-300 hover:scale-105"
                size="lg"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
