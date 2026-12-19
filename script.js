"use strict";

/* ============================================================
   SQL na Prática
   Um mini motor de SQL em JavaScript puro, feito para estudar.
   Suporta: SELECT (DISTINCT, aliases, JOIN e LEFT/RIGHT JOIN,
   WHERE, GROUP BY, HAVING, ORDER BY, LIMIT), subqueries
   (IN, escalar e EXISTS correlacionada), CASE WHEN, agregações
   (COUNT, SUM, AVG, MIN, MAX), operações de conjunto (UNION,
   UNION ALL, INTERSECT, EXCEPT), funções escalares (UPPER, LOWER,
   LENGTH, CONCAT, SUBSTRING, ROUND, ABS, YEAR, MONTH, DAY),
   INSERT, UPDATE e DELETE, transações (BEGIN/COMMIT/ROLLBACK,
   cap. 12), constraints e CREATE INDEX (cap. 13) e views
   (CREATE VIEW, cap. 14) — vários comandos separados por ;
   sobre um banco em memória.
   ============================================================ */

function bancoInicial() {
  return {
    clientes: [
      { id: 1, nome: "Ana Souza", cidade: "São Paulo", idade: 29 },
      { id: 2, nome: "Bruno Lima", cidade: "Rio de Janeiro", idade: 34 },
      { id: 3, nome: "Carla Mendes", cidade: "São Paulo", idade: 41 },
      { id: 4, nome: "Diego Santos", cidade: "Belo Horizonte", idade: 23 },
      { id: 5, nome: "Elisa Rocha", cidade: "Curitiba", idade: 31 },
      { id: 6, nome: "Felipe Alves", cidade: "São Paulo", idade: 27 },
      { id: 7, nome: "Gabriela Dias", cidade: "Salvador", idade: 36 },
      { id: 8, nome: "Helder Costa", cidade: "São Paulo", idade: 30 },
      { id: 9, nome: "Igor Ferreira", cidade: "Fortaleza", idade: 25 },
      { id: 10, nome: "Julia Martins", cidade: "Curitiba", idade: 28 },
      { id: 11, nome: "Kaique Oliveira", cidade: "Rio de Janeiro", idade: 22 },
      { id: 12, nome: "Larissa Gomes", cidade: "Belo Horizonte", idade: 38 },
      { id: 13, nome: "Marina Duarte", cidade: "Santos", idade: 33 },
    ],
    produtos: [
      { id: 1, nome: "Fone Bluetooth Air31", categoria: "Áudio", preco: 89.9, estoque: 140 },
      { id: 2, nome: "Teclado Mecânico RGB", categoria: "Periféricos", preco: 249.9, estoque: 35 },
      { id: 3, nome: "Mouse Sem Fio", categoria: "Periféricos", preco: 119.9, estoque: 80 },
      { id: 4, nome: "Monitor 24 Polegadas", categoria: "Vídeo", preco: 899.9, estoque: 12 },
      { id: 5, nome: "Caixa de Som Portátil", categoria: "Áudio", preco: 179.9, estoque: 60 },
      { id: 6, nome: "Webcam Full HD", categoria: "Vídeo", preco: 229.9, estoque: 45 },
      { id: 7, nome: "Cadeira Gamer", categoria: "Móveis", preco: 1299.9, estoque: 8 },
      { id: 8, nome: "Luminária LED", categoria: "Casa", preco: 69.9, estoque: 200 },
      { id: 9, nome: "Smartwatch Fit", categoria: "Wearables", preco: 349.9, estoque: 50 },
      { id: 10, nome: "Carregador Turbo 65W", categoria: "Acessórios", preco: 99.9, estoque: 300 },
      { id: 11, nome: "Suporte para Notebook", categoria: "Acessórios", preco: 79.9, estoque: 25 },
    ],
    pedidos: [
      { id: 1, cliente_id: 1, produto_id: 1, quantidade: 2, data_pedido: "2026-11-02", status: "entregue" },
      { id: 2, cliente_id: 2, produto_id: 4, quantidade: 1, data_pedido: "2026-11-05", status: "entregue" },
      { id: 3, cliente_id: 3, produto_id: 2, quantidade: 1, data_pedido: "2026-11-08", status: "entregue" },
      { id: 4, cliente_id: 8, produto_id: 9, quantidade: 1, data_pedido: "2026-11-10", status: "entregue" },
      { id: 5, cliente_id: 5, produto_id: 3, quantidade: 3, data_pedido: "2026-11-12", status: "enviado" },
      { id: 6, cliente_id: 6, produto_id: 1, quantidade: 1, data_pedido: "2026-11-15", status: "entregue" },
      { id: 7, cliente_id: 7, produto_id: 5, quantidade: 2, data_pedido: "2026-11-18", status: "entregue" },
      { id: 8, cliente_id: 4, produto_id: 10, quantidade: 4, data_pedido: "2026-11-20", status: "cancelado" },
      { id: 9, cliente_id: 9, produto_id: 6, quantidade: 1, data_pedido: "2026-11-22", status: "enviado" },
      { id: 10, cliente_id: 10, produto_id: 8, quantidade: 5, data_pedido: "2026-11-25", status: "entregue" },
      { id: 11, cliente_id: 1, produto_id: 9, quantidade: 1, data_pedido: "2026-11-27", status: "entregue" },
      { id: 12, cliente_id: 11, produto_id: 1, quantidade: 3, data_pedido: "2026-12-01", status: "entregue" },
      { id: 13, cliente_id: 12, produto_id: 7, quantidade: 1, data_pedido: "2026-12-03", status: "enviado" },
      { id: 14, cliente_id: 8, produto_id: 2, quantidade: 2, data_pedido: "2026-12-05", status: "entregue" },
      { id: 15, cliente_id: 3, produto_id: 5, quantidade: 1, data_pedido: "2026-12-08", status: "entregue" },
      { id: 16, cliente_id: 6, produto_id: 10, quantidade: 2, data_pedido: "2026-12-10", status: "pendente" },
    ],
  };
}

