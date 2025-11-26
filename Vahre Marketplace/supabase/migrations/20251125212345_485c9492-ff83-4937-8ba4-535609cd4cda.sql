-- Create vendor_profiles table to store vendor business information
CREATE TABLE IF NOT EXISTS public.vendor_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  service_description TEXT,
  profile_photo_url TEXT,
  country TEXT NOT NULL,
  city TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  is_featured BOOLEAN DEFAULT FALSE,
  is_verified BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  total_reviews INTEGER DEFAULT 0,
  total_bookings INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create service_categories table
CREATE TABLE IF NOT EXISTS public.service_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create services table for vendor service listings
CREATE TABLE IF NOT EXISTS public.services (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_id UUID NOT NULL REFERENCES public.vendor_profiles(user_id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category_id UUID REFERENCES public.service_categories(id),
  price_min DECIMAL(10, 2),
  price_max DECIMAL(10, 2),
  price_type TEXT CHECK (price_type IN ('fixed', 'hourly', 'custom')),
  images TEXT[] DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'approved', 'rejected', 'inactive')),
  views INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create vendor_service_categories junction table (many-to-many)
CREATE TABLE IF NOT EXISTS public.vendor_service_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_id UUID NOT NULL REFERENCES public.vendor_profiles(user_id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES public.service_categories(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(vendor_id, category_id)
);

-- Create hashtags table
CREATE TABLE IF NOT EXISTS public.hashtags (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create service_hashtags junction table
CREATE TABLE IF NOT EXISTS public.service_hashtags (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  service_id UUID NOT NULL REFERENCES public.services(id) ON DELETE CASCADE,
  hashtag_id UUID NOT NULL REFERENCES public.hashtags(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(service_id, hashtag_id)
);

-- Enable Row Level Security
ALTER TABLE public.vendor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hashtags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_hashtags ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendor_profiles
CREATE POLICY "Anyone can view verified vendor profiles"
  ON public.vendor_profiles FOR SELECT
  USING (is_verified = TRUE);

CREATE POLICY "Vendors can view their own profile"
  ON public.vendor_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Vendors can insert their own profile"
  ON public.vendor_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Vendors can update their own profile"
  ON public.vendor_profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all vendor profiles"
  ON public.vendor_profiles FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for service_categories
CREATE POLICY "Anyone can view active categories"
  ON public.service_categories FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Admins can manage categories"
  ON public.service_categories FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for services
CREATE POLICY "Anyone can view approved services"
  ON public.services FOR SELECT
  USING (status = 'approved');

CREATE POLICY "Vendors can view their own services"
  ON public.services FOR SELECT
  USING (auth.uid() = vendor_id);

CREATE POLICY "Vendors can create their own services"
  ON public.services FOR INSERT
  WITH CHECK (auth.uid() = vendor_id);

CREATE POLICY "Vendors can update their own services"
  ON public.services FOR UPDATE
  USING (auth.uid() = vendor_id);

CREATE POLICY "Vendors can delete their own services"
  ON public.services FOR DELETE
  USING (auth.uid() = vendor_id);

CREATE POLICY "Admins can manage all services"
  ON public.services FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for vendor_service_categories
CREATE POLICY "Anyone can view vendor categories"
  ON public.vendor_service_categories FOR SELECT
  USING (TRUE);

CREATE POLICY "Vendors can manage their own categories"
  ON public.vendor_service_categories FOR ALL
  USING (auth.uid() = vendor_id);

CREATE POLICY "Admins can manage all vendor categories"
  ON public.vendor_service_categories FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for hashtags
CREATE POLICY "Anyone can view hashtags"
  ON public.hashtags FOR SELECT
  USING (TRUE);

CREATE POLICY "Anyone can insert hashtags"
  ON public.hashtags FOR INSERT
  WITH CHECK (TRUE);

-- RLS Policies for service_hashtags
CREATE POLICY "Anyone can view service hashtags"
  ON public.service_hashtags FOR SELECT
  USING (TRUE);

CREATE POLICY "Vendors can manage their service hashtags"
  ON public.service_hashtags FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.services
      WHERE services.id = service_hashtags.service_id
      AND services.vendor_id = auth.uid()
    )
  );

-- Create indexes for better performance
CREATE INDEX idx_vendor_profiles_user_id ON public.vendor_profiles(user_id);
CREATE INDEX idx_vendor_profiles_country ON public.vendor_profiles(country);
CREATE INDEX idx_vendor_profiles_city ON public.vendor_profiles(city);
CREATE INDEX idx_vendor_profiles_is_featured ON public.vendor_profiles(is_featured);
CREATE INDEX idx_vendor_profiles_is_verified ON public.vendor_profiles(is_verified);
CREATE INDEX idx_services_vendor_id ON public.services(vendor_id);
CREATE INDEX idx_services_category_id ON public.services(category_id);
CREATE INDEX idx_services_status ON public.services(status);
CREATE INDEX idx_services_is_featured ON public.services(is_featured);
CREATE INDEX idx_hashtags_name ON public.hashtags(name);
CREATE INDEX idx_hashtags_usage_count ON public.hashtags(usage_count DESC);

-- Create trigger for updated_at on vendor_profiles
CREATE TRIGGER update_vendor_profiles_updated_at
  BEFORE UPDATE ON public.vendor_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create trigger for updated_at on services
CREATE TRIGGER update_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default service categories
INSERT INTO public.service_categories (name, slug, description) VALUES
  ('Weddings', 'weddings', 'Wedding planning and services'),
  ('Events', 'events', 'Event planning and coordination'),
  ('Home Services', 'home-services', 'Home improvement and maintenance'),
  ('Creative Services', 'creative-services', 'Design, photography, and creative work'),
  ('Catering', 'catering', 'Food and beverage services'),
  ('Entertainment', 'entertainment', 'Music, DJ, and entertainment services'),
  ('Decor', 'decor', 'Event and home decoration'),
  ('Photography', 'photography', 'Professional photography services'),
  ('Videography', 'videography', 'Professional videography services'),
  ('Beauty & Wellness', 'beauty-wellness', 'Makeup, hair, and wellness services')
ON CONFLICT (slug) DO NOTHING;