import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8">
          About <span className="gradient-text">Ilori Adeola</span>
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto mb-8">
          Hi, I'm <span className="text-foreground font-semibold">Ilori Adeola Joy</span>, a passionate full-stack developer 
          and designer dedicated to creating digital experiences that are not only visually stunning but also intuitive and 
          purpose-driven. With years of experience in UI/UX design, I bring together creativity, strategy, and user empathy 
          to deliver solutions that truly make a difference.
        </p>

        <Button
          variant="default"
          size="lg"
          asChild
          className="mt-4"
        >
          <a href="/Ilori_Adeola_Resume.pdf" download="Ilori_Adeola_Resume.pdf">
            <Download className="mr-2 w-4 h-4" />
            Download My Resume
          </a>
        </Button>
      </div>
    </section>
  );
};
