
-- 1. Allow everyone to view shop photos
CREATE POLICY "Public can view shop photos"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'shop-photos');


-- 2. Allow vendors to upload photos to their own folder
CREATE POLICY "Vendors can upload own shop photos"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'shop-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
);


-- 3. Allow vendors to update their own photos
CREATE POLICY "Vendors can update own shop photos"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'shop-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
)
WITH CHECK (
    bucket_id = 'shop-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
);


-- 4. Allow vendors to delete their own photos
CREATE POLICY "Vendors can delete own shop photos"
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'shop-photos'
    AND (storage.foldername(name))[1] = auth.uid()::text
);
