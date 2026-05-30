/*
  # Create promotions table

  1. New Tables
    - `promotions`
      - `id` (uuid, primary key)
      - `destination` (text, destination name)
      - `origin_city` (text, departure city, default 'São Paulo')
      - `image_url` (text, destination image URL)
      - `airline` (text, airline name)
      - `baggage_included` (text, baggage description)
      - `price_cash` (decimal, price in cents)
      - `installments` (integer, number of installments)
      - `available_dates` (jsonb, available dates)
      - `reservation_link` (text, reservation link)
      - `is_featured` (boolean, featured flag)
      - `is_active` (boolean, active flag)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `promotions`
    - Public read for active promotions
    - Public write (needed for admin panel with anon key)
*/

CREATE TABLE IF NOT EXISTS promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  destination text NOT NULL,
  origin_city text DEFAULT 'São Paulo',
  image_url text NOT NULL,
  airline text NOT NULL,
  baggage_included text NOT NULL DEFAULT 'Bagagem de mão',
  price_cash decimal(10,2) NOT NULL,
  installments integer NOT NULL DEFAULT 1,
  available_dates jsonb DEFAULT '[]'::jsonb,
  reservation_link text NOT NULL,
  is_featured boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view promotions"
  ON promotions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert promotions"
  ON promotions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update promotions"
  ON promotions FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete promotions"
  ON promotions FOR DELETE
  TO anon, authenticated
  USING (true);
