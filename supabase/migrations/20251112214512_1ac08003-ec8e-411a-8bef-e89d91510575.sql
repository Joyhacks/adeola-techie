-- Add new columns to projects table for enhanced functionality
ALTER TABLE projects
ADD COLUMN category text,
ADD COLUMN completion_date date,
ADD COLUMN duration text,
ADD COLUMN team_size integer,
ADD COLUMN client text,
ADD COLUMN challenges text,
ADD COLUMN results text[],
ADD COLUMN github_url text;