const desafios = [
  {
    titulo: "Primeira consulta",
    capitulo: "Cap. 3 · Query Primer",
    texto: "Liste o <code>nome</code> e a <code>cidade</code> de todos os clientes.",
    dica: "Use <code>SELECT nome, cidade FROM clientes;</code>",
    solucao: "SELECT nome, cidade FROM clientes;",
  },
  {
    titulo: "Filtrando com WHERE",
    capitulo: "Cap. 4 · Filtering",
    texto: "Liste o <code>nome</code> dos clientes que moram em <code>São Paulo</code>.",
    dica: "Texto em SQL vai entre aspas simples: <code>WHERE cidade = 'São Paulo'</code>.",
    solucao: "SELECT nome FROM clientes WHERE cidade = 'São Paulo';",
  },
  {
    titulo: "Ordenando resultados",
    capitulo: "Cap. 3 · ORDER BY",
    texto: "Liste <code>nome</code> e <code>preco</code> dos produtos com preço maior que 100, do mais caro para o mais barato.",
    dica: "<code>WHERE preco &gt; 100</code> filtra e <code>ORDER BY preco DESC</code> ordena do maior para o menor.",
    solucao: "SELECT nome, preco FROM produtos WHERE preco > 100 ORDER BY preco DESC;",
  },
  {
    titulo: "Busca por padrão com LIKE",
    capitulo: "Cap. 4 · Matching Conditions",
    texto: "Liste o <code>nome</code> dos clientes cujo nome começa com a letra <code>A</code>.",
    dica: "O <code>%</code> é um curinga: <code>WHERE nome LIKE 'A%'</code>.",
    solucao: "SELECT nome FROM clientes WHERE nome LIKE 'A%';",
  },
  {
    titulo: "Intervalo com BETWEEN",
    capitulo: "Cap. 4 · Range Conditions",
    texto: "Liste <code>nome</code> e <code>idade</code> dos clientes com idade entre 25 e 35 anos.",
    dica: "<code>WHERE idade BETWEEN 25 AND 35</code> inclui os dois extremos.",
    solucao: "SELECT nome, idade FROM clientes WHERE idade BETWEEN 25 AND 35;",
  },
  {
    titulo: "Lista de valores com IN",
    capitulo: "Cap. 4 · Membership Conditions",
    texto: "Liste <code>nome</code> e <code>cidade</code> dos clientes de Curitiba ou Salvador.",
    dica: "Em vez de dois OR, use <code>WHERE cidade IN ('Curitiba', 'Salvador')</code>.",
    solucao: "SELECT nome, cidade FROM clientes WHERE cidade IN ('Curitiba', 'Salvador');",
  },
  {
    titulo: "Sem repetir: DISTINCT",
    capitulo: "Cap. 3 · Removing Duplicates",
    texto: "Liste as cidades dos clientes, sem repetir nenhuma.",
    dica: "<code>SELECT DISTINCT cidade FROM clientes;</code>",
    solucao: "SELECT DISTINCT cidade FROM clientes;",
  },
  {
    titulo: "Juntando duas tabelas",
    capitulo: "Cap. 5 · Querying Multiple Tables",
    texto: "Liste o <code>nome</code> do cliente e a <code>quantidade</code> de cada pedido. A ligação é <code>pedidos.cliente_id = clientes.id</code>.",
    dica: "<code>FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id</code>. Como as duas tabelas têm <code>id</code>, qualifique as colunas quando precisar.",
    solucao: "SELECT clientes.nome, pedidos.quantidade FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id;",
  },
  {
    titulo: "Juntando três tabelas",
    capitulo: "Cap. 5 · Joining Three or More Tables",
    texto: "Liste o nome do cliente, o nome do produto e a quantidade de cada pedido. Use apelidos: <code>AS cliente</code> e <code>AS produto</code>.",
    dica: "Encadeie dois JOINs: pedidos → clientes e pedidos → produtos. Use <code>clientes.nome AS cliente</code> para renomear a coluna.",
    solucao: "SELECT clientes.nome AS cliente, produtos.nome AS produto, pedidos.quantidade FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id JOIN produtos ON pedidos.produto_id = produtos.id;",
  },
  {
    titulo: "Contando com GROUP BY",
    capitulo: "Cap. 8 · Grouping and Aggregates",
    texto: "Conte quantos produtos existem em cada <code>categoria</code>. Nomeie a contagem como <code>total</code>.",
    dica: "<code>SELECT categoria, COUNT(*) AS total FROM produtos GROUP BY categoria;</code>",
    solucao: "SELECT categoria, COUNT(*) AS total FROM produtos GROUP BY categoria;",
  },
  {
    titulo: "Média por grupo",
    capitulo: "Cap. 8 · Aggregate Functions",
    texto: "Calcule o preço médio dos produtos de cada <code>categoria</code>, chamando o resultado de <code>preco_medio</code>.",
    dica: "A função de média é <code>AVG(preco)</code>, combinada com <code>GROUP BY categoria</code>.",
    solucao: "SELECT categoria, AVG(preco) AS preco_medio FROM produtos GROUP BY categoria;",
  },
  {
    titulo: "Filtrando grupos com HAVING",
    capitulo: "Cap. 8 · Group Filter Conditions",
    texto: "Liste as cidades que têm mais de 1 cliente, com a quantidade chamada de <code>total</code>.",
    dica: "<code>WHERE</code> filtra linhas; <code>HAVING COUNT(*) &gt; 1</code> filtra grupos depois do GROUP BY.",
    solucao: "SELECT cidade, COUNT(*) AS total FROM clientes GROUP BY cidade HAVING COUNT(*) > 1;",
  },
  {
    titulo: "Top 5 mais caros",
    capitulo: "Cap. 3 · ORDER BY + LIMIT",
    texto: "Liste <code>nome</code> e <code>preco</code> dos 5 produtos mais caros.",
    dica: "Ordene por <code>preco DESC</code> e corte com <code>LIMIT 5</code>.",
    solucao: "SELECT nome, preco FROM produtos ORDER BY preco DESC LIMIT 5;",
  },
  {
    titulo: "Somando por status",
    capitulo: "Cap. 8 · SUM",
    texto: "Some a <code>quantidade</code> de itens pedidos em cada <code>status</code>, chamando o resultado de <code>itens</code>.",
    dica: "<code>SELECT status, SUM(quantidade) AS itens FROM pedidos GROUP BY status;</code>",
    solucao: "SELECT status, SUM(quantidade) AS itens FROM pedidos GROUP BY status;",
  },
  {
    titulo: "Subquery com IN",
    capitulo: "Cap. 9 · Subqueries",
    texto: "Liste o <code>nome</code> dos clientes que têm algum pedido com status <code>cancelado</code>, usando uma subquery.",
    dica: "A subquery devolve os <code>cliente_id</code> dos pedidos cancelados: <code>WHERE id IN (SELECT cliente_id FROM pedidos WHERE status = 'cancelado')</code>.",
    solucao: "SELECT nome FROM clientes WHERE id IN (SELECT cliente_id FROM pedidos WHERE status = 'cancelado');",
  },
  {
    titulo: "Subquery escalar",
    capitulo: "Cap. 9 · Noncorrelated Subqueries",
    texto: "Liste <code>nome</code> e <code>preco</code> dos produtos que custam mais que o preço médio de todos os produtos.",
    dica: "Compare com o resultado de uma subquery que devolve um valor só: <code>WHERE preco &gt; (SELECT AVG(preco) FROM produtos)</code>.",
    solucao: "SELECT nome, preco FROM produtos WHERE preco > (SELECT AVG(preco) FROM produtos);",
  },
  {
    titulo: "LEFT JOIN: ninguém fica de fora",
    capitulo: "Cap. 10 · Outer Joins",
    texto: "Liste o nome de <strong>todos</strong> os clientes e o <code>id</code> dos pedidos deles (apelide como <code>pedido_id</code>), incluindo quem nunca fez pedido.",
    dica: "O <code>LEFT JOIN</code> mantém todas as linhas da tabela da esquerda; quem não tem pedido aparece com <code>NULL</code> no pedido_id.",
    solucao: "SELECT clientes.nome, pedidos.id AS pedido_id FROM clientes LEFT JOIN pedidos ON pedidos.cliente_id = clientes.id;",
  },
  {
    titulo: "Produtos nunca vendidos",
    capitulo: "Cap. 10 · Left Outer Join + IS NULL",
    texto: "Liste o <code>nome</code> dos produtos que nunca apareceram em nenhum pedido.",
    dica: "Faça <code>produtos LEFT JOIN pedidos</code> e filtre onde o lado do pedido ficou vazio: <code>WHERE pedidos.id IS NULL</code>.",
    solucao: "SELECT produtos.nome FROM produtos LEFT JOIN pedidos ON pedidos.produto_id = produtos.id WHERE pedidos.id IS NULL;",
  },
  {
    titulo: "Classificando com CASE",
    capitulo: "Cap. 11 · Conditional Logic",
    texto: "Liste <code>nome</code> e uma coluna <code>faixa</code>: <code>premium</code> se o preço for 500 ou mais, <code>intermediário</code> se for 150 ou mais, senão <code>econômico</code>.",
    dica: "<code>CASE WHEN preco &gt;= 500 THEN 'premium' WHEN preco &gt;= 150 THEN 'intermediário' ELSE 'econômico' END AS faixa</code>.",
    solucao: "SELECT nome, CASE WHEN preco >= 500 THEN 'premium' WHEN preco >= 150 THEN 'intermediário' ELSE 'econômico' END AS faixa FROM produtos;",
  },
  {
    titulo: "Traduzindo status com CASE",
    capitulo: "Cap. 11 · Simple CASE Expression",
    texto: "Liste o <code>id</code> de cada pedido e uma coluna <code>situacao</code>: entregue vira <code>concluído</code>, enviado vira <code>a caminho</code>, pendente vira <code>aguardando</code> e o resto vira <code>cancelado</code>.",
    dica: "Na forma simples, o CASE compara uma coluna só: <code>CASE status WHEN 'entregue' THEN 'concluído' ... ELSE 'cancelado' END AS situacao</code>.",
    solucao: "SELECT id, CASE status WHEN 'entregue' THEN 'concluído' WHEN 'enviado' THEN 'a caminho' WHEN 'pendente' THEN 'aguardando' ELSE 'cancelado' END AS situacao FROM pedidos;",
  },
  {
    titulo: "Unindo resultados com UNION",
    capitulo: "Cap. 6 · Working with Sets",
    texto: "Liste o <code>nome</code> dos clientes que moram em <code>São Paulo</code> <strong>ou</strong> têm mais de 35 anos, sem repetir ninguém. Use <code>UNION</code> entre duas consultas.",
    dica: "Cada lado do <code>UNION</code> é um SELECT completo com o mesmo número de colunas; o UNION já remove as duplicadas (quem é de São Paulo e tem mais de 35 aparece uma vez só).",
    solucao: "SELECT nome FROM clientes WHERE cidade = 'São Paulo' UNION SELECT nome FROM clientes WHERE idade > 35;",
  },
  {
    titulo: "Só quem está nos dois: INTERSECT",
    capitulo: "Cap. 6 · The intersect Operator",
    texto: "Liste o <code>nome</code> dos clientes que moram em <code>São Paulo</code> <strong>e</strong> têm mais de 30 anos, usando <code>INTERSECT</code> entre duas consultas.",
    dica: "O <code>INTERSECT</code> devolve só as linhas que aparecem nos dois lados: um SELECT filtra a cidade, o outro filtra a idade.",
    solucao: "SELECT nome FROM clientes WHERE cidade = 'São Paulo' INTERSECT SELECT nome FROM clientes WHERE idade > 30;",
  },
  {
    titulo: "Funções de texto: UPPER e LENGTH",
    capitulo: "Cap. 7 · String Functions",
    texto: "Liste o nome de cada cliente em maiúsculas como <code>nome_maiusculo</code> e quantas letras o nome tem como <code>letras</code>.",
    dica: "<code>UPPER(nome)</code> transforma o texto e <code>LENGTH(nome)</code> conta os caracteres, incluindo o espaço.",
    solucao: "SELECT UPPER(nome) AS nome_maiusculo, LENGTH(nome) AS letras FROM clientes;",
  },
  {
    titulo: "Funções de data: YEAR e MONTH",
    capitulo: "Cap. 7 · Temporal Functions",
    texto: "Liste o <code>id</code> de cada pedido, o ano da <code>data_pedido</code> como <code>ano</code> e o mês como <code>mes</code>.",
    dica: "Datas guardadas como <code>'2026-11-02'</code> podem ser quebradas com <code>YEAR(data_pedido)</code> e <code>MONTH(data_pedido)</code>.",
    solucao: "SELECT id, YEAR(data_pedido) AS ano, MONTH(data_pedido) AS mes FROM pedidos;",
  },
  {
    titulo: "ROLLBACK desfaz tudo",
    capitulo: "Cap. 12 · Transactions",
    texto: "Dentro de uma transação, mude o preço do produto <code>id = 1</code> para <code>1</code>, desfaça com <code>ROLLBACK</code> e mostre <code>nome</code> e <code>preco</code> dele. O preço original tem que voltar.",
    dica: "São 4 comandos separados por <code>;</code> — <code>BEGIN;</code>, o <code>UPDATE</code>, <code>ROLLBACK;</code> e o <code>SELECT</code> final, que é o resultado conferido.",
    solucao: "BEGIN; UPDATE produtos SET preco = 1 WHERE id = 1; ROLLBACK; SELECT nome, preco FROM produtos WHERE id = 1;",
  },
  {
    titulo: "COMMIT confirma a mudança",
    capitulo: "Cap. 12 · Transactions",
    texto: "Dentro de uma transação, baixe o <code>estoque</code> do produto <code>id = 1</code> para <code>139</code>, confirme com <code>COMMIT</code> e mostre <code>nome</code> e <code>estoque</code> dele.",
    dica: "Mesma estrutura do desafio anterior, trocando o <code>ROLLBACK</code> por <code>COMMIT</code>: aí a mudança fica valendo depois da transação.",
    solucao: "BEGIN; UPDATE produtos SET estoque = 139 WHERE id = 1; COMMIT; SELECT nome, estoque FROM produtos WHERE id = 1;",
  },
  {
    titulo: "Criando uma view",
    capitulo: "Cap. 14 · Views",
    texto: "Crie a view <code>clientes_sp</code> com <code>nome</code> e <code>cidade</code> dos clientes de <code>São Paulo</code> e depois liste só o <code>nome</code> a partir da view, em ordem alfabética.",
    dica: "<code>CREATE VIEW clientes_sp AS SELECT ...;</code> guarda a consulta com um nome; depois ela é usada como uma tabela: <code>SELECT nome FROM clientes_sp ORDER BY nome;</code>",
    solucao: "CREATE VIEW clientes_sp AS SELECT nome, cidade FROM clientes WHERE cidade = 'São Paulo'; SELECT nome FROM clientes_sp ORDER BY nome;",
  },
  {
    titulo: "View com JOIN",
    capitulo: "Cap. 14 · Views",
    texto: "Crie a view <code>pedidos_detalhados</code> juntando pedidos, clientes e produtos, com colunas <code>cliente</code>, <code>produto</code> e <code>quantidade</code>. Depois liste as três colunas da view só onde <code>quantidade</code> for 3 ou mais, ordenando por <code>cliente</code>.",
    dica: "A view esconde os dois JOINs: quem consulta depois só escreve <code>SELECT cliente, produto, quantidade FROM pedidos_detalhados WHERE quantidade &gt;= 3 ORDER BY cliente;</code>",
    solucao: "CREATE VIEW pedidos_detalhados AS SELECT clientes.nome AS cliente, produtos.nome AS produto, pedidos.quantidade FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id JOIN produtos ON pedidos.produto_id = produtos.id; SELECT cliente, produto, quantidade FROM pedidos_detalhados WHERE quantidade >= 3 ORDER BY cliente;",
  },
];

