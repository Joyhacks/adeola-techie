import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { BlockRenderer } from "@/components/page-builder/BlockRenderer";
import { BlockType, BlockData } from "@/components/page-builder/types";
import { Navigation } from "@/components/Navigation";
import { ScrollProgress } from "@/components/ScrollProgress";
import { FooterSection } from "@/components/FooterSection";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PortfolioProvider } from "@/hooks/usePortfolio";
import { Loader2 } from "lucide-react";

// Fallback sections for when no blocks exist
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";

interface PageBlockRow {
  id: string;
  block_type: string;
  block_data: any;
  display_order: number;
}

const PortfolioPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blocks, setBlocks] = useState<PageBlockRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [portfolioId, setPortfolioId] = useState<string | null>(null);

  useEffect(() => {
    const loadPortfolioBlocks = async () => {
      setLoading(true);
      try {
        // Get portfolio by slug
        const { data: portfolio } = await supabase
          .from("portfolios")
          .select("id")
          .eq("slug", slug || "")
          .maybeSingle();

        if (portfolio) {
          setPortfolioId(portfolio.id);
          const { data: pageBlocks } = await supabase
            .from("page_blocks")
            .select("*")
            .eq("portfolio_id", portfolio.id)
            .eq("page_key", "home")
            .order("display_order", { ascending: true });

          setBlocks(pageBlocks || []);
        }
      } catch (error) {
        console.error("Error loading portfolio blocks:", error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPortfolioBlocks();
    } else {
      setLoading(false);
    }
  }, [slug]);

  const hasBlocks = blocks.length > 0;

  return (
    <PortfolioProvider slug={slug}>
      <div className="min-h-screen bg-background text-foreground">
        <ScrollProgress />
        <Navigation />
        <main>
          {loading ? (
            <div className="flex items-center justify-center min-h-[60vh]">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : hasBlocks ? (
            <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
              {blocks.map((block) => (
                <BlockRenderer
                  key={block.id}
                  type={block.block_type as BlockType}
                  data={block.block_data as BlockData}
                  isEditing={false}
                />
              ))}
            </div>
          ) : (
            <>
              <HeroSection />
              <ServicesSection />
              <WorkSection />
              <AboutSection />
              <ProcessSection />
              <TestimonialsSection />
              <FAQSection />
              <ContactSection />
            </>
          )}
        </main>
        <FooterSection />
        <WhatsAppFloat />
      </div>
    </PortfolioProvider>
  );
};

export default PortfolioPage;
