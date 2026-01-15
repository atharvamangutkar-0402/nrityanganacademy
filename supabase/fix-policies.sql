-- ============================================
-- Supabase Fix Script
-- Run this in Supabase SQL Editor to fix all permission issues
-- ============================================

-- Step 1: Enable Row Level Security on all tables
ALTER TABLE teacher_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Step 2: Drop existing policies (if any) to avoid conflicts
DROP POLICY IF EXISTS "Public read teacher_profile" ON teacher_profile;
DROP POLICY IF EXISTS "Public read classes" ON classes;
DROP POLICY IF EXISTS "Public read gallery" ON gallery;
DROP POLICY IF EXISTS "Public read reviews" ON reviews;
DROP POLICY IF EXISTS "Public insert reviews" ON reviews;
DROP POLICY IF EXISTS "Public insert contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Authenticated full access teacher_profile" ON teacher_profile;
DROP POLICY IF EXISTS "Authenticated full access classes" ON classes;
DROP POLICY IF EXISTS "Authenticated full access gallery" ON gallery;
DROP POLICY IF EXISTS "Authenticated read contact_messages" ON contact_messages;

-- Step 3: Create public read policies (for website visitors)
CREATE POLICY "Public read teacher_profile" 
ON teacher_profile FOR SELECT 
TO public 
USING (true);

CREATE POLICY "Public read classes" 
ON classes FOR SELECT 
TO public 
USING (true);

CREATE POLICY "Public read gallery" 
ON gallery FOR SELECT 
TO public 
USING (true);

CREATE POLICY "Public read reviews" 
ON reviews FOR SELECT 
TO public 
USING (true);

-- Step 4: Create public insert policies (for forms)
CREATE POLICY "Public insert reviews" 
ON reviews FOR INSERT 
TO public 
WITH CHECK (true);

CREATE POLICY "Public insert contact_messages" 
ON contact_messages FOR INSERT 
TO public 
WITH CHECK (true);

-- Step 5: Create authenticated policies (for admin panel)
CREATE POLICY "Authenticated full access teacher_profile" 
ON teacher_profile FOR ALL 
TO authenticated 
USING (true) 
WITH CHECK (true);

CREATE POLICY "Authenticated full access classes" 
ON classes FOR ALL 
TO authenticated 
USING (true) 
WITH CHECK (true);

CREATE POLICY "Authenticated full access gallery" 
ON gallery FOR ALL 
TO authenticated 
USING (true) 
WITH CHECK (true);

CREATE POLICY "Authenticated read contact_messages" 
ON contact_messages FOR SELECT 
TO authenticated 
USING (true);

-- Step 6: Storage policies (run separately if needed)
-- Note: These might fail if storage.objects policies already exist
-- You can create these manually in Storage → Policies section

-- DROP POLICY IF EXISTS "Public read images" ON storage.objects;
-- DROP POLICY IF EXISTS "Authenticated upload images" ON storage.objects;
-- DROP POLICY IF EXISTS "Authenticated update images" ON storage.objects;
-- DROP POLICY IF EXISTS "Authenticated delete images" ON storage.objects;

-- CREATE POLICY "Public read images" 
-- ON storage.objects FOR SELECT 
-- TO public 
-- USING (bucket_id = 'images');

-- CREATE POLICY "Authenticated upload images" 
-- ON storage.objects FOR INSERT 
-- TO authenticated 
-- WITH CHECK (bucket_id = 'images');

-- CREATE POLICY "Authenticated update images" 
-- ON storage.objects FOR UPDATE 
-- TO authenticated 
-- USING (bucket_id = 'images');

-- CREATE POLICY "Authenticated delete images" 
-- ON storage.objects FOR DELETE 
-- TO authenticated 
-- USING (bucket_id = 'images');

-- ============================================
-- Verification Queries
-- ============================================

-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('teacher_profile', 'classes', 'gallery', 'reviews', 'contact_messages');

-- Check policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd 
FROM pg_policies 
WHERE schemaname = 'public';

-- ============================================
-- Sample Data (Optional)
-- ============================================

-- Insert sample teacher profile (if table is empty)
INSERT INTO teacher_profile (name, bio, years_of_experience, email, phone, achievements)
SELECT 
  'Priya Sharma',
  'Experienced Bharatanatyam teacher with a passion for preserving classical Indian dance. Trained under renowned gurus and performed at prestigious venues across India.',
  15,
  'priya@nrityangan.com',
  '+91 98765 43210',
  ARRAY[
    'Performed at Natyanjali Dance Festival, Chidambaram',
    'Trained over 200 students in Bharatanatyam',
    'Recipient of State Award for Classical Dance',
    'Conducted workshops across South India'
  ]
WHERE NOT EXISTS (SELECT 1 FROM teacher_profile LIMIT 1);

-- Insert sample classes (if table is empty)
INSERT INTO classes (name, description, batch_timings, days, age_group, mode)
SELECT * FROM (VALUES
  (
    'Beginner Bharatanatyam',
    'Perfect for those starting their journey in classical dance. Learn basic adavus, hand gestures, and expressions.',
    '6:00 PM - 7:30 PM',
    ARRAY['Monday', 'Wednesday', 'Friday'],
    '8-12 years',
    'offline'
  ),
  (
    'Intermediate Bharatanatyam',
    'For students with basic knowledge. Focus on complex adavus, jathis, and abhinaya.',
    '5:00 PM - 6:30 PM',
    ARRAY['Tuesday', 'Thursday', 'Saturday'],
    '12-16 years',
    'offline'
  ),
  (
    'Online Bharatanatyam Classes',
    'Learn from the comfort of your home. Interactive online sessions with personalized attention.',
    '7:00 PM - 8:00 PM',
    ARRAY['Monday', 'Wednesday', 'Friday'],
    'All ages',
    'online'
  )
) AS v(name, description, batch_timings, days, age_group, mode)
WHERE NOT EXISTS (SELECT 1 FROM classes LIMIT 1);

-- Insert sample reviews (if table is empty)
INSERT INTO reviews (name, rating, review_text)
SELECT * FROM (VALUES
  ('Ananya Reddy', 5, 'Excellent teaching! My daughter loves the classes and has shown remarkable improvement.'),
  ('Lakshmi Iyer', 5, 'Very professional and dedicated teacher. Highly recommend for anyone interested in Bharatanatyam.'),
  ('Meera Krishnan', 4, 'Great classes with focus on both technique and expression. My daughter enjoys every session.')
) AS v(name, rating, review_text)
WHERE NOT EXISTS (SELECT 1 FROM reviews LIMIT 1);

-- ============================================
-- Success Message
-- ============================================
DO $$
BEGIN
  RAISE NOTICE '✅ Policies have been successfully created!';
  RAISE NOTICE '✅ RLS is enabled on all tables';
  RAISE NOTICE '✅ Sample data has been inserted (if tables were empty)';
  RAISE NOTICE '';
  RAISE NOTICE 'Next steps:';
  RAISE NOTICE '1. Go to Storage → Create bucket named "images" (if not exists)';
  RAISE NOTICE '2. Make the bucket public';
  RAISE NOTICE '3. Add storage policies manually in Storage → Policies';
  RAISE NOTICE '4. Go to Authentication → Users → Add user for admin access';
  RAISE NOTICE '5. Test the application!';
END $$;
