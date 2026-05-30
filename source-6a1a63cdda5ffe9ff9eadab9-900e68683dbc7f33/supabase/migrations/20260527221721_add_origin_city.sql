/*
 # Adicionar campo de cidade de origem

 1. Alterações na Tabela
   - `promotions`
     - Adicionar coluna `origin_city` (text, cidade de partida)
     - Valor padrão 'São Paulo'

 2. Notas
   - Permite indicar de qual cidade a promoção está saindo
   - Exemplo: "Saindo de: São Paulo"
*/

ALTER TABLE promotions 
ADD COLUMN IF NOT EXISTS origin_city text DEFAULT 'São Paulo';
