-- Add ID number field to vendor_kyc_documents table
ALTER TABLE public.vendor_kyc_documents
ADD COLUMN id_number TEXT NOT NULL DEFAULT '';