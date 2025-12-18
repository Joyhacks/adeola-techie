-- Drop the insecure "First user can become admin" policy
DROP POLICY IF EXISTS "First user can become admin" ON public.user_roles;

-- Create a more secure admin management policy
-- Only existing admins can add new admins
CREATE POLICY "Admins can manage user roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));