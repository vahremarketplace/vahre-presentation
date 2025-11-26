-- Create storage bucket for vendor profile photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('vendor-photos', 'vendor-photos', true);

-- Policy: Vendors can upload their own photos
CREATE POLICY "Vendors can upload their own photos"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'vendor-photos' 
  AND auth.uid()::text = (storage.foldername(name))[1]
  AND has_role(auth.uid(), 'vendor'::app_role)
);

-- Policy: Anyone can view vendor photos (public bucket)
CREATE POLICY "Anyone can view vendor photos"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'vendor-photos');

-- Policy: Vendors can update their own photos
CREATE POLICY "Vendors can update their own photos"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'vendor-photos' 
  AND auth.uid()::text = (storage.foldername(name))[1]
  AND has_role(auth.uid(), 'vendor'::app_role)
);

-- Policy: Vendors can delete their own photos
CREATE POLICY "Vendors can delete their own photos"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'vendor-photos' 
  AND auth.uid()::text = (storage.foldername(name))[1]
  AND has_role(auth.uid(), 'vendor'::app_role)
);