/*
 # Criar tabela de destinos

  1. Nova Tabela
    - `destinations`
      - `id` (uuid, primary key)
      - `name` (text, nome do destino, Ex: Rio de Janeiro)
      - `image_url` (text, URL da imagem do destino)
      - `description` (text, frase curta do destino)
      - `is_active` (boolean, destino ativo/inativo, default true)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Segurança
    - RLS habilitado na tabela `destinations`
    - Politica de leitura para todos (public)
    - Politica de escrita para usuarios autenticados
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

CREATE POLICY "Anyone can view active destinations"
  ON destinations FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert destinations"
  ON destinations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update destinations"
  ON destinations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete destinations"
  ON destinations FOR DELETE
  TO authenticated
  USING (true);
