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
