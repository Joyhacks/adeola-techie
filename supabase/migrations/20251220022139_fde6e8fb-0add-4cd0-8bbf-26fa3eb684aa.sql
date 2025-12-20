-- Add gallery_images column to store multiple images per project
ALTER TABLE public.projects 
ADD COLUMN gallery_images TEXT[] DEFAULT '{}';

-- Add a comment describing the column
COMMENT ON COLUMN public.projects.gallery_images IS 'Array of image URLs for project gallery';