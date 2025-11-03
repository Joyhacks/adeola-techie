import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  const scrollToWork = () => {
    const workSection = document.getElementById("work");
    workSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center px-4 pt-32 pb-20">
      <div className="max-w-5xl mx-auto w-full">
        <div className="space-y-6 max-w-3xl">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-balance">
            Ilori Adeola Joy
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-balance max-w-2xl">
            Designer and developer focused on building digital products that solve real problems.
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            <Button
              onClick={scrollToWork}
              size="lg"
              className="h-12 px-6 bg-foreground text-background hover:bg-foreground/90"
            >
              View work
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="h-12 px-6 border-border hover:bg-accent"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                contactSection?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
