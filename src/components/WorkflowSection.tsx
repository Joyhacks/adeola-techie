import { Users, Target, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

const principles = [
  {
    icon: Users,
    title: "User Empathy",
    description: "Understanding user needs is the foundation of every great design.",
  },
  {
    icon: Target,
    title: "Purpose-Driven",
    description: "Every project begins with clear goals and measurable impact.",
  },
  {
    icon: Palette,
    title: "Design Precision",
    description: "Attention to detail transforms good designs into exceptional experiences.",
  },
];

export const WorkflowSection = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Workflow & Philosophy</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My workflow blends user empathy with design precision — every project 
            begins with purpose and ends with measurable impact.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-8 text-center hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <principle.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20 rounded-2xl p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Want to know more?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can work together to bring your ideas to life.
          </p>
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90"
          >
            Get in Touch →
          </Button>
        </div>
      </div>
    </section>
  );
};