/* ---------------- Tokenizador ---------------- */

const PALAVRAS_CHAVE = new Set([
  "SELECT", "FROM", "WHERE", "JOIN", "INNER", "LEFT", "RIGHT", "OUTER", "ON",
  "GROUP", "BY", "HAVING", "ORDER", "ASC", "DESC", "LIMIT", "DISTINCT", "AS",
  "AND", "OR", "NOT", "LIKE", "IN", "BETWEEN", "IS", "NULL", "EXISTS",
  "CASE", "WHEN", "THEN", "ELSE", "END",
  "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
  "UNION", "INTERSECT", "EXCEPT", "ALL",
  "BEGIN", "START", "TRANSACTION", "COMMIT", "ROLLBACK",
  "CREATE", "VIEW", "DROP", "REPLACE", "INDEX",
]);
const AGREGACOES = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX"]);
const FUNCOES = new Set(["UPPER", "LOWER", "LENGTH", "CHAR_LENGTH", "CONCAT", "SUBSTRING", "ROUND", "ABS", "YEAR", "MONTH", "DAY"]);

function tokenizar(sql) {
  const tokens = [];
  let i = 0;
  while (i < sql.length) {
    const c = sql[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === "-" && sql[i + 1] === "-") { while (i < sql.length && sql[i] !== "\n") i++; continue; }
    if (c === "'") {
      let valor = "";
      i++;
      while (i < sql.length && sql[i] !== "'") { valor += sql[i]; i++; }
      if (i >= sql.length) throw new Error("Texto sem aspas de fechamento. Use aspas simples, ex.: 'São Paulo'.");
      i++;
      tokens.push({ tipo: "texto", valor });
      continue;
    }
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(sql[i + 1] || ""))) {
      let numero = "";
      while (i < sql.length && /[0-9.]/.test(sql[i])) { numero += sql[i]; i++; }
      tokens.push({ tipo: "numero", valor: Number(numero) });
      continue;
    }
    if (/[A-Za-z_À-ÿ]/.test(c)) {
      let palavra = "";
      while (i < sql.length && /[A-Za-z0-9_À-ÿ]/.test(sql[i])) { palavra += sql[i]; i++; }
      const maiuscula = palavra.toUpperCase();
      if (PALAVRAS_CHAVE.has(maiuscula) || AGREGACOES.has(maiuscula)) {
        tokens.push({ tipo: "chave", valor: maiuscula });
      } else {
        tokens.push({ tipo: "ident", valor: palavra.toLowerCase() });
      }
      continue;
    }
    const dois = sql.slice(i, i + 2);
    if (["<=", ">=", "<>", "!="].includes(dois)) {
      tokens.push({ tipo: "op", valor: dois === "<>" ? "!=" : dois });
      i += 2;
      continue;
    }
    if ("=<>(),;.*-".includes(c)) {
      tokens.push({ tipo: "op", valor: c });
      i++;
      continue;
    }
    throw new Error(`Caractere inesperado: "${c}".`);
  }
  tokens.push({ tipo: "fim", valor: "" });
  return tokens;
}

/* ---------------- Parser ---------------- */

class Parser {
  constructor(tokens) { this.tokens = tokens; this.pos = 0; }
  atual() { return this.tokens[this.pos]; }
  avancar() { return this.tokens[this.pos++]; }
  ehChave(palavra) { const t = this.atual(); return t.tipo === "chave" && t.valor === palavra; }
  ehOp(op) { const t = this.atual(); return t.tipo === "op" && t.valor === op; }
  aceitarChave(palavra) { if (this.ehChave(palavra)) { this.avancar(); return true; } return false; }
  aceitarOp(op) { if (this.ehOp(op)) { this.avancar(); return true; } return false; }
  esperarChave(palavra) {
    if (!this.aceitarChave(palavra)) throw new Error(`Esperava ${palavra}, mas encontrei "${this.atual().valor || "fim da consulta"}".`);
  }
  esperarOp(op) {
    if (!this.aceitarOp(op)) throw new Error(`Esperava "${op}", mas encontrei "${this.atual().valor || "fim da consulta"}".`);
  }
  esperarIdent(descricao) {
    const t = this.atual();
    if (t.tipo !== "ident") throw new Error(`Esperava ${descricao}, mas encontrei "${t.valor || "fim da consulta"}".`);
    this.avancar();
    return t.valor;
  }

  // coluna, tabela.coluna, tabela.* ou *
  coluna() {
    if (this.aceitarOp("*")) return { tipo: "estrela", tabela: null };
    const primeira = this.esperarIdent("um nome de coluna");
    if (this.aceitarOp(".")) {
      if (this.aceitarOp("*")) return { tipo: "estrela", tabela: primeira };
      const segunda = this.esperarIdent("um nome de coluna depois do ponto");
      return { tipo: "coluna", tabela: primeira, nome: segunda };
    }
    return { tipo: "coluna", tabela: null, nome: primeira };
  }

  subquery() {
    // já consumiu o "(" — espera SELECT ... ")"
    const comando = this.select();
    this.esperarOp(")");
    return { tipo: "subquery", comando };
  }

  caso() {
    this.esperarChave("CASE");
    let base = null;
    if (!this.ehChave("WHEN")) base = this.operando();
    const casos = [];
    while (this.aceitarChave("WHEN")) {
      const quando = base ? this.operando() : this.condicao();
      this.esperarChave("THEN");
      casos.push({ quando, entao: this.operando() });
    }
    if (casos.length === 0) throw new Error("CASE precisa de pelo menos um WHEN ... THEN ...");
    let senao = null;
    if (this.aceitarChave("ELSE")) senao = this.operando();
    this.esperarChave("END");
    return { tipo: "caso", base, casos, senao };
  }

