
-- VENDORA VENDOR PROFILES TABLE

CREATE TABLE public.vendor_profiles (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    owner_id UUID NOT NULL
        REFERENCES auth.users(id) ON DELETE CASCADE,

    shop_name TEXT NOT NULL,

    shop_type TEXT NOT NULL DEFAULT 'Vegetable Shop',

    shop_address TEXT NOT NULL,

    latitude DOUBLE PRECISION,

    longitude DOUBLE PRECISION,

    shop_photo_url TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

-- ENABLE DATABASE SECURITY

ALTER TABLE public.vendor_profiles
ENABLE ROW LEVEL SECURITY;

-- CUSTOMERS CAN VIEW SHOP PROFILES

CREATE POLICY "Public can view vendor profiles"
ON public.vendor_profiles
FOR SELECT
USING (true);

-- VENDORS CAN CREATE THEIR OWN PROFILE

CREATE POLICY "Vendors can insert own profile"
ON public.vendor_profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = owner_id);

-- VENDORS CAN UPDATE THEIR OWN PROFILE

CREATE POLICY "Vendors can update own profile"
ON public.vendor_profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = owner_id)
WITH CHECK (auth.uid() = owner_id);
