-- Add meet_link and join_link columns to classes table
-- Run this in Supabase SQL Editor

-- Add meet_link column (for Google Meet/Zoom links)
ALTER TABLE classes 
ADD COLUMN IF NOT EXISTS meet_link TEXT;

-- Add join_link column (for Google Classroom/enrollment links)
ALTER TABLE classes 
ADD COLUMN IF NOT EXISTS join_link TEXT;

-- Add comments
COMMENT ON COLUMN classes.meet_link IS 'Link for live video sessions (Google Meet, Zoom, etc.)';
COMMENT ON COLUMN classes.join_link IS 'Link for students to enroll or register for the class (Google Classroom, etc.)';

-- Verify the columns were added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'classes'
ORDER BY ordinal_position;
