import { StarfieldBackground } from "@/components/StarfieldBackground";
import { Hero } from "@/components/Hero";
import { DesignPlanet } from "@/components/DesignPlanet";
import { AutomationPlanet } from "@/components/AutomationPlanet";
import { DevelopmentPlanet } from "@/components/DevelopmentPlanet";
import { WixPlanet } from "@/components/WixPlanet";
import { AboutContact } from "@/components/AboutContact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <StarfieldBackground />
      
      <main className="relative z-10">
        <Hero />
        
        <section id="universe" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
                Explore My Universe
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Each planet represents a dimension of my expertise. Click to discover the worlds I create.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <DesignPlanet />
              <AutomationPlanet />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <DevelopmentPlanet />
              <WixPlanet />
            </div>
          </div>
        </section>

        <AboutContact />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
