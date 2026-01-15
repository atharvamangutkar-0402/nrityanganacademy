-- Create site_settings table for editable footer and contact information
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  instagram_url TEXT,
  email TEXT DEFAULT 'info@nrityangan.com',
  phone TEXT DEFAULT '+91 98765 43210',
  address TEXT DEFAULT 'Nrityangan Academy, Kolhapur, Maharashtra, India',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO site_settings (instagram_url, email, phone, address)
VALUES (
  'https://instagram.com/nrityangan',
  'info@nrityangan.com',
  '+91 98765 43210',
  'Nrityangan Academy, Kolhapur, Maharashtra, India'
)
ON CONFLICT DO NOTHING;

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access to site_settings"
ON site_settings FOR SELECT
TO public
USING (true);

-- Allow authenticated users (admin) to update
CREATE POLICY "Allow authenticated users to update site_settings"
ON site_settings FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users (admin) to insert
CREATE POLICY "Allow authenticated users to insert site_settings"
ON site_settings FOR INSERT
TO authenticated
WITH CHECK (true);
