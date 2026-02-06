-- Create portfolios table for multi-tenant support
CREATE TABLE public.portfolios (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.portfolios ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Anyone can view active portfolios"
ON public.portfolios
FOR SELECT
USING (true);

CREATE POLICY "Admins can manage portfolios"
ON public.portfolios
FOR ALL
USING (has_role(auth.uid(), 'admin'))
WITH CHECK (has_role(auth.uid(), 'admin'));

-- Add portfolio_id to section_content
ALTER TABLE public.section_content ADD COLUMN portfolio_id UUID REFERENCES public.portfolios(id) ON DELETE CASCADE;

-- Add portfolio_id to site_settings
ALTER TABLE public.site_settings ADD COLUMN portfolio_id UUID REFERENCES public.portfolios(id) ON DELETE CASCADE;

-- Add portfolio_id to projects
ALTER TABLE public.projects ADD COLUMN portfolio_id UUID REFERENCES public.portfolios(id) ON DELETE CASCADE;

-- Create trigger for updated_at
CREATE TRIGGER update_portfolios_updated_at
BEFORE UPDATE ON public.portfolios
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default portfolio
INSERT INTO public.portfolios (slug, name, is_active) VALUES ('default', 'Default Portfolio', true);