
-- Allow customers and vendors to read shop profiles
GRANT SELECT ON TABLE public.vendor_profiles
TO anon, authenticated;

-- Allow authenticated vendors to create profiles
GRANT INSERT ON TABLE public.vendor_profiles
TO authenticated;

-- Allow authenticated vendors to update profiles
GRANT UPDATE ON TABLE public.vendor_profiles
TO authenticated;