  operando() {
    const t = this.atual();
    if (this.ehChave("CASE")) return this.caso();
    if (this.ehOp("(") && this.tokens[this.pos + 1]?.valor === "SELECT") {
      this.avancar();
      return this.subquery();
    }
    if (t.tipo === "texto") { this.avancar(); return { tipo: "literal", valor: t.valor }; }
    if (t.tipo === "numero") { this.avancar(); return { tipo: "literal", valor: t.valor }; }
    if (this.ehChave("NULL")) { this.avancar(); return { tipo: "literal", valor: null }; }
    if (t.tipo === "chave" && AGREGACOES.has(t.valor)) return this.agregacao();
    if (t.tipo === "ident" && FUNCOES.has(t.valor.toUpperCase()) && this.tokens[this.pos + 1]?.valor === "(") return this.funcao();
    if (this.ehOp("-")) {
      this.avancar();
      const numero = this.atual();
      if (numero.tipo !== "numero") throw new Error("Esperava um número depois do sinal de menos.");
      this.avancar();
      return { tipo: "literal", valor: -numero.valor };
    }
    return this.coluna();
  }

  agregacao() {
    const funcao = this.avancar().valor; // COUNT, SUM, AVG, MIN, MAX
    this.esperarOp("(");
    let argumento;
    if (this.aceitarOp("*")) {
      if (funcao !== "COUNT") throw new Error(`Só COUNT aceita *. Use ${funcao}(coluna).`);
      argumento = null;
    } else {
      argumento = this.coluna();
    }
    this.esperarOp(")");
    return { tipo: "agregacao", funcao, argumento };
  }

  funcao() {
    const nome = this.avancar().valor.toUpperCase();
    this.esperarOp("(");
    const argumentos = [this.operando()];
    while (this.aceitarOp(",")) argumentos.push(this.operando());
    this.esperarOp(")");
    return { tipo: "funcao", nome, argumentos };
  }

  itemSelect() {
    const t = this.atual();
    let item;
    if (t.tipo === "chave" && AGREGACOES.has(t.valor)) {
      item = this.agregacao();
    } else if (this.ehChave("CASE")) {
      item = this.caso();
    } else if (t.tipo === "ident" && FUNCOES.has(t.valor.toUpperCase()) && this.tokens[this.pos + 1]?.valor === "(") {
      item = this.funcao();
    } else if (t.tipo === "texto" || t.tipo === "numero") {
      item = this.operando();
    } else {
      item = this.coluna();
    }
    let alias = null;
    if (this.aceitarChave("AS")) {
      alias = this.esperarIdent("um apelido depois de AS");
    } else if (this.atual().tipo === "ident") {
      alias = this.avancar().valor;
    }
    return { ...item, alias };
  }

  condicao() { return this.ou(); }

  ou() {
    let esquerda = this.e();
    while (this.aceitarChave("OR")) {
      esquerda = { tipo: "ou", esquerda, direita: this.e() };
    }
    return esquerda;
  }

  e() {
    let esquerda = this.primaria();
    while (this.aceitarChave("AND")) {
      esquerda = { tipo: "e", esquerda, direita: this.primaria() };
    }
    return esquerda;
  }

  primaria() {
    if (this.aceitarChave("NOT")) return { tipo: "nao", valor: this.primaria() };
    if (this.aceitarChave("EXISTS")) {
      this.esperarOp("(");
      return { tipo: "existe", subquery: this.subquery() };
    }
    if (this.ehOp("(") && this.tokens[this.pos + 1]?.valor !== "SELECT" && this.aceitarOp("(")) {
      const dentro = this.condicao();
      this.esperarOp(")");
      return dentro;
    }
    const esquerda = this.operando();

    if (this.aceitarChave("IS")) {
      const negado = this.aceitarChave("NOT");
      this.esperarChave("NULL");
      return { tipo: "ehNulo", esquerda, negado };
    }
    if (this.aceitarChave("LIKE")) {
      return { tipo: "like", esquerda, direita: this.operando() };
    }
    if (this.aceitarChave("IN")) {
      this.esperarOp("(");
      if (this.ehChave("SELECT")) {
        return { tipo: "inSubquery", esquerda, subquery: this.subquery() };
      }
      const valores = [this.operando()];
      while (this.aceitarOp(",")) valores.push(this.operando());
      this.esperarOp(")");
      return { tipo: "in", esquerda, valores };
    }
    if (this.aceitarChave("BETWEEN")) {
      const minimo = this.operando();
      this.esperarChave("AND");
      const maximo = this.operando();
      return { tipo: "between", esquerda, minimo, maximo };
    }
    const op = this.atual();
    if (op.tipo === "op" && ["=", "!=", "<", ">", "<=", ">="].includes(op.valor)) {
      this.avancar();
      return { tipo: "comparacao", op: op.valor, esquerda, direita: this.operando() };
    }
    throw new Error(`Condição incompleta perto de "${this.atual().valor || "fim da consulta"}". Ex.: WHERE idade > 18.`);
  }

  selectNucleo() {
    this.esperarChave("SELECT");
    const distinto = this.aceitarChave("DISTINCT");
    const itens = [this.itemSelect()];
    while (this.aceitarOp(",")) itens.push(this.itemSelect());

    this.esperarChave("FROM");
    const tabela = this.esperarIdent("o nome da tabela depois de FROM");

    const joins = [];
    while (this.ehChave("JOIN") || this.ehChave("INNER") || this.ehChave("LEFT") || this.ehChave("RIGHT")) {
      let tipoJoin = "inner";
      if (this.aceitarChave("LEFT")) tipoJoin = "left";
      else if (this.aceitarChave("RIGHT")) tipoJoin = "right";
      else this.aceitarChave("INNER");
      this.aceitarChave("OUTER");
      this.esperarChave("JOIN");
      const tabelaJoin = this.esperarIdent("o nome da tabela do JOIN");
      this.esperarChave("ON");
      const condicaoJoin = this.condicao();
      joins.push({ tabela: tabelaJoin, condicao: condicaoJoin, tipoJoin });
    }

    let onde = null;
    if (this.aceitarChave("WHERE")) onde = this.condicao();

    let agrupar = [];
    if (this.aceitarChave("GROUP")) {
      this.esperarChave("BY");
      agrupar.push(this.coluna());
      while (this.aceitarOp(",")) agrupar.push(this.coluna());
    }

    let tendo = null;
    if (this.aceitarChave("HAVING")) tendo = this.condicao();

    return { tipo: "select", distinto, itens, tabela, joins, onde, agrupar, tendo, ordenar: [], limite: null };
  }

  // SELECT completo: núcleo, operações de conjunto (cap. 6) e,
  // por fim, ORDER BY / LIMIT valendo para o resultado inteiro.
  select() {
    let comando = this.selectNucleo();
    while (this.ehChave("UNION") || this.ehChave("INTERSECT") || this.ehChave("EXCEPT")) {
      const operador = this.avancar().valor;
      const manterDuplicadas = operador === "UNION" && this.aceitarChave("ALL");
      const direita = this.selectNucleo();
      comando = { tipo: "conjunto", operador, manterDuplicadas, esquerda: comando, direita, ordenar: [], limite: null };
    }

    if (this.aceitarChave("ORDER")) {
      this.esperarChave("BY");
      do {
        const coluna = this.coluna();
        let direcao = "ASC";
        if (this.aceitarChave("DESC")) direcao = "DESC";
        else this.aceitarChave("ASC");
        comando.ordenar.push({ coluna, direcao });
      } while (this.aceitarOp(","));
    }

    if (this.aceitarChave("LIMIT")) {
      const t = this.atual();
      if (t.tipo !== "numero" || !Number.isInteger(t.valor) || t.valor < 0) {
        throw new Error("LIMIT precisa de um número inteiro, ex.: LIMIT 5.");
      }
      this.avancar();
      comando.limite = t.valor;
    }

    return comando;
  }

  insert() {
    this.esperarChave("INSERT");
    this.esperarChave("INTO");
    const tabela = this.esperarIdent("o nome da tabela");
    let colunas = null;
    if (this.aceitarOp("(")) {
      colunas = [this.esperarIdent("um nome de coluna")];
      while (this.aceitarOp(",")) colunas.push(this.esperarIdent("um nome de coluna"));
      this.esperarOp(")");
    }
    this.esperarChave("VALUES");
    const linhas = [];
    do {
      this.esperarOp("(");
      const valores = [this.operando()];
      while (this.aceitarOp(",")) valores.push(this.operando());
      this.esperarOp(")");
      linhas.push(valores);
    } while (this.aceitarOp(","));
    return { tipo: "insert", tabela, colunas, linhas };
  }

  update() {
    this.esperarChave("UPDATE");
    const tabela = this.esperarIdent("o nome da tabela");
    this.esperarChave("SET");
    const atribuicoes = [];
    do {
      const coluna = this.esperarIdent("o nome da coluna");
      this.esperarOp("=");
      atribuicoes.push({ coluna, valor: this.operando() });
    } while (this.aceitarOp(","));
    let onde = null;
    if (this.aceitarChave("WHERE")) onde = this.condicao();
    return { tipo: "update", tabela, atribuicoes, onde };
  }

