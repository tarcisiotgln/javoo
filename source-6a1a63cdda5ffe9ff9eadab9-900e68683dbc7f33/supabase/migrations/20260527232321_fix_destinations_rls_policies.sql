/*
 # Corrigir políticas RLS da tabela destinations

  1. Alterações
    - Remover políticas restritivas que exigem authenticated
    - Criar políticas permissivas usando role public (igual à tabela promotions)
    - Isso permite que o painel admin funcione com a anon key

  2. Segurança
    - SELECT: qualquer pessoa pode ver destinos
    - INSERT/UPDATE/DELETE: qualquer pessoa (necessário para o painel admin sem auth)
*/

-- Remove old restrictive policies
DROP POLICY IF EXISTS "Authenticated users can insert destinations" ON destinations;
DROP POLICY IF EXISTS "Authenticated users can update destinations" ON destinations;
DROP POLICY IF EXISTS "Authenticated users can delete destinations" ON destinations;
DROP POLICY IF EXISTS "Anyone can view active destinations" ON destinations;

-- New permissive policies matching promotions table pattern
CREATE POLICY "Qualquer pessoa pode ver destinos"
  ON destinations FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Qualquer pessoa pode inserir destinos"
  ON destinations FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Qualquer pessoa pode atualizar destinos"
  ON destinations FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Qualquer pessoa pode deletar destinos"
  ON destinations FOR DELETE
  TO public
  USING (true);
