-- Create a table for managing section content
CREATE TABLE public.section_content (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  section_key text NOT NULL UNIQUE,
  content jsonb NOT NULL DEFAULT '{}',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.section_content ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view section content" 
ON public.section_content 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can insert section content" 
ON public.section_content 
FOR INSERT 
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update section content" 
ON public.section_content 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete section content" 
ON public.section_content 
FOR DELETE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_section_content_updated_at
BEFORE UPDATE ON public.section_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default content for each section
INSERT INTO public.section_content (section_key, content) VALUES
('hero', '{
  "headline": "Creative Developer & Designer",
  "subtitle": "I build beautiful, functional digital experiences that help businesses grow and succeed online.",
  "ctaText": "View My Work",
  "ctaLink": "#work"
}'::jsonb),
('stats', '{
  "yearsExperience": "5+",
  "projectsCompleted": "50+",
  "happyClients": "30+"
}'::jsonb),
('services', '{
  "items": [
    {"title": "Web Development", "description": "Custom websites built with modern technologies", "icon": "Code"},
    {"title": "UI/UX Design", "description": "Beautiful, user-centered interface designs", "icon": "Palette"},
    {"title": "Mobile Apps", "description": "Cross-platform mobile app development", "icon": "Smartphone"},
    {"title": "E-commerce", "description": "Online stores and payment integrations", "icon": "ShoppingCart"},
    {"title": "Branding", "description": "Logo design and brand identity", "icon": "Sparkles"},
    {"title": "Consulting", "description": "Technical consulting and strategy", "icon": "MessageSquare"}
  ]
}'::jsonb),
('process', '{
  "steps": [
    {"title": "Discovery", "description": "Understanding your goals and requirements"},
    {"title": "Design", "description": "Creating wireframes and visual designs"},
    {"title": "Development", "description": "Building your project with clean code"},
    {"title": "Launch", "description": "Testing, deployment, and ongoing support"}
  ]
}'::jsonb),
('faq', '{
  "items": [
    {"question": "What services do you offer?", "answer": "I offer web development, UI/UX design, mobile app development, e-commerce solutions, and consulting services."},
    {"question": "How long does a typical project take?", "answer": "Project timelines vary based on complexity. A simple website takes 2-4 weeks, while complex applications may take 2-3 months."},
    {"question": "What is your pricing model?", "answer": "I offer both fixed-price and hourly rates depending on project requirements. Contact me for a custom quote."},
    {"question": "Do you offer ongoing support?", "answer": "Yes, I provide maintenance and support packages for all completed projects."}
  ]
}'::jsonb);