  delete() {
    this.esperarChave("DELETE");
    this.esperarChave("FROM");
    const tabela = this.esperarIdent("o nome da tabela");
    let onde = null;
    if (this.aceitarChave("WHERE")) onde = this.condicao();
    return { tipo: "delete", tabela, onde };
  }

  transacao() {
    if (this.aceitarChave("BEGIN")) {
      this.aceitarChave("TRANSACTION");
      return { tipo: "begin" };
    }
    if (this.aceitarChave("START")) {
      this.esperarChave("TRANSACTION");
      return { tipo: "begin" };
    }
    if (this.aceitarChave("COMMIT")) return { tipo: "commit" };
    this.esperarChave("ROLLBACK");
    return { tipo: "rollback" };
  }

  criar() {
    this.esperarChave("CREATE");
    const substituir = this.aceitarChave("OR") ? (this.esperarChave("REPLACE"), true) : false;
    if (this.aceitarChave("VIEW")) {
      const nome = this.esperarIdent("o nome da view");
      this.esperarChave("AS");
      return { tipo: "createView", nome, substituir, consulta: this.select() };
    }
    if (this.aceitarChave("INDEX")) {
      const nome = this.esperarIdent("o nome do índice");
      this.esperarChave("ON");
      const tabela = this.esperarIdent("o nome da tabela");
      this.esperarOp("(");
      const coluna = this.esperarIdent("o nome da coluna");
      this.esperarOp(")");
      return { tipo: "createIndex", nome, tabela, coluna };
    }
    throw new Error("Só dá para criar VIEW ou INDEX aqui. Ex.: CREATE VIEW clientes_sp AS SELECT ...;");
  }

  apagarView() {
    this.esperarChave("DROP");
    this.esperarChave("VIEW");
    return { tipo: "dropView", nome: this.esperarIdent("o nome da view") };
  }

  comando() {
    let resultado;
    if (this.ehChave("SELECT")) resultado = this.select();
    else if (this.ehChave("INSERT")) resultado = this.insert();
    else if (this.ehChave("UPDATE")) resultado = this.update();
    else if (this.ehChave("DELETE")) resultado = this.delete();
    else if (this.ehChave("BEGIN") || this.ehChave("START") || this.ehChave("COMMIT") || this.ehChave("ROLLBACK")) resultado = this.transacao();
    else if (this.ehChave("CREATE")) resultado = this.criar();
    else if (this.ehChave("DROP")) resultado = this.apagarView();
    else throw new Error("Comece com SELECT, INSERT, UPDATE, DELETE, BEGIN, CREATE VIEW ou DROP VIEW.");
    return resultado;
  }

  // Vários comandos separados por ; (transações e views precisam disso).
  comandos() {
    const lista = [];
    while (this.atual().tipo !== "fim") {
      if (this.aceitarOp(";")) continue;
      lista.push(this.comando());
      if (this.atual().tipo !== "fim" && !this.ehOp(";")) {
        throw new Error(`Não entendi a parte "${this.atual().valor}". Separe os comandos com ; e confira a sintaxe.`);
      }
    }
    if (lista.length === 0) throw new Error("Escreva uma consulta primeiro. Ex.: SELECT * FROM clientes;");
    return lista;
  }
}

/* ---------------- Execução ---------------- */

// Views, índices e a foto da transação vivem fora das tabelas,
// ligados ao objeto do banco (cap. 12 a 14).
const viewsPorBanco = new WeakMap();
const indicesPorBanco = new WeakMap();
const transacaoPorBanco = new WeakMap();

function viewsDoBanco(banco) {
  if (!viewsPorBanco.has(banco)) viewsPorBanco.set(banco, new Map());
  return viewsPorBanco.get(banco);
}

function linhasQualificadas(banco, tabela) {
  const view = viewsDoBanco(banco).get(tabela);
  if (view) {
    const resultado = executarSelect(view, banco);
    return resultado.linhas.map((valores) => {
      const qualificada = {};
      resultado.colunas.forEach((coluna, i) => { qualificada[`${tabela}.${coluna}`] = valores[i]; });
      return qualificada;
    });
  }
  if (!Object.prototype.hasOwnProperty.call(banco, tabela)) {
    const disponiveis = [...Object.keys(banco), ...viewsDoBanco(banco).keys()].join(", ");
    throw new Error(`Tabela "${tabela}" não existe. Tabelas e views disponíveis: ${disponiveis}.`);
  }
  return banco[tabela].map((linha) => {
    const qualificada = {};
    for (const [coluna, valor] of Object.entries(linha)) {
      qualificada[`${tabela}.${coluna}`] = valor;
    }
    return qualificada;
  });
}

function valorColuna(linha, coluna) {
  if (coluna.tabela) {
    const chave = `${coluna.tabela}.${coluna.nome}`;
    if (!(chave in linha)) throw new Error(`Coluna "${chave}" não existe nesta consulta.`);
    return linha[chave];
  }
  const candidatas = Object.keys(linha).filter((chave) => chave.endsWith(`.${coluna.nome}`));
  if (candidatas.length === 0) throw new Error(`Coluna "${coluna.nome}" não existe nesta consulta.`);
  if (candidatas.length > 1) {
    throw new Error(`Coluna "${coluna.nome}" é ambígua (existe em ${candidatas.map((c) => c.split(".")[0]).join(" e ")}). Escreva tabela.${coluna.nome}.`);
  }
  return linha[candidatas[0]];
}

function valorOperando(operando, linha, grupo, banco) {
  if (operando.tipo === "literal") return operando.valor;
  if (operando.tipo === "coluna") return valorColuna(linha, operando);
  if (operando.tipo === "agregacao") return valorAgregacao(operando, grupo || [linha]);
  if (operando.tipo === "caso") {
    for (const { quando, entao } of operando.casos) {
      const bateu = operando.base
        ? comparar(valorOperando(operando.base, linha, grupo, banco), "=", valorOperando(quando, linha, grupo, banco))
        : avaliar(quando, linha, grupo, banco);
      if (bateu) return valorOperando(entao, linha, grupo, banco);
    }
    return operando.senao ? valorOperando(operando.senao, linha, grupo, banco) : null;
  }
  if (operando.tipo === "funcao") {
    const valores = operando.argumentos.map((arg) => valorOperando(arg, linha, grupo, banco));
    if (valores.some((v) => v === null || v === undefined)) return null;
    switch (operando.nome) {
      case "UPPER": return String(valores[0]).toUpperCase();
      case "LOWER": return String(valores[0]).toLowerCase();
      case "LENGTH":
      case "CHAR_LENGTH": return String(valores[0]).length;
      case "CONCAT": return valores.map(String).join("");
      case "SUBSTRING": {
        const inicio = Math.max(0, Number(valores[1]) - 1);
        return valores.length > 2
          ? String(valores[0]).slice(inicio, inicio + Number(valores[2]))
          : String(valores[0]).slice(inicio);
      }
      case "ROUND": {
        const casas = valores.length > 1 ? Number(valores[1]) : 0;
        const fator = 10 ** casas;
        return Math.round(Number(valores[0]) * fator) / fator;
      }
      case "ABS": return Math.abs(Number(valores[0]));
      case "YEAR": return Number(String(valores[0]).slice(0, 4));
      case "MONTH": return Number(String(valores[0]).slice(5, 7));
      case "DAY": return Number(String(valores[0]).slice(8, 10));
      default: throw new Error(`Função ${operando.nome} não suportada.`);
    }
  }
  if (operando.tipo === "subquery") {
    const resultado = executarSelect(operando.comando, banco, linha);
    return resultado.linhas.length > 0 ? resultado.linhas[0][0] : null;
  }
  throw new Error("Expressão não suportada aqui.");
}

function valorAgregacao(agregacao, grupo) {
  const { funcao, argumento } = agregacao;
  if (funcao === "COUNT" && !argumento) return grupo.length;
  const valores = grupo
    .map((linha) => valorColuna(linha, argumento))
    .filter((valor) => valor !== null && valor !== undefined);
  if (funcao === "COUNT") return valores.length;
  if (valores.length === 0) return null;
  if (funcao === "SUM") return valores.reduce((soma, v) => soma + Number(v), 0);
  if (funcao === "AVG") return valores.reduce((soma, v) => soma + Number(v), 0) / valores.length;
  if (funcao === "MIN") return valores.reduce((a, b) => (b < a ? b : a));
  if (funcao === "MAX") return valores.reduce((a, b) => (b > a ? b : a));
  throw new Error(`Função ${funcao} não suportada.`);
}

function comparar(a, op, b) {
  if (a === null || a === undefined || b === null || b === undefined) return false;
  switch (op) {
    case "=": return a === b || String(a) === String(b);
    case "!=": return !(a === b || String(a) === String(b));
    case "<": return a < b;
    case ">": return a > b;
    case "<=": return a <= b;
    case ">=": return a >= b;
    default: return false;
  }
}

