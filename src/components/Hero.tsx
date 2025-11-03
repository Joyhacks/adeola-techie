import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export const Hero = () => {
  const scrollToUniverse = () => {
    const universeSection = document.getElementById("universe");
    universeSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Cosmic glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 text-center max-w-5xl mx-auto animate-fade-in">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient animate-glow-pulse">
            Welcome to Ilori Adeola Joy's
            <br />
            Creative Universe
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            Website Designer • Developer • Automation Expert
          </p>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Wix Expert • UI/UX Designer
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <Button
            onClick={scrollToUniverse}
            size="lg"
            className="group relative px-8 py-6 text-lg font-semibold bg-primary/80 hover:bg-primary backdrop-blur-sm border border-primary/50 glow-purple transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Enter Universe</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300" />
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-6 text-lg font-semibold glass-panel border-primary/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get in Touch
          </Button>
        </div>

        <div className="mt-16 animate-bounce">
          <ArrowDown className="mx-auto w-8 h-8 text-primary animate-glow-pulse" />
        </div>
      </div>
    </section>
  );
};
