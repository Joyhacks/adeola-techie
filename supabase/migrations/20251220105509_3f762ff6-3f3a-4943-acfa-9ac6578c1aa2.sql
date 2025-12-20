-- Add new case study fields to projects table
ALTER TABLE public.projects 
ADD COLUMN IF NOT EXISTS problem_statement text,
ADD COLUMN IF NOT EXISTS solution_approach text,
ADD COLUMN IF NOT EXISTS key_features text[];