function avaliar(condicao, linha, grupo, banco) {
  switch (condicao.tipo) {
    case "e": return avaliar(condicao.esquerda, linha, grupo, banco) && avaliar(condicao.direita, linha, grupo, banco);
    case "ou": return avaliar(condicao.esquerda, linha, grupo, banco) || avaliar(condicao.direita, linha, grupo, banco);
    case "nao": return !avaliar(condicao.valor, linha, grupo, banco);
    case "comparacao":
      return comparar(
        valorOperando(condicao.esquerda, linha, grupo, banco),
        condicao.op,
        valorOperando(condicao.direita, linha, grupo, banco)
      );
    case "like": {
      const texto = String(valorOperando(condicao.esquerda, linha, grupo, banco) ?? "");
      const padrao = String(valorOperando(condicao.direita, linha, grupo, banco) ?? "");
      const regex = new RegExp(
        "^" + padrao.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$",
        "i"
      );
      return regex.test(texto);
    }
    case "in": {
      const valor = valorOperando(condicao.esquerda, linha, grupo, banco);
      return condicao.valores.some((item) => comparar(valor, "=", valorOperando(item, linha, grupo, banco)));
    }
    case "inSubquery": {
      const valor = valorOperando(condicao.esquerda, linha, grupo, banco);
      const resultado = executarSelect(condicao.subquery.comando, banco, linha);
      return resultado.linhas.some((linhaSub) => comparar(valor, "=", linhaSub[0]));
    }
    case "existe": {
      const resultado = executarSelect(condicao.subquery.comando, banco, linha);
      return resultado.linhas.length > 0;
    }
    case "between": {
      const valor = valorOperando(condicao.esquerda, linha, grupo, banco);
      return comparar(valor, ">=", valorOperando(condicao.minimo, linha, grupo, banco)) &&
             comparar(valor, "<=", valorOperando(condicao.maximo, linha, grupo, banco));
    }
    case "ehNulo": {
      const valor = valorOperando(condicao.esquerda, linha, grupo, banco);
      const ehNulo = valor === null || valor === undefined;
      return condicao.negado ? !ehNulo : ehNulo;
    }
    default:
      throw new Error("Condição não suportada.");
  }
}

function nomeItem(item) {
  if (item.alias) return item.alias;
  if (item.tipo === "agregacao") {
    return `${item.funcao}(${item.argumento ? item.argumento.nome : "*"})`;
  }
  if (item.tipo === "caso") return "case";
  if (item.tipo === "funcao") return `${item.nome}(${item.argumentos.map((a) => a.nome || "?").join(", ")})`;
  if (item.tipo === "literal") return String(item.valor);
  return item.nome;
}

function expandirItens(itens, linhaExemplo) {
  const expandidos = [];
  for (const item of itens) {
    if (item.tipo === "estrela") {
      const chaves = Object.keys(linhaExemplo).filter(
        (chave) => !item.tabela || chave.startsWith(`${item.tabela}.`)
      );
      if (chaves.length === 0) throw new Error("Nada para selecionar com * nesta consulta.");
      for (const chave of chaves) {
        const [tabela, nome] = chave.split(".");
        expandidos.push({ tipo: "coluna", tabela, nome, alias: null });
      }
    } else {
      expandidos.push(item);
    }
  }
  return expandidos;
}

function executarSelect(comando, banco, linhaExterna = null) {
  if (comando.tipo === "conjunto") {
    const esquerda = executarSelect(comando.esquerda, banco, linhaExterna);
    const direita = executarSelect(comando.direita, banco, linhaExterna);
    if (esquerda.colunas.length !== direita.colunas.length) {
      throw new Error(
        `Os dois lados do ${comando.operador} precisam ter o mesmo número de colunas ` +
        `(${esquerda.colunas.length} de um lado, ${direita.colunas.length} do outro).`
      );
    }
    const chave = (linha) => JSON.stringify(linha);
    const chavesDireita = new Set(direita.linhas.map(chave));
    let linhas;
    if (comando.operador === "UNION" && comando.manterDuplicadas) {
      linhas = [...esquerda.linhas, ...direita.linhas];
    } else if (comando.operador === "UNION") {
      const vistas = new Set();
      linhas = [...esquerda.linhas, ...direita.linhas].filter((linha) => {
        if (vistas.has(chave(linha))) return false;
        vistas.add(chave(linha));
        return true;
      });
    } else if (comando.operador === "INTERSECT") {
      const vistas = new Set();
      linhas = esquerda.linhas.filter((linha) => {
        if (!chavesDireita.has(chave(linha)) || vistas.has(chave(linha))) return false;
        vistas.add(chave(linha));
        return true;
      });
    } else { // EXCEPT
      const vistas = new Set();
      linhas = esquerda.linhas.filter((linha) => {
        if (chavesDireita.has(chave(linha)) || vistas.has(chave(linha))) return false;
        vistas.add(chave(linha));
        return true;
      });
    }

    if (comando.ordenar.length > 0) {
      linhas = [...linhas].sort((a, b) => {
        for (const { coluna, direcao } of comando.ordenar) {
          const indice = esquerda.colunas.indexOf(coluna.nome);
          if (indice < 0) throw new Error(`Coluna "${coluna.nome}" não existe no resultado do ${comando.operador}. Ordene por uma das colunas selecionadas.`);
          if (a[indice] < b[indice]) return direcao === "DESC" ? 1 : -1;
          if (a[indice] > b[indice]) return direcao === "DESC" ? -1 : 1;
        }
        return 0;
      });
    }
    if (comando.limite !== null) linhas = linhas.slice(0, comando.limite);

    return {
      colunas: esquerda.colunas,
      linhas,
      mensagem: `${linhas.length} linha(s) retornada(s).`,
    };
  }

  let linhas = linhasQualificadas(banco, comando.tabela);
  if (linhaExterna) linhas = linhas.map((linha) => ({ ...linhaExterna, ...linha }));

  for (const join of comando.joins) {
    const linhasJoin = linhasQualificadas(banco, join.tabela);
    const combinadas = [];
    const direitaCombinou = new Set();
    const colunasDireita = linhasJoin.length > 0 ? Object.keys(linhasJoin[0]) : [];
    const colunasEsquerda = linhas.length > 0 ? Object.keys(linhas[0]) : [];
    const nulos = (colunas) => Object.fromEntries(colunas.map((coluna) => [coluna, null]));

    for (const esquerda of linhas) {
      let combinou = false;
      linhasJoin.forEach((direita, indice) => {
        const combinada = { ...esquerda, ...direita };
        if (avaliar(join.condicao, combinada, null, banco)) {
          combinadas.push(combinada);
          combinou = true;
          direitaCombinou.add(indice);
        }
      });
      if (!combinou && join.tipoJoin === "left") {
        combinadas.push({ ...esquerda, ...nulos(colunasDireita) });
      }
    }
    if (join.tipoJoin === "right") {
      linhasJoin.forEach((direita, indice) => {
        if (!direitaCombinou.has(indice)) {
          combinadas.push({ ...nulos(colunasEsquerda), ...direita });
        }
      });
    }
    linhas = combinadas;
  }

  if (comando.onde) linhas = linhas.filter((linha) => avaliar(comando.onde, linha, null, banco));

  const temAgregacao = comando.itens.some((item) => item.tipo === "agregacao");
  const agrupando = comando.agrupar.length > 0 || temAgregacao;

  let grupos;
  if (agrupando) {
    const mapa = new Map();
    for (const linha of linhas) {
      const chave = comando.agrupar.map((coluna) => String(valorColuna(linha, coluna))).join("\u0001");
      if (!mapa.has(chave)) mapa.set(chave, []);
      mapa.get(chave).push(linha);
    }
    grupos = [...mapa.values()];
    if (grupos.length === 0 && comando.agrupar.length === 0) grupos = [[]];
  } else {
    grupos = linhas.map((linha) => [linha]);
  }

  if (comando.tendo) {
    grupos = grupos.filter((grupo) => grupo.length > 0 && avaliar(comando.tendo, grupo[0], grupo, banco));
  }

  const linhaExemplo = grupos.find((grupo) => grupo.length > 0)?.[0] || linhasQualificadas(banco, comando.tabela)[0] || {};
  const itens = expandirItens(comando.itens, linhaExemplo);
  const colunas = itens.map(nomeItem);

  let resultado = grupos.map((grupo) => {
    const linha = grupo[0] || {};
    const valores = itens.map((item) => {
      if (item.tipo === "agregacao") return valorAgregacao(item, grupo);
      if (["caso", "subquery", "literal", "funcao"].includes(item.tipo)) return valorOperando(item, linha, grupo, banco);
      return valorColuna(linha, item);
    });
    return { valores, linha, grupo };
  });

  if (comando.distinto) {
    const vistos = new Set();
    resultado = resultado.filter(({ valores }) => {
      const chave = JSON.stringify(valores);
      if (vistos.has(chave)) return false;
      vistos.add(chave);
      return true;
    });
  }

  if (comando.ordenar.length > 0) {
    resultado.sort((a, b) => {
      for (const { coluna, direcao } of comando.ordenar) {
        const indiceAlias = colunas.indexOf(coluna.nome);
        const va = !coluna.tabela && indiceAlias >= 0 ? a.valores[indiceAlias] : valorColuna(a.linha, coluna);
        const vb = !coluna.tabela && indiceAlias >= 0 ? b.valores[indiceAlias] : valorColuna(b.linha, coluna);
        if (va < vb) return direcao === "DESC" ? 1 : -1;
        if (va > vb) return direcao === "DESC" ? -1 : 1;
      }
      return 0;
    });
  }

  if (comando.limite !== null) resultado = resultado.slice(0, comando.limite);

  return {
    colunas,
    linhas: resultado.map(({ valores }) => valores),
    mensagem: `${resultado.length} linha(s) retornada(s).`,
  };
}

