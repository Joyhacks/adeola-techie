-- Create enum for analytics event types
CREATE TYPE public.analytics_event_type AS ENUM ('view', 'click');

-- Create project_analytics table to track views and clicks
CREATE TABLE public.project_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  event_type analytics_event_type NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  session_id TEXT,
  user_agent TEXT
);

-- Add indexes for better query performance
CREATE INDEX idx_project_analytics_project_id ON public.project_analytics(project_id);
CREATE INDEX idx_project_analytics_event_type ON public.project_analytics(event_type);
CREATE INDEX idx_project_analytics_created_at ON public.project_analytics(created_at DESC);

-- Add view and click count columns to projects table for quick access
ALTER TABLE public.projects
ADD COLUMN view_count INTEGER NOT NULL DEFAULT 0,
ADD COLUMN click_count INTEGER NOT NULL DEFAULT 0;

-- Enable Row Level Security
ALTER TABLE public.project_analytics ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert analytics events (for tracking)
CREATE POLICY "Anyone can insert analytics events"
ON public.project_analytics
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only admins can view analytics
CREATE POLICY "Admins can view analytics"
ON public.project_analytics
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create a function to update project counts
CREATE OR REPLACE FUNCTION public.update_project_counts()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.event_type = 'view' THEN
    UPDATE public.projects
    SET view_count = view_count + 1
    WHERE id = NEW.project_id;
  ELSIF NEW.event_type = 'click' THEN
    UPDATE public.projects
    SET click_count = click_count + 1
    WHERE id = NEW.project_id;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger to automatically update counts
CREATE TRIGGER update_project_counts_trigger
AFTER INSERT ON public.project_analytics
FOR EACH ROW
EXECUTE FUNCTION public.update_project_counts();