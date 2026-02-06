import { useParams } from "react-router-dom";
import { PortfolioProvider } from "@/hooks/usePortfolio";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { Navigation } from "@/components/Navigation";
import { ScrollProgress } from "@/components/ScrollProgress";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const PortfolioPage = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <PortfolioProvider slug={slug}>
      <div className="min-h-screen bg-background text-foreground">
        <ScrollProgress />
        <Navigation />
        <main>
          <HeroSection />
          <ServicesSection />
          <WorkSection />
          <AboutSection />
          <ProcessSection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <FooterSection />
        <WhatsAppFloat />
      </div>
    </PortfolioProvider>
  );
};

export default PortfolioPage;
