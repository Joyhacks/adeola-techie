import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Portfolio {
  id: string;
  slug: string;
  name: string;
  is_active: boolean;
}

interface PortfolioContextType {
  currentPortfolio: Portfolio | null;
  portfolioId: string | null;
  loading: boolean;
  setPortfolioBySlug: (slug: string) => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider = ({ children, slug }: { children: ReactNode; slug?: string }) => {
  const [currentPortfolio, setCurrentPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      setPortfolioBySlug(slug);
    } else {
      // Load the active portfolio for the main site
      loadActivePortfolio();
    }
  }, [slug]);

  const loadActivePortfolio = async () => {
    try {
      const { data, error } = await supabase
        .from("portfolios")
        .select("*")
        .eq("is_active", true)
        .single();

      if (error) {
        // If no active portfolio, get the first one
        const { data: firstPortfolio } = await supabase
          .from("portfolios")
          .select("*")
          .order("created_at", { ascending: true })
          .limit(1)
          .single();
        
        if (firstPortfolio) {
          setCurrentPortfolio(firstPortfolio);
        }
      } else {
        setCurrentPortfolio(data);
      }
    } catch (error) {
      console.error("Error loading active portfolio:", error);
    } finally {
      setLoading(false);
    }
  };

  const setPortfolioBySlug = async (portfolioSlug: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("portfolios")
        .select("*")
        .eq("slug", portfolioSlug)
        .single();

      if (error) throw error;
      setCurrentPortfolio(data);
    } catch (error) {
      console.error("Error loading portfolio by slug:", error);
      // Fall back to active portfolio
      await loadActivePortfolio();
    } finally {
      setLoading(false);
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        currentPortfolio,
        portfolioId: currentPortfolio?.id || null,
        loading,
        setPortfolioBySlug,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
