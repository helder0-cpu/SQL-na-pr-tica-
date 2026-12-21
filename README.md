# SQL na Prática 🗄️

Um **playground de SQL que roda no navegador**, feito com HTML, CSS e JavaScript puro — incluindo um mini motor de SQL escrito do zero (tokenizador, parser e executor), sem bibliotecas e sem servidor.

A trilha de estudos segue a estrutura de capítulos do livro *Learning SQL* (Alan Beaulieu, O'Reilly), com exemplos originais sobre o banco de dados de uma loja: `clientes`, `produtos` e `pedidos`.

## O que o projeto faz

- 🎯 **28 desafios** organizados por capítulo, com dica, solução e **correção automática** comparando o resultado da sua consulta com o esperado
- 🏆 XP, barra de progresso e desafios concluídos salvos no navegador (`localStorage`)
- 🧪 **Modo livre** para experimentar qualquer consulta
- 🔍 Suporta `SELECT` com `DISTINCT`, apelidos (`AS`), `JOIN` (inclusive 3 tabelas), `LEFT`/`RIGHT JOIN`, `WHERE` com `AND`/`OR`/`NOT`, `LIKE`, `IN`, `BETWEEN`, `IS NULL`, `GROUP BY`, `HAVING`, `ORDER BY` e `LIMIT`
- 🪆 Subqueries com `IN`, subquery escalar (ex.: acima da média) e `EXISTS` correlacionada
- 🔀 Lógica condicional com `CASE WHEN ... THEN ... ELSE ... END` (forma pesquisada e simples)
- 🧩 Operações de conjunto: `UNION`, `UNION ALL`, `INTERSECT` e `EXCEPT`
- 🔤 Funções de texto, número e data: `UPPER`, `LOWER`, `LENGTH`, `CONCAT`, `SUBSTRING`, `ROUND`, `ABS`, `YEAR`, `MONTH` e `DAY`
- 🧮 Agregações: `COUNT`, `SUM`, `AVG`, `MIN` e `MAX`
- ✏️ `INSERT`, `UPDATE` e `DELETE` no banco em memória, com botão para restaurar os dados
- 🔁 Transações com `BEGIN`, `COMMIT` e `ROLLBACK` (cap. 12) — vários comandos separados por `;`
- 🛡️ Constraints do cap. 13 impostas pelo motor (chave primária única, `NOT NULL`, `CHECK` de preço/estoque/idade/quantidade e chaves estrangeiras de `pedidos`) e `CREATE INDEX`
- 👁️ Views com `CREATE VIEW`, `CREATE OR REPLACE VIEW` e `DROP VIEW` (cap. 14), consultadas como tabela
- 💬 Mensagens de erro em português que explicam o problema (ex.: coluna ambígua em JOIN)
- 📱 Layout responsivo, editor com `Ctrl + Enter` para executar

## Como rodar

Não precisa instalar nada: abra o `index.html` no navegador.

Ou, com um servidor local:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório chamado `sql-na-pratica`.
2. Envie os arquivos deste projeto.
3. Vá em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)` e salve.
4. O site fica em `https://SEU-USUARIO.github.io/sql-na-pratica/`.

## Praticar no MySQL de verdade

Na pasta [`sql/`](sql/) estão os mesmos dados e consultas em SQL padrão, para rodar no MySQL 8 (o banco usado no livro):

```bash
mysql -u root -p < sql/01-criar-banco.sql
mysql -u root -p < sql/02-consultas.sql
```

## Cheat sheet de MySQL

Guia rápido de consulta em português, com os comandos mais usados (tabelas,
tipos de dados, operadores, agregações, índices, views, triggers, stored
procedures e backup) e exemplos sobre o banco da loja:
[`docs/cheatsheet-mysql.md`](docs/cheatsheet-mysql.md).

E para praticar os comandos do cheat sheet, 12 exercícios com gabarito
escondido sobre o banco da loja:
[`docs/exercicios-mysql.md`](docs/exercicios-mysql.md).

## Testes

O motor de SQL tem testes automatizados com o test runner nativo do Node:

```bash
node --test "tests/*.test.js"
```

## Estrutura

```text
sql-na-pratica/
├── index.html          # interface do playground
├── style.css           # visual (tema escuro, responsivo)
├── script.js           # banco em memória + mini motor de SQL + interface
├── sql/
│   ├── 01-criar-banco.sql   # CREATE TABLE + INSERT (MySQL)
│   └── 02-consultas.sql     # consultas de estudo por capítulo
├── docs/
│   ├── cheatsheet-mysql.md  # guia rápido de comandos MySQL
│   └── exercicios-mysql.md  # 12 exercícios com gabarito
└── tests/
    └── engine.test.js       # testes do motor de SQL
```

## Trilha de estudos (capítulos do livro)

| Capítulo | Tema | Neste projeto |
|---|---|---|
| 1 | A Little Background | conceito de banco relacional |
| 2 | Creating and Populating a Database | `sql/01-criar-banco.sql`, INSERT/UPDATE/DELETE |
| 3 | Query Primer | desafios 1, 3, 7 e 13 |
| 4 | Filtering | desafios 2, 4, 5 e 6 |
| 5 | Querying Multiple Tables | desafios 8 e 9 |
| 6 | Working with Sets | desafios 21 e 22 |
| 7 | Data Generation, Manipulation, and Conversion | desafios 23 e 24 |
| 8 | Grouping and Aggregates | desafios 10, 11, 12 e 14 |
| 9 | Subqueries | desafios 15 e 16 |
| 10 | Joins Revisited | desafios 17 e 18 |
| 11 | Conditional Logic | desafios 19 e 20 |
| 12 | Transactions | desafios 25 e 26 |
| 13 | Indexes and Constraints | constraints no motor + `CREATE INDEX` no modo livre |
| 14 | Views | desafios 27 e 28 |
| 15–18 | Metadata, analytic functions… | próximos passos |

## Ideias para evoluir

- [x] Subqueries (`WHERE id IN (SELECT ...)`) — Cap. 9
- [x] `LEFT JOIN` — Cap. 10
- [x] `CASE WHEN` — Cap. 11
- [x] Operações de conjunto (`UNION`, `INTERSECT`, `EXCEPT`) — Cap. 6
- [x] Funções de texto e data — Cap. 7
- [x] Transações (`BEGIN`/`COMMIT`/`ROLLBACK`) — Cap. 12
- [x] Constraints e `CREATE INDEX` — Cap. 13
- [x] Views (`CREATE VIEW`) — Cap. 14
- [ ] Mais desafios e um modo "prova" com tempo

---

Feito por **Helder** · Projeto de estudo de SQL e JavaScript
