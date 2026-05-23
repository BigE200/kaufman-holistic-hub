-- Create a non-exposed schema for internal helpers
CREATE SCHEMA IF NOT EXISTS private;

-- Recreate has_role in the private schema (SECURITY DEFINER kept; required to read user_roles bypassing RLS)
CREATE OR REPLACE FUNCTION private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Lock down execute privileges: only authenticated callers need it (all policies using it apply to {authenticated})
REVOKE ALL ON FUNCTION private.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.has_role(uuid, public.app_role) TO authenticated;
-- Schema usage: do not expose to anon
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA private TO authenticated;

-- Recreate RLS policies to reference private.has_role
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
CREATE POLICY "Admins can view all roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (private.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins can view contact submissions" ON public.kaufman_contact_submissions;
CREATE POLICY "Admins can view contact submissions"
ON public.kaufman_contact_submissions
FOR SELECT
TO authenticated
USING (private.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins can update contact submissions" ON public.kaufman_contact_submissions;
CREATE POLICY "Admins can update contact submissions"
ON public.kaufman_contact_submissions
FOR UPDATE
TO authenticated
USING (private.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins can delete contact submissions" ON public.kaufman_contact_submissions;
CREATE POLICY "Admins can delete contact submissions"
ON public.kaufman_contact_submissions
FOR DELETE
TO authenticated
USING (private.has_role(auth.uid(), 'admin'::public.app_role));

-- Drop the now-unused public.has_role to remove the exposed API surface
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);