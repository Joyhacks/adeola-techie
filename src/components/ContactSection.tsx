import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Message sent successfully");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-32 px-4 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold mb-20 tracking-tight">
          Get in touch
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Available for select freelance projects. Let's discuss how we can work together.
            </p>
            
            <div className="space-y-4 text-muted-foreground">
              <div>
                <a href="mailto:hello@iloriadeolajoy.com" className="hover:text-foreground transition-colors">
                  hello@iloriadeolajoy.com
                </a>
              </div>
              <div>
                <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
              </div>
              <div>
                <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12 bg-card border-border"
              />
            </div>
            
            <div>
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-12 bg-card border-border"
              />
            </div>
            
            <div>
              <Textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={6}
                className="bg-card border-border resize-none"
              />
            </div>
            
            <Button
              type="submit"
              className="h-12 px-6 bg-foreground text-background hover:bg-foreground/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