// Constraints do cap. 13: regras que o banco impõe a cada linha.
function validarLinha(tabela, linha, banco, indiceIgnorado = -1) {
  const erro = (msg) => { throw new Error(`Constraint violada em ${tabela}: ${msg}`); };
  if (linha.id !== null && linha.id !== undefined) {
    const duplicado = banco[tabela].some((outra, i) => i !== indiceIgnorado && outra.id === linha.id);
    if (duplicado) erro(`já existe uma linha com id = ${linha.id} (chave primária é única).`);
  }
  if ("nome" in linha && (linha.nome === null || linha.nome === "")) erro("nome não pode ser vazio (NOT NULL).");
  if (tabela === "clientes" && linha.idade !== null && (linha.idade < 0 || linha.idade > 120)) {
    erro(`idade ${linha.idade} fora do intervalo 0 a 120 (CHECK).`);
  }
  if (tabela === "produtos") {
    if (linha.preco !== null && linha.preco < 0) erro(`preço ${linha.preco} é negativo (CHECK preco >= 0).`);
    if (linha.estoque !== null && linha.estoque < 0) erro(`estoque ${linha.estoque} é negativo (CHECK estoque >= 0).`);
  }
  if (tabela === "pedidos") {
    if (linha.quantidade !== null && linha.quantidade <= 0) erro(`quantidade ${linha.quantidade} precisa ser maior que zero (CHECK).`);
    if (linha.cliente_id !== null && !banco.clientes.some((c) => c.id === linha.cliente_id)) {
      erro(`cliente_id ${linha.cliente_id} não existe em clientes (chave estrangeira).`);
    }
    if (linha.produto_id !== null && !banco.produtos.some((pr) => pr.id === linha.produto_id)) {
      erro(`produto_id ${linha.produto_id} não existe em produtos (chave estrangeira).`);
    }
  }
}

function executarInsert(comando, banco) {
  if (!Object.prototype.hasOwnProperty.call(banco, comando.tabela)) {
    throw new Error(`Tabela "${comando.tabela}" não existe.`);
  }
  const tabela = banco[comando.tabela];
  const colunasTabela = tabela.length > 0 ? Object.keys(tabela[0]) : comando.colunas;
  const colunas = comando.colunas || colunasTabela;
  let inseridas = 0;
  for (const valores of comando.linhas) {
    if (valores.length !== colunas.length) {
      throw new Error(`Você informou ${colunas.length} coluna(s), mas ${valores.length} valor(es).`);
    }
    const nova = {};
    for (const coluna of colunasTabela) nova[coluna] = null;
    colunas.forEach((coluna, i) => {
      if (!colunasTabela.includes(coluna)) throw new Error(`Coluna "${coluna}" não existe em ${comando.tabela}.`);
      nova[coluna] = valorOperando(valores[i], {}, null, banco);
    });
    if (nova.id === null || nova.id === undefined) {
      nova.id = tabela.reduce((maior, linha) => Math.max(maior, linha.id || 0), 0) + 1;
    }
    validarLinha(comando.tabela, nova, banco);
    tabela.push(nova);
    inseridas++;
  }
  return { colunas: [], linhas: [], mensagem: `${inseridas} linha(s) inserida(s) em ${comando.tabela}.` };
}

function linhasParaCondicao(banco, tabela) {
  return banco[tabela].map((linha, indice) => {
    const qualificada = {};
    for (const [coluna, valor] of Object.entries(linha)) qualificada[`${tabela}.${coluna}`] = valor;
    return { indice, qualificada };
  });
}

function executarUpdate(comando, banco) {
  if (!Object.prototype.hasOwnProperty.call(banco, comando.tabela)) {
    throw new Error(`Tabela "${comando.tabela}" não existe.`);
  }
  let alteradas = 0;
  for (const { indice, qualificada } of linhasParaCondicao(banco, comando.tabela)) {
    if (!comando.onde || avaliar(comando.onde, qualificada, null, banco)) {
      const original = { ...banco[comando.tabela][indice] };
      try {
        for (const { coluna, valor } of comando.atribuicoes) {
          if (!(coluna in banco[comando.tabela][indice])) {
            throw new Error(`Coluna "${coluna}" não existe em ${comando.tabela}.`);
          }
          banco[comando.tabela][indice][coluna] = valorOperando(valor, qualificada, null, banco);
        }
        validarLinha(comando.tabela, banco[comando.tabela][indice], banco, indice);
      } catch (erro) {
        banco[comando.tabela][indice] = original;
        throw erro;
      }
      alteradas++;
    }
  }
  return { colunas: [], linhas: [], mensagem: `${alteradas} linha(s) atualizada(s) em ${comando.tabela}.` };
}

function executarDelete(comando, banco) {
  if (!Object.prototype.hasOwnProperty.call(banco, comando.tabela)) {
    throw new Error(`Tabela "${comando.tabela}" não existe.`);
  }
  const antes = banco[comando.tabela].length;
  const manter = new Set(
    linhasParaCondicao(banco, comando.tabela)
      .filter(({ qualificada }) => comando.onde && !avaliar(comando.onde, qualificada, null, banco))
      .map(({ indice }) => indice)
  );
  banco[comando.tabela] = comando.onde
    ? banco[comando.tabela].filter((_, indice) => manter.has(indice))
    : [];
  const removidas = antes - banco[comando.tabela].length;
  return { colunas: [], linhas: [], mensagem: `${removidas} linha(s) removida(s) de ${comando.tabela}.` };
}

function clonarBanco(banco) {
  return JSON.parse(JSON.stringify(banco));
}

function executarComando(comando, banco) {
  switch (comando.tipo) {
    case "select":
    case "conjunto": return executarSelect(comando, banco);
    case "insert": return executarInsert(comando, banco);
    case "update": return executarUpdate(comando, banco);
    case "delete": return executarDelete(comando, banco);
    case "begin": {
      if (transacaoPorBanco.has(banco)) throw new Error("Já existe uma transação aberta. Use COMMIT para confirmar ou ROLLBACK para desfazer.");
      transacaoPorBanco.set(banco, { tabelas: clonarBanco(banco), views: new Map(viewsDoBanco(banco)) });
      return { colunas: [], linhas: [], mensagem: "Transação iniciada. COMMIT confirma, ROLLBACK desfaz." };
    }
    case "commit": {
      if (!transacaoPorBanco.has(banco)) throw new Error("Nenhuma transação aberta para confirmar. Comece com BEGIN;");
      transacaoPorBanco.delete(banco);
      return { colunas: [], linhas: [], mensagem: "Transação confirmada (COMMIT)." };
    }
    case "rollback": {
      const foto = transacaoPorBanco.get(banco);
      if (!foto) throw new Error("Nenhuma transação aberta para desfazer. Comece com BEGIN;");
      for (const tabela of Object.keys(banco)) delete banco[tabela];
      Object.assign(banco, clonarBanco(foto.tabelas));
      viewsPorBanco.set(banco, new Map(foto.views));
      transacaoPorBanco.delete(banco);
      return { colunas: [], linhas: [], mensagem: "Transação desfeita (ROLLBACK): os dados voltaram ao BEGIN." };
    }
    case "createView": {
      if (Object.prototype.hasOwnProperty.call(banco, comando.nome)) {
        throw new Error(`Já existe uma tabela chamada "${comando.nome}". Escolha outro nome para a view.`);
      }
      if (viewsDoBanco(banco).has(comando.nome) && !comando.substituir) {
        throw new Error(`A view "${comando.nome}" já existe. Use CREATE OR REPLACE VIEW para trocar a definição.`);
      }
      executarSelect(comando.consulta, banco); // valida a consulta antes de guardar
      viewsDoBanco(banco).set(comando.nome, comando.consulta);
      return { colunas: [], linhas: [], mensagem: `View "${comando.nome}" criada. Consulte como tabela: SELECT * FROM ${comando.nome};` };
    }
    case "dropView": {
      if (!viewsDoBanco(banco).delete(comando.nome)) throw new Error(`View "${comando.nome}" não existe.`);
      return { colunas: [], linhas: [], mensagem: `View "${comando.nome}" apagada.` };
    }
    case "createIndex": {
      if (!Object.prototype.hasOwnProperty.call(banco, comando.tabela)) {
        throw new Error(`Tabela "${comando.tabela}" não existe.`);
      }
      const colunas = banco[comando.tabela].length > 0 ? Object.keys(banco[comando.tabela][0]) : [];
      if (!colunas.includes(comando.coluna)) throw new Error(`Coluna "${comando.coluna}" não existe em ${comando.tabela}.`);
      if (!indicesPorBanco.has(banco)) indicesPorBanco.set(banco, new Set());
      indicesPorBanco.get(banco).add(comando.nome);
      return { colunas: [], linhas: [], mensagem: `Índice "${comando.nome}" criado em ${comando.tabela}(${comando.coluna}). Índice acelera a busca, mas não muda o resultado das consultas.` };
    }
    default: throw new Error("Comando não suportado.");
  }
}

