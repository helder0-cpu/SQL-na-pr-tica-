-- ============================================================
-- SQL na Prática · 02 · Consultas para estudar
-- As mesmas ideias dos desafios do site, para rodar no MySQL.
-- ============================================================

USE loja;

-- Cap. 3 · Query Primer: SELECT, FROM, ORDER BY, LIMIT, DISTINCT
SELECT nome, cidade FROM clientes;

SELECT DISTINCT cidade FROM clientes;

SELECT nome, preco
FROM produtos
WHERE preco > 100
ORDER BY preco DESC;

SELECT nome, preco
FROM produtos
ORDER BY preco DESC
LIMIT 5;

-- Cap. 4 · Filtering: WHERE, LIKE, BETWEEN, IN
SELECT nome FROM clientes WHERE cidade = 'São Paulo';

SELECT nome FROM clientes WHERE nome LIKE 'A%';

SELECT nome, idade FROM clientes WHERE idade BETWEEN 25 AND 35;

SELECT nome, cidade
FROM clientes
WHERE cidade IN ('Curitiba', 'Salvador');

-- Cap. 5 · Querying Multiple Tables: JOIN
SELECT clientes.nome, pedidos.quantidade
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id;

SELECT
  clientes.nome AS cliente,
  produtos.nome AS produto,
  pedidos.quantidade,
  pedidos.quantidade * produtos.preco AS valor_total
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id
JOIN produtos ON pedidos.produto_id = produtos.id
ORDER BY valor_total DESC;

-- Cap. 8 · Grouping and Aggregates: GROUP BY, HAVING, COUNT, AVG, SUM
SELECT categoria, COUNT(*) AS total
FROM produtos
GROUP BY categoria;

SELECT categoria, AVG(preco) AS preco_medio
FROM produtos
GROUP BY categoria;

SELECT cidade, COUNT(*) AS total
FROM clientes
GROUP BY cidade
HAVING COUNT(*) > 1;

SELECT status, SUM(quantidade) AS itens
FROM pedidos
GROUP BY status;

-- Bônus: quanto cada cliente já gastou (só pedidos entregues)
SELECT
  clientes.nome AS cliente,
  SUM(pedidos.quantidade * produtos.preco) AS total_gasto
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id
JOIN produtos ON pedidos.produto_id = produtos.id
WHERE pedidos.status = 'entregue'
GROUP BY clientes.nome
ORDER BY total_gasto DESC;

-- Cap. 9 · Subqueries: IN, escalar e EXISTS
SELECT nome
FROM clientes
WHERE id IN (SELECT cliente_id FROM pedidos WHERE status = 'cancelado');

SELECT nome, preco
FROM produtos
WHERE preco > (SELECT AVG(preco) FROM produtos);

SELECT nome
FROM clientes
WHERE EXISTS (
  SELECT 1
  FROM pedidos
  WHERE pedidos.cliente_id = clientes.id
    AND pedidos.status = 'cancelado'
);

-- Cap. 10 · Joins Revisited: LEFT JOIN
SELECT clientes.nome, pedidos.id AS pedido_id
FROM clientes
LEFT JOIN pedidos ON pedidos.cliente_id = clientes.id;

SELECT produtos.nome
FROM produtos
LEFT JOIN pedidos ON pedidos.produto_id = produtos.id
WHERE pedidos.id IS NULL;

-- Cap. 11 · Conditional Logic: CASE
SELECT
  nome,
  CASE
    WHEN preco >= 500 THEN 'premium'
    WHEN preco >= 150 THEN 'intermediário'
    ELSE 'econômico'
  END AS faixa
FROM produtos;

SELECT
  id,
  CASE status
    WHEN 'entregue' THEN 'concluído'
    WHEN 'enviado' THEN 'a caminho'
    WHEN 'pendente' THEN 'aguardando'
    ELSE 'cancelado'
  END AS situacao
FROM pedidos;

-- Cap. 6 · Working with Sets: UNION, INTERSECT, EXCEPT
SELECT nome FROM clientes WHERE cidade = 'São Paulo'
UNION
SELECT nome FROM clientes WHERE idade > 35;

SELECT nome FROM clientes WHERE cidade = 'São Paulo'
INTERSECT
SELECT nome FROM clientes WHERE idade > 30;

SELECT nome FROM clientes WHERE cidade = 'São Paulo'
EXCEPT
SELECT nome FROM clientes WHERE idade > 30;

-- Cap. 7 · Funções de texto, número e data
SELECT UPPER(nome) AS nome_maiusculo, LENGTH(nome) AS letras
FROM clientes;

SELECT id, YEAR(data_pedido) AS ano, MONTH(data_pedido) AS mes
FROM pedidos;

SELECT CONCAT(nome, ' - ', cidade) AS rotulo FROM clientes;

-- Cap. 12 · Transactions: BEGIN, COMMIT e ROLLBACK
START TRANSACTION;
UPDATE produtos SET preco = 1 WHERE id = 1;
ROLLBACK;

START TRANSACTION;
UPDATE produtos SET estoque = 139 WHERE id = 1;
COMMIT;

-- Cap. 13 · Indexes and Constraints
CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);
-- Constraints (chave primária, NOT NULL, CHECK e chaves estrangeiras)
-- estão na criação das tabelas em 01-criar-banco.sql.

-- Cap. 14 · Views
CREATE OR REPLACE VIEW clientes_sp AS
SELECT nome, cidade FROM clientes WHERE cidade = 'São Paulo';

SELECT nome FROM clientes_sp ORDER BY nome;

CREATE OR REPLACE VIEW pedidos_detalhados AS
SELECT clientes.nome AS cliente, produtos.nome AS produto, pedidos.quantidade
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id
JOIN produtos ON pedidos.produto_id = produtos.id;

SELECT cliente, produto, quantidade
FROM pedidos_detalhados
WHERE quantidade >= 3
ORDER BY cliente;
