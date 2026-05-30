/*
  # Create site_texts table

  1. New Tables
    - `site_texts`
      - `id` (uuid, primary key)
      - `key` (text, unique) - identifier for the text (e.g., "hero_title", "hero_subtitle")
      - `value` (text) - the actual text content displayed on the site
      - `label` (text) - human-readable label for the admin panel
      - `category` (text) - grouping category (e.g., "hero", "promotions", "features", "footer", "header")
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `site_texts` table
    - Add policy for anyone to read site_texts (public data)
    - Add policy for authenticated users to manage site_texts

  3. Notes
    - The `key` field is unique and used to reference texts in components
    - The `category` field groups texts in the admin panel for easier management
    - Default values are seeded in a separate step
*/

CREATE TABLE IF NOT EXISTS site_texts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL DEFAULT '',
  label text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'geral',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_texts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read site texts"
  ON site_texts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert site texts"
  ON site_texts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update site texts"
  ON site_texts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete site texts"
  ON site_texts FOR DELETE
  TO authenticated
  USING (true);