function executarSQL(sql, banco) {
  const texto = String(sql || "").trim();
  if (!texto) throw new Error("Escreva uma consulta primeiro. Ex.: SELECT * FROM clientes;");
  const comandos = new Parser(tokenizar(texto)).comandos();
  let resultado = null;
  for (const comando of comandos) resultado = executarComando(comando, banco);
  if (comandos.length > 1) {
    resultado = { ...resultado, mensagem: `${comandos.length} comandos executados. ${resultado.mensagem}` };
  }
  return resultado;
}

function normalizarValor(valor) {
  if (typeof valor === "number") return Math.round(valor * 100) / 100;
  return valor;
}

function resultadosIguais(a, b, ordenado) {
  if (a.colunas.length !== b.colunas.length) return false;
  const normalizar = (linhas) => linhas.map((linha) => JSON.stringify(linha.map(normalizarValor)));
  const linhasA = normalizar(a.linhas);
  const linhasB = normalizar(b.linhas);
  if (linhasA.length !== linhasB.length) return false;
  if (ordenado) return linhasA.every((linha, i) => linha === linhasB[i]);
  const ordenadasA = [...linhasA].sort();
  const ordenadasB = [...linhasB].sort();
  return ordenadasA.every((linha, i) => linha === ordenadasB[i]);
}

/* ---------------- Interface (só no navegador) ---------------- */

if (typeof document !== "undefined") {
  let banco = bancoInicial();
  let desafioAtual = 0; // -1 = modo livre
  let concluidos = new Set(JSON.parse(localStorage.getItem("sql-na-pratica-concluidos") || "[]"));

  const el = (id) => document.querySelector(id);
  const editor = el("#editor");
  const feedback = el("#feedback");

  function mostrarFeedback(texto, tipo) {
    feedback.textContent = texto;
    feedback.className = `feedback ${tipo || ""}`;
  }

  function atualizarPlacar() {
    el("#xp").textContent = concluidos.size * 10;
    el("#feitos").textContent = `${concluidos.size}/${desafios.length}`;
    el("#barraProgresso").style.width = `${(concluidos.size / desafios.length) * 100}%`;
  }

  function renderizarDesafios() {
    const lista = el("#listaDesafios");
    lista.innerHTML = "";
    desafios.forEach((desafio, indice) => {
      const item = document.createElement("li");
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = [
        indice === desafioAtual ? "ativo" : "",
        concluidos.has(indice) ? "concluido" : "",
      ].join(" ").trim();
      botao.innerHTML = `${indice + 1}. ${desafio.titulo}<small>${desafio.capitulo}</small>`;
      botao.addEventListener("click", () => selecionarDesafio(indice));
      item.append(botao);
      lista.append(item);
    });
  }

  function renderizarSchema() {
    const schema = el("#schema");
    schema.innerHTML = "";
    for (const [tabela, linhas] of Object.entries(banco)) {
      const bloco = document.createElement("div");
      bloco.className = "tabela-schema";
      const colunas = linhas.length > 0 ? Object.keys(linhas[0]).join(", ") : "(vazia)";
      bloco.innerHTML = `<strong>${tabela}</strong> <span>(${linhas.length} linhas)</span><p>${colunas}</p>`;
      schema.append(bloco);
    }
  }

  function selecionarDesafio(indice) {
    desafioAtual = indice;
    const desafio = desafios[indice];
    el("#desafioCapitulo").textContent = desafio.capitulo;
    el("#desafioTitulo").textContent = `${indice + 1}. ${desafio.titulo}`;
    el("#desafioTexto").innerHTML = desafio.texto;
    el("#dica").hidden = true;
    el("#dica").innerHTML = desafio.dica;
    mostrarFeedback("", "");
    renderizarDesafios();
  }

  function modoLivre() {
    desafioAtual = -1;
    el("#desafioCapitulo").textContent = "Modo livre";
    el("#desafioTitulo").textContent = "Experimente à vontade";
    el("#desafioTexto").innerHTML =
      "Teste qualquer consulta: <code>SELECT</code>, <code>JOIN</code>, <code>LEFT JOIN</code>, subqueries, <code>CASE</code>, <code>GROUP BY</code>, " +
      "<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, transações (<code>BEGIN</code>/<code>COMMIT</code>/<code>ROLLBACK</code>) e <code>CREATE VIEW</code>. Vários comandos podem ir separados por <code>;</code>. " +
      "Ex.: <code>SELECT * FROM produtos ORDER BY preco;</code>";
    el("#dica").hidden = true;
    mostrarFeedback("", "");
    renderizarDesafios();
  }

  function formatarValor(valor) {
    if (valor === null || valor === undefined) return "NULL";
    if (typeof valor === "number" && !Number.isInteger(valor)) return valor.toFixed(2);
    return String(valor);
  }

  function mostrarResultado(resultado) {
    const wrap = el("#resultadoWrap");
    el("#resumoResultado").textContent = resultado.mensagem ? `· ${resultado.mensagem}` : "";
    if (resultado.colunas.length === 0) {
      wrap.innerHTML = `<p class="vazio">${resultado.mensagem}</p>`;
      return;
    }
    const tabela = document.createElement("table");
    const cabecalho = document.createElement("thead");
    cabecalho.innerHTML = `<tr>${resultado.colunas.map((c) => `<th>${c}</th>`).join("")}</tr>`;
    const corpo = document.createElement("tbody");
    for (const linha of resultado.linhas) {
      const tr = document.createElement("tr");
      for (const valor of linha) {
        const td = document.createElement("td");
        td.textContent = formatarValor(valor);
        tr.append(td);
      }
      corpo.append(tr);
    }
    tabela.append(cabecalho, corpo);
    wrap.innerHTML = "";
    wrap.append(tabela);
    if (resultado.linhas.length === 0) {
      wrap.insertAdjacentHTML("beforeend", '<p class="vazio">Nenhuma linha encontrada.</p>');
    }
  }

  function executar() {
    try {
      const resultado = executarSQL(editor.value, banco);
      mostrarResultado(resultado);
      mostrarFeedback(`✓ ${resultado.mensagem}`, "ok");
      renderizarSchema();
      return resultado;
    } catch (erro) {
      mostrarFeedback(`⚠ ${erro.message}`, "erro");
      return null;
    }
  }

  function verificar() {
    if (desafioAtual < 0) {
      mostrarFeedback("Você está no modo livre. Escolha um desafio na lista para verificar a resposta.", "info");
      return;
    }
    const desafio = desafios[desafioAtual];
    try {
      const bancoLimpo = bancoInicial();
      const esperado = executarSQL(desafio.solucao, bancoLimpo);
      const obtido = executarSQL(editor.value, bancoInicial());
      mostrarResultado(obtido);
      const ordenado = /order\s+by/i.test(desafio.solucao);
      if (resultadosIguais(obtido, esperado, ordenado)) {
        const jaTinha = concluidos.has(desafioAtual);
        concluidos.add(desafioAtual);
        localStorage.setItem("sql-na-pratica-concluidos", JSON.stringify([...concluidos]));
        atualizarPlacar();
        renderizarDesafios();
        mostrarFeedback(
          jaTinha
            ? "✓ Correto de novo! Esse desafio já estava concluído."
            : `🎉 Correto! +10 XP. ${concluidos.size === desafios.length ? "Você completou todos os desafios!" : "Escolha o próximo na lista."}`,
          "ok"
        );
      } else {
        mostrarFeedback(
          `Quase! Sua consulta retornou ${obtido.linhas.length} linha(s) e ${obtido.colunas.length} coluna(s); ` +
          `o esperado é ${esperado.linhas.length} linha(s) e ${esperado.colunas.length} coluna(s). Confira a dica e tente de novo.`,
          "erro"
        );
      }
    } catch (erro) {
      mostrarFeedback(`⚠ ${erro.message}`, "erro");
    }
  }

  el("#btnExecutar").addEventListener("click", executar);
  el("#btnVerificar").addEventListener("click", verificar);
  el("#btnLimpar").addEventListener("click", () => { editor.value = ""; editor.focus(); });
  el("#btnDica").addEventListener("click", () => {
    if (desafioAtual >= 0) el("#dica").hidden = !el("#dica").hidden;
  });
  el("#btnSolucao").addEventListener("click", () => {
    if (desafioAtual >= 0) {
      editor.value = desafios[desafioAtual].solucao;
      mostrarFeedback("Solução colocada no editor. Execute, entenda cada parte e depois tente escrever do seu jeito.", "info");
    }
  });
  el("#btnLivre").addEventListener("click", modoLivre);
  el("#btnResetBanco").addEventListener("click", () => {
    banco = bancoInicial();
    renderizarSchema();
    mostrarFeedback("Banco restaurado para os dados originais.", "info");
  });
  editor.addEventListener("keydown", (evento) => {
    if ((evento.ctrlKey || evento.metaKey) && evento.key === "Enter") {
      evento.preventDefault();
      executar();
    }
    if (evento.key === "Tab") {
      evento.preventDefault();
      const inicio = editor.selectionStart;
      editor.setRangeText("  ", inicio, editor.selectionEnd, "end");
    }
  });

  selecionarDesafio(0);
  renderizarSchema();
  atualizarPlacar();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { bancoInicial, desafios, executarSQL, resultadosIguais };
}
