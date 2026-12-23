-- Inquiry writes go through the server with the service role.
-- The browser publishable key must not insert rows directly.
DROP POLICY IF EXISTS "Anyone can submit inquiry" ON public.inquiries;
REVOKE INSERT ON public.inquiries FROM anon, authenticated;
