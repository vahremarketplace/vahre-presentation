
-- Temporarily drop the foreign key constraint if it exists
ALTER TABLE vendor_profiles DROP CONSTRAINT IF EXISTS vendor_profiles_user_id_fkey;

-- Insert 10 dummy verified vendor profiles
INSERT INTO vendor_profiles (
  user_id,
  business_name,
  country,
  city,
  service_description,
  is_verified,
  is_featured,
  rating,
  total_reviews,
  total_bookings
) VALUES
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
    'Elegant Events by Sarah',
    'Nigeria',
    'Lagos',
    'Premium event planning and coordination services for weddings, corporate events, and private celebrations. We bring your vision to life with meticulous attention to detail.',
    true,
    true,
    4.8,
    127,
    89
  ),
  (
    'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e',
    'Royal Catering Services',
    'Nigeria',
    'Abuja',
    'Exquisite culinary experiences for all occasions. Specializing in Nigerian and continental cuisine with professional service staff.',
    true,
    true,
    4.9,
    203,
    156
  ),
  (
    'c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f',
    'Picture Perfect Photography',
    'United States',
    'New York',
    'Award-winning wedding and portrait photography. We capture authentic moments and create timeless memories that you will treasure forever.',
    true,
    false,
    4.7,
    98,
    72
  ),
  (
    'd4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a',
    'Bloom & Petals Florist',
    'Nigeria',
    'Lagos',
    'Creating stunning floral arrangements for weddings, events, and special occasions. Fresh flowers sourced daily for the finest quality.',
    true,
    true,
    4.6,
    145,
    112
  ),
  (
    'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b',
    'Sound & Lights Productions',
    'United Kingdom',
    'London',
    'Professional audio, lighting, and stage setup for events of all sizes. State-of-the-art equipment and experienced technicians.',
    true,
    false,
    4.5,
    76,
    58
  ),
  (
    'f6a7b8c9-d0e1-4f2a-3b4c-5d6e7f8a9b0c',
    'Luxe Bridal Boutique',
    'Nigeria',
    'Port Harcourt',
    'Designer wedding dresses and bridal accessories. Personalized styling consultations and custom alterations to ensure the perfect fit.',
    true,
    false,
    4.9,
    189,
    143
  ),
  (
    'a7b8c9d0-e1f2-4a3b-4c5d-6e7f8a9b0c1d',
    'Groove Masters DJ Services',
    'Nigeria',
    'Abuja',
    'Professional DJ and MC services keeping your guests entertained all night. Extensive music library covering all genres and eras.',
    true,
    false,
    4.4,
    92,
    71
  ),
  (
    'b8c9d0e1-f2a3-4b4c-5d6e-7f8a9b0c1d2e',
    'Divine Decor & Design',
    'United States',
    'Los Angeles',
    'Transform any space into a breathtaking venue. Specializing in luxury event decor, draping, centerpieces, and complete venue styling.',
    true,
    true,
    4.8,
    167,
    128
  ),
  (
    'c9d0e1f2-a3b4-4c5d-6e7f-8a9b0c1d2e3f',
    'Sweet Moments Bakery',
    'Nigeria',
    'Lagos',
    'Custom cakes and desserts for weddings and celebrations. Beautiful designs that taste as amazing as they look.',
    true,
    false,
    4.7,
    213,
    187
  ),
  (
    'd0e1f2a3-b4c5-4d6e-7f8a-9b0c1d2e3f4a',
    'Elite Transportation Services',
    'Nigeria',
    'Lagos',
    'Luxury vehicle rentals for weddings and special events. Fleet includes classic cars, limousines, and modern luxury vehicles.',
    true,
    false,
    4.6,
    134,
    96
  );
