/*
  # Create destinations table

  1. New Tables
    - `destinations`
      - `id` (uuid, primary key)
      - `name` (text, destination name)
      - `image_url` (text, destination image URL)
      - `description` (text, short description)
      - `is_active` (boolean, active flag)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `destinations`
    - Public read/write (needed for admin panel with anon key)
*/

CREATE TABLE IF NOT EXISTS destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  image_url text NOT NULL,
  description text DEFAULT '',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view destinations"
  ON destinations FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert destinations"
  ON destinations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update destinations"
  ON destinations FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete destinations"
  ON destinations FOR DELETE
  TO anon, authenticated
  USING (true);
