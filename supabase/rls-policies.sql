-- Enable Row Level Security on all tables
ALTER TABLE teacher_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- ============================================
-- TEACHER PROFILE POLICIES
-- ============================================

-- Public can read teacher profile
CREATE POLICY "Public can read teacher profile"
  ON teacher_profile FOR SELECT
  USING (true);

-- Only authenticated users can insert/update teacher profile
CREATE POLICY "Authenticated users can insert teacher profile"
  ON teacher_profile FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update teacher profile"
  ON teacher_profile FOR UPDATE
  USING (auth.role() = 'authenticated');

-- ============================================
-- CLASSES POLICIES
-- ============================================

-- Public can read classes
CREATE POLICY "Public can read classes"
  ON classes FOR SELECT
  USING (true);

-- Only authenticated users can insert/update/delete classes
CREATE POLICY "Authenticated users can insert classes"
  ON classes FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update classes"
  ON classes FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete classes"
  ON classes FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================
-- GALLERY POLICIES
-- ============================================

-- Public can read gallery
CREATE POLICY "Public can read gallery"
  ON gallery FOR SELECT
  USING (true);

-- Only authenticated users can insert/update/delete gallery
CREATE POLICY "Authenticated users can insert gallery"
  ON gallery FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update gallery"
  ON gallery FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete gallery"
  ON gallery FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================
-- REVIEWS POLICIES
-- ============================================

-- Public can read reviews
CREATE POLICY "Public can read reviews"
  ON reviews FOR SELECT
  USING (true);

-- Public can insert reviews (anyone can submit)
CREATE POLICY "Public can insert reviews"
  ON reviews FOR INSERT
  WITH CHECK (true);

-- No update/delete for reviews (read-only after creation)

-- ============================================
-- CONTACT MESSAGES POLICIES
-- ============================================

-- Public can insert contact messages
CREATE POLICY "Public can insert contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- Only authenticated users can read contact messages
CREATE POLICY "Authenticated users can read contact messages"
  ON contact_messages FOR SELECT
  USING (auth.role() = 'authenticated');
