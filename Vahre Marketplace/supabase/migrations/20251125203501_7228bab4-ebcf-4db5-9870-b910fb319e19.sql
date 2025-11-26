-- Create storage bucket for KYC documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('kyc-documents', 'kyc-documents', false);

-- Create KYC documents table
CREATE TABLE public.vendor_kyc_documents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  country TEXT NOT NULL,
  account_type TEXT NOT NULL,
  identity_type TEXT NOT NULL,
  document_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE public.vendor_kyc_documents ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendor_kyc_documents
CREATE POLICY "Vendors can view their own KYC documents"
ON public.vendor_kyc_documents
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Vendors can insert their own KYC documents"
ON public.vendor_kyc_documents
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Vendors can update their own KYC documents"
ON public.vendor_kyc_documents
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all KYC documents"
ON public.vendor_kyc_documents
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update all KYC documents"
ON public.vendor_kyc_documents
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Storage policies for kyc-documents bucket
CREATE POLICY "Vendors can upload their own KYC documents"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'kyc-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Vendors can view their own KYC documents"
ON storage.objects
FOR SELECT
USING (
  bucket_id = 'kyc-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Admins can view all KYC documents"
ON storage.objects
FOR SELECT
USING (
  bucket_id = 'kyc-documents' AND
  has_role(auth.uid(), 'admin'::app_role)
);

-- Trigger for updating timestamp
CREATE TRIGGER update_vendor_kyc_documents_updated_at
BEFORE UPDATE ON public.vendor_kyc_documents
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();