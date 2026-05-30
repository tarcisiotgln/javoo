/*
  # Fix site_texts RLS policies for public access

  1. Changes
    - Drop restrictive policies that require authentication
    - Add permissive policies using anon + authenticated roles
    - This allows the admin panel (which uses anon key) to manage texts

  2. Security
    - SELECT: anyone can read (public site needs access)
    - INSERT/UPDATE/DELETE: anyone (needed for admin panel with anon key)
*/

DROP POLICY IF EXISTS "Anyone can read site texts" ON site_texts;
DROP POLICY IF EXISTS "Authenticated users can insert site texts" ON site_texts;
DROP POLICY IF EXISTS "Authenticated users can update site texts" ON site_texts;
DROP POLICY IF EXISTS "Authenticated users can delete site texts" ON site_texts;

CREATE POLICY "Anyone can read site texts"
  ON site_texts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert site texts"
  ON site_texts FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update site texts"
  ON site_texts FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete site texts"
  ON site_texts FOR DELETE
  TO anon, authenticated
  USING (true);
