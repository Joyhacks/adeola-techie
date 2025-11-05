-- Enable RLS on user_roles (idempotent)
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Allow each authenticated user to view their own roles
CREATE POLICY "Users can read their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Bootstrap policy: allow the first authenticated user to become admin
-- Only permits inserting an 'admin' role for oneself, and only if no admin exists yet
CREATE POLICY "First user can become admin"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND role = 'admin'::app_role
  AND NOT EXISTS (
    SELECT 1 FROM public.user_roles ur WHERE ur.role = 'admin'
  )
);
