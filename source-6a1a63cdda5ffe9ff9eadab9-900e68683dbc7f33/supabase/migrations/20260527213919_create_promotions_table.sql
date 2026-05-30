/*
 # Criar tabela de promoções

 1. Novas Tabelas
   - `promotions`
     - `id` (uuid, chave primária)
     - `destination` (text, nome do destino)
     - `image_url` (text, URL da imagem do destino)
     - `airline` (text, companhia aérea)
     - `baggage_included` (text, descrição da bagagem incluída)
     - `price_cash` (decimal, valor à vista em centavos)
     - `installments` (integer, número de parcelas)
     - `available_dates` (jsonb, datas disponíveis)
     - `reservation_link` (text, link para reserva)
     - `is_featured` (boolean, se está destacado)
     - `is_active` (boolean, se está ativo)
     - `created_at` (timestamp)
     - `updated_at` (timestamp)

 2. Segurança
   - Habilitar RLS na tabela `promotions`
   - Política para leitura pública (promoções ativas)
   - Política para escrita pública (temporário para demo)

 3. Notas Importantes
   - A tabela permite armazenar promoções de viagens com informações completas
   - As datas disponíveis são armazenadas em formato JSON para flexibilidade
*/

CREATE TABLE IF NOT EXISTS promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  destination text NOT NULL,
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

CREATE POLICY "Qualquer pessoa pode ver promoções ativas"
  ON promotions
  FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Qualquer pessoa pode inserir promoções"
  ON promotions
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Qualquer pessoa pode atualizar promoções"
  ON promotions
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Qualquer pessoa pode deletar promoções"
  ON promotions
  FOR DELETE
  TO public
  USING (true);
