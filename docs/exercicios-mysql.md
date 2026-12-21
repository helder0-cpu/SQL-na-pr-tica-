# Exercícios de MySQL 🏋️

Exercícios para praticar os comandos do [cheat sheet de MySQL](cheatsheet-mysql.md),
usando o banco da loja (`clientes`, `produtos` e `pedidos`) do
[`sql/01-criar-banco.sql`](../sql/01-criar-banco.sql).

Tente resolver antes de abrir o gabarito de cada exercício. 💪

## Consultas e operadores

### 1. Clientes de São Paulo com mais de 30 anos
Liste o nome e a idade dos clientes que moram em São Paulo **e** têm mais de
30 anos, do mais velho para o mais novo.

<details>
<summary>Gabarito</summary>

```sql
SELECT nome, idade
FROM clientes
WHERE cidade = 'São Paulo' AND idade > 30
ORDER BY idade DESC;
```

</details>

### 2. Produtos com nome contendo "LED" ou "RGB"
Liste o nome e o preço dos produtos cujo nome contém `LED` ou `RGB`.

<details>
<summary>Gabarito</summary>

```sql
SELECT nome, preco
FROM produtos
WHERE nome LIKE '%LED%' OR nome LIKE '%RGB%';
```

</details>

### 3. Pedidos entregues em novembro de 2026
Liste o `id` e a `data_pedido` dos pedidos com status `entregue` feitos em
novembro de 2026.

<details>
<summary>Gabarito</summary>

```sql
SELECT id, data_pedido
FROM pedidos
WHERE status = 'entregue'
  AND data_pedido BETWEEN '2026-11-01' AND '2026-11-30';
```

</details>

## Agregações

### 4. Quantos clientes por cidade?
Conte quantos clientes moram em cada cidade, da cidade com mais clientes
para a com menos.

<details>
<summary>Gabarito</summary>

```sql
SELECT cidade, COUNT(*) AS total_clientes
FROM clientes
GROUP BY cidade
ORDER BY total_clientes DESC;
```

</details>

### 5. Preço médio por categoria
Mostre a categoria e o preço médio dos produtos dela, arredondado para
2 casas decimais, só das categorias com preço médio acima de R$ 200.

<details>
<summary>Gabarito</summary>

```sql
SELECT categoria, ROUND(AVG(preco), 2) AS preco_medio
FROM produtos
GROUP BY categoria
HAVING preco_medio > 200;
```

</details>

### 6. Valor total vendido por status
Some `quantidade * preco` de todos os pedidos, agrupado por status.
Você vai precisar de um `JOIN` com `produtos`.

<details>
<summary>Gabarito</summary>

```sql
SELECT p.status, SUM(p.quantidade * pr.preco) AS valor_total
FROM pedidos p
JOIN produtos pr ON pr.id = p.produto_id
GROUP BY p.status;
```

</details>

## JOINs

### 7. Quem comprou o quê?
Liste o nome do cliente, o nome do produto e a quantidade de cada pedido
entregue, ordenado pela data do pedido.

<details>
<summary>Gabarito</summary>

```sql
SELECT c.nome AS cliente, pr.nome AS produto, p.quantidade
FROM pedidos p
JOIN clientes c  ON c.id = p.cliente_id
JOIN produtos pr ON pr.id = p.produto_id
WHERE p.status = 'entregue'
ORDER BY p.data_pedido;
```

</details>

### 8. Clientes que nunca fizeram pedido
Liste os clientes que não aparecem em nenhum pedido. Dica: `LEFT JOIN` +
`IS NULL`.

<details>
<summary>Gabarito</summary>

```sql
SELECT c.nome
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
WHERE p.id IS NULL;
```

</details>

## Tabelas e colunas

### 9. Nova coluna de e-mail
Adicione à tabela `clientes` uma coluna `email VARCHAR(120)` que aceita
`NULL`, e depois confira a estrutura da tabela.

<details>
<summary>Gabarito</summary>

```sql
ALTER TABLE clientes ADD COLUMN email VARCHAR(120) NULL;
DESCRIBE clientes;
```

</details>

### 10. Índice para buscar por cidade
Crie um índice chamado `idx_clientes_cidade` na coluna `cidade` de
`clientes` e confirme que ele existe.

<details>
<summary>Gabarito</summary>

```sql
CREATE INDEX idx_clientes_cidade ON clientes (cidade);
SHOW INDEX FROM clientes;
```

</details>

## Views

### 11. View de pedidos entregues com nomes
Crie a view `vw_pedidos_entregues` com cliente, produto, quantidade e
data de todos os pedidos entregues. Depois consulte a view.

<details>
<summary>Gabarito</summary>

```sql
CREATE VIEW vw_pedidos_entregues AS
SELECT c.nome AS cliente, pr.nome AS produto, p.quantidade, p.data_pedido
FROM pedidos p
JOIN clientes c  ON c.id = p.cliente_id
JOIN produtos pr ON pr.id = p.produto_id
WHERE p.status = 'entregue';

SELECT * FROM vw_pedidos_entregues;
```

</details>

## Desafio final

### 12. Top 3 clientes que mais gastaram
Liste os 3 clientes com maior valor total em pedidos **entregues**
(`quantidade * preco`), mostrando nome e total gasto.

<details>
<summary>Gabarito</summary>

```sql
SELECT c.nome, SUM(p.quantidade * pr.preco) AS total_gasto
FROM pedidos p
JOIN clientes c  ON c.id = p.cliente_id
JOIN produtos pr ON pr.id = p.produto_id
WHERE p.status = 'entregue'
GROUP BY c.id, c.nome
ORDER BY total_gasto DESC
LIMIT 3;
```

</details>
