# MySQL Cheat Sheet 📋

Guia rápido de consulta dos comandos MySQL mais usados, em português e com
exemplos sobre o banco da loja deste projeto (`clientes`, `produtos`,
`pedidos`). Material de estudo original, organizado a partir dos temas de um
cheat sheet de MySQL que o Helder está estudando — para praticar de verdade,
use o playground do [SQL na Prática](../README.md) ou os arquivos da pasta
[`sql/`](../sql/).

## Conectar, usuários e bancos

```bash
mysql -u root -p              # conectar (pede a senha)
mysql -u root -p loja         # conectar já dentro do banco "loja"
```

```sql
CREATE USER 'helder'@'localhost' IDENTIFIED BY 'senha-forte';
GRANT ALL PRIVILEGES ON loja.* TO 'helder'@'localhost';
DROP USER 'helder'@'localhost';

CREATE DATABASE loja CHARACTER SET utf8mb4;
SHOW DATABASES;
USE loja;                     -- escolher o banco atual
DROP DATABASE loja;           -- apaga o banco inteiro (cuidado!)
```

Comentários: `-- texto` até o fim da linha, ou `/* texto */` em várias linhas.

## Tabelas e colunas

```sql
CREATE TABLE clientes (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  nome   VARCHAR(100) NOT NULL,
  cidade VARCHAR(60),
  idade  INT CHECK (idade >= 0)
);

SHOW TABLES;
DESCRIBE clientes;            -- colunas e tipos da tabela

ALTER TABLE clientes ADD COLUMN email VARCHAR(120);
ALTER TABLE clientes MODIFY COLUMN cidade VARCHAR(80);
ALTER TABLE clientes DROP COLUMN email;

DROP TABLE clientes;          -- apaga a tabela e os dados
```

## Inserir, consultar, atualizar e apagar

```sql
INSERT INTO clientes (nome, cidade, idade)
VALUES ('Ana', 'São Paulo', 31), ('Bruno', 'Recife', 25);

SELECT nome, cidade FROM clientes;
SELECT * FROM clientes WHERE cidade = 'São Paulo';
SELECT * FROM clientes WHERE idade BETWEEN 18 AND 30;
SELECT * FROM clientes WHERE nome LIKE 'A%';        -- começa com A
SELECT * FROM clientes WHERE cidade IN ('Recife', 'Fortaleza');
SELECT * FROM clientes WHERE email IS NULL;
SELECT * FROM clientes ORDER BY idade DESC LIMIT 5;

UPDATE clientes SET cidade = 'Campinas' WHERE id = 1;
DELETE FROM clientes WHERE id = 2;                  -- sem WHERE apaga tudo!
```

Juntar texto de colunas:

```sql
SELECT CONCAT(nome, ' (', cidade, ')') AS cliente FROM clientes;
```

Atualizar usando outra tabela (JOIN no UPDATE):

```sql
UPDATE pedidos p
JOIN produtos pr ON pr.id = p.produto_id
SET p.total = p.quantidade * pr.preco
WHERE p.total IS NULL;
```

## Tipos de dados mais usados

| Tipo | Para quê |
|---|---|
| `INT` / `BIGINT` | números inteiros (ids, quantidades) |
| `DECIMAL(10,2)` | dinheiro e valores exatos |
| `FLOAT` / `DOUBLE` | números aproximados (medições) |
| `BOOLEAN` | verdadeiro/falso (é um `TINYINT(1)`) |
| `CHAR(n)` / `VARCHAR(n)` | texto curto (nome, cidade) |
| `TEXT` | texto longo (descrições) |
| `DATE` | só a data: `2026-12-21` |
| `DATETIME` | data e hora: `2026-12-21 14:30:00` |
| `TIMESTAMP` | data/hora em UTC, bom para "criado em" |
| `ENUM('a','b')` | um valor de uma lista fixa (status) |
| `JSON` | dados flexíveis em formato JSON |

## Operadores

- **Comparação:** `=`, `<>` ou `!=`, `<`, `>`, `<=`, `>=`
- **Lógicos:** `AND`, `OR`, `NOT`
- **Especiais:** `BETWEEN ... AND ...`, `LIKE`, `IN (...)`, `IS NULL`,
  `EXISTS (SELECT ...)`
- **Aritméticos:** `+`, `-`, `*`, `/`, `%` (resto da divisão)

```sql
SELECT * FROM produtos
WHERE preco > 100 AND estoque > 0 AND categoria <> 'promoção';
```

## Funções de agregação

```sql
SELECT COUNT(*) AS total_clientes FROM clientes;
SELECT SUM(total) AS faturamento FROM pedidos;
SELECT AVG(preco) AS preco_medio FROM produtos;
SELECT MIN(preco), MAX(preco) FROM produtos;

-- agrupando, com filtro depois do agrupamento (HAVING)
SELECT cidade, COUNT(*) AS clientes
FROM clientes
GROUP BY cidade
HAVING COUNT(*) > 2
ORDER BY clientes DESC;
```

## Índices

Índice acelera buscas em colunas muito consultadas, mas deixa a escrita um
pouco mais lenta. Crie só onde a busca é frequente.

```sql
CREATE INDEX idx_clientes_cidade ON clientes (cidade);
CREATE UNIQUE INDEX idx_clientes_email ON clientes (email);
DROP INDEX idx_clientes_cidade ON clientes;
SHOW INDEX FROM clientes;
```

## Views

Uma view é uma consulta salva que se comporta como tabela.

```sql
CREATE VIEW pedidos_detalhados AS
SELECT p.id, c.nome AS cliente, pr.nome AS produto, p.quantidade
FROM pedidos p
JOIN clientes c  ON c.id  = p.cliente_id
JOIN produtos pr ON pr.id = p.produto_id;

SELECT * FROM pedidos_detalhados WHERE cliente = 'Ana';

CREATE OR REPLACE VIEW pedidos_detalhados AS
SELECT p.id, c.nome AS cliente, p.total
FROM pedidos p
JOIN clientes c ON c.id = p.cliente_id;

DROP VIEW pedidos_detalhados;
```

## Triggers

Trigger roda automaticamente antes ou depois de `INSERT`, `UPDATE` ou
`DELETE` numa tabela. Exemplo: registrar a data da última alteração.

```sql
CREATE TRIGGER trg_clientes_update
BEFORE UPDATE ON clientes
FOR EACH ROW
SET NEW.atualizado_em = NOW();

SHOW TRIGGERS;
DROP TRIGGER trg_clientes_update;
```

## Stored procedures

Procedimento salvo no banco, chamado pelo nome:

```sql
DELIMITER //
CREATE PROCEDURE clientes_da_cidade(IN p_cidade VARCHAR(60))
BEGIN
  SELECT * FROM clientes WHERE cidade = p_cidade;
END //
DELIMITER ;

CALL clientes_da_cidade('Recife');

SHOW PROCEDURE STATUS;
DROP PROCEDURE clientes_da_cidade;
```

## Backup e restauração

```bash
# backup do banco "loja" para um arquivo .sql
mysqldump -u root -p loja > loja_backup.sql

# restaurar o backup
mysql -u root -p loja < loja_backup.sql
```

---

*Guia de estudo do projeto SQL na Prática — comandos conferidos para MySQL 8.*
