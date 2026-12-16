DROP POLICY "Anyone can submit contact form" ON public.kaufman_contact_submissions;
REVOKE INSERT ON TABLE public.kaufman_contact_submissions FROM anon, authenticated;
GRANT INSERT ON TABLE public.kaufman_contact_submissions TO service_role;