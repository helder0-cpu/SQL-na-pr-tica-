const { test } = require("node:test");
const assert = require("node:assert/strict");
const { bancoInicial, desafios, executarSQL, resultadosIguais } = require("../script.js");

test("SELECT simples retorna colunas e linhas", () => {
  const r = executarSQL("SELECT nome, cidade FROM clientes;", bancoInicial());
  assert.deepEqual(r.colunas, ["nome", "cidade"]);
  assert.equal(r.linhas.length, 13);
});

test("WHERE com texto filtra corretamente", () => {
  const r = executarSQL("SELECT nome FROM clientes WHERE cidade = 'São Paulo';", bancoInicial());
  assert.equal(r.linhas.length, 4);
});

test("ORDER BY DESC + LIMIT", () => {
  const r = executarSQL("SELECT nome, preco FROM produtos ORDER BY preco DESC LIMIT 1;", bancoInicial());
  assert.deepEqual(r.linhas[0], ["Cadeira Gamer", 1299.9]);
});

test("JOIN de três tabelas com aliases", () => {
  const r = executarSQL(desafios[8].solucao, bancoInicial());
  assert.deepEqual(r.colunas, ["cliente", "produto", "quantidade"]);
  assert.equal(r.linhas.length, 16);
});

test("GROUP BY com COUNT e HAVING", () => {
  const r = executarSQL(
    "SELECT cidade, COUNT(*) AS total FROM clientes GROUP BY cidade HAVING COUNT(*) > 1;",
    bancoInicial()
  );
  assert.ok(r.linhas.every((linha) => linha[1] > 1));
  assert.equal(r.linhas.length, 4);
});

test("coluna ambígua gera erro explicativo", () => {
  assert.throws(
    () => executarSQL("SELECT id FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id;", bancoInicial()),
    /ambígua/
  );
});

test("INSERT, UPDATE e DELETE alteram o banco em memória", () => {
  const banco = bancoInicial();
  executarSQL("INSERT INTO clientes (nome, cidade, idade) VALUES ('Maria Teste', 'Santos', 44);", banco);
  assert.equal(banco.clientes.length, 14);
  assert.equal(banco.clientes[13].id, 14);

  executarSQL("UPDATE clientes SET cidade = 'Campinas' WHERE nome = 'Maria Teste';", banco);
  assert.equal(banco.clientes[13].cidade, "Campinas");

  executarSQL("DELETE FROM clientes WHERE nome = 'Maria Teste';", banco);
  assert.equal(banco.clientes.length, 13);
});

test("todas as soluções dos desafios executam sem erro", () => {
  for (const desafio of desafios) {
    const r = executarSQL(desafio.solucao, bancoInicial());
    assert.ok(r.linhas.length > 0, `Desafio sem resultado: ${desafio.titulo}`);
  }
});

test("resultadosIguais ignora ordem quando não há ORDER BY", () => {
  const a = executarSQL("SELECT cidade FROM clientes;", bancoInicial());
  const b = executarSQL("SELECT cidade FROM clientes ORDER BY cidade;", bancoInicial());
  assert.equal(resultadosIguais(a, b, false), true);
  assert.equal(resultadosIguais(a, b, true), false);
});

test("subquery com IN (cap. 9)", () => {
  const r = executarSQL(desafios[14].solucao, bancoInicial());
  assert.deepEqual(r.linhas, [["Diego Santos"]]);
});

test("subquery escalar com AVG (cap. 9)", () => {
  const r = executarSQL(desafios[15].solucao, bancoInicial());
  assert.equal(r.linhas.length, 3);
  assert.ok(r.linhas.every((linha) => linha[1] > 300));
});

test("EXISTS correlacionada (cap. 9)", () => {
  const r = executarSQL(
    "SELECT nome FROM clientes WHERE EXISTS (SELECT 1 FROM pedidos WHERE pedidos.cliente_id = clientes.id AND pedidos.status = 'cancelado');",
    bancoInicial()
  );
  assert.deepEqual(r.linhas, [["Diego Santos"]]);
});

test("LEFT JOIN mantém cliente sem pedido com NULL (cap. 10)", () => {
  const r = executarSQL(desafios[16].solucao, bancoInicial());
  assert.equal(r.linhas.length, 17);
  assert.ok(r.linhas.some((linha) => linha[0] === "Marina Duarte" && linha[1] === null));
});

test("LEFT JOIN + IS NULL acha produto nunca vendido (cap. 10)", () => {
  const r = executarSQL(desafios[17].solucao, bancoInicial());
  assert.deepEqual(r.linhas, [["Suporte para Notebook"]]);
});

test("CASE pesquisado classifica por faixa de preço (cap. 11)", () => {
  const r = executarSQL(desafios[18].solucao, bancoInicial());
  const faixas = Object.fromEntries(r.linhas);
  assert.equal(faixas["Cadeira Gamer"], "premium");
  assert.equal(faixas["Teclado Mecânico RGB"], "intermediário");
  assert.equal(faixas["Fone Bluetooth Air31"], "econômico");
});

test("CASE simples traduz o status (cap. 11)", () => {
  const r = executarSQL(desafios[19].solucao, bancoInicial());
  assert.equal(r.linhas.length, 16);
  assert.deepEqual(r.linhas[7], [8, "cancelado"]);
  assert.deepEqual(r.linhas[15], [16, "aguardando"]);
});

test("UNION remove duplicadas (cap. 6)", () => {
  const r = executarSQL(desafios[20].solucao, bancoInicial());
  assert.equal(r.linhas.length, 6);
  assert.equal(new Set(r.linhas.map((l) => l[0])).size, 6);
});

test("INTERSECT devolve só quem está nos dois lados (cap. 6)", () => {
  const r = executarSQL(desafios[21].solucao, bancoInicial());
  assert.deepEqual(r.linhas, [["Carla Mendes"]]);
});

test("UNION ALL mantém duplicadas e EXCEPT subtrai (cap. 6)", () => {
  const todos = executarSQL(
    "SELECT cidade FROM clientes WHERE cidade = 'Santos' UNION ALL SELECT cidade FROM clientes WHERE cidade = 'Santos';",
    bancoInicial()
  );
  assert.equal(todos.linhas.length, 2);
  const resto = executarSQL(
    "SELECT nome FROM clientes WHERE cidade = 'São Paulo' EXCEPT SELECT nome FROM clientes WHERE idade > 30 ORDER BY nome;",
    bancoInicial()
  );
  assert.deepEqual(resto.linhas, [["Ana Souza"], ["Felipe Alves"], ["Helder Costa"]]);
});

test("UNION com colunas diferentes gera erro explicativo (cap. 6)", () => {
  assert.throws(
    () => executarSQL("SELECT nome, idade FROM clientes UNION SELECT nome FROM clientes;", bancoInicial()),
    /mesmo número de colunas/
  );
});

test("funções de texto UPPER e LENGTH (cap. 7)", () => {
  const r = executarSQL(desafios[22].solucao, bancoInicial());
  assert.deepEqual(r.colunas, ["nome_maiusculo", "letras"]);
  assert.deepEqual(r.linhas[0], ["ANA SOUZA", 9]);
});

test("funções de data YEAR e MONTH (cap. 7)", () => {
  const r = executarSQL(desafios[23].solucao, bancoInicial());
  assert.equal(r.linhas.length, 16);
  assert.deepEqual(r.linhas[0], [1, 2026, 11]);
  assert.deepEqual(r.linhas[15], [16, 2026, 12]);
});

test("CONCAT e ROUND no modo livre (cap. 7)", () => {
  const r = executarSQL(
    "SELECT CONCAT(nome, '!') AS rotulo, ROUND(preco) AS preco_redondo FROM produtos ORDER BY preco DESC LIMIT 1;",
    bancoInicial()
  );
  assert.deepEqual(r.linhas, [["Cadeira Gamer!", 1300]]);
});

test("ROLLBACK desfaz o UPDATE da transação (cap. 12)", () => {
  const banco = bancoInicial();
  const r = executarSQL(desafios[24].solucao, banco);
  assert.deepEqual(r.linhas, [["Fone Bluetooth Air31", 89.9]]);
  assert.equal(banco.produtos[0].preco, 89.9);
});

test("COMMIT confirma o UPDATE da transação (cap. 12)", () => {
  const banco = bancoInicial();
  const r = executarSQL(desafios[25].solucao, banco);
  assert.deepEqual(r.linhas, [["Fone Bluetooth Air31", 139]]);
  assert.equal(banco.produtos[0].estoque, 139);
});

test("COMMIT/ROLLBACK sem BEGIN geram erro explicativo (cap. 12)", () => {
  assert.throws(() => executarSQL("COMMIT;", bancoInicial()), /Nenhuma transação aberta/);
  assert.throws(() => executarSQL("ROLLBACK;", bancoInicial()), /Nenhuma transação aberta/);
  assert.throws(() => executarSQL("BEGIN; BEGIN;", bancoInicial()), /Já existe uma transação aberta/);
});

test("constraints barram preço negativo, FK inválida e id duplicado (cap. 13)", () => {
  const banco = bancoInicial();
  assert.throws(
    () => executarSQL("UPDATE produtos SET preco = -5 WHERE id = 1;", banco),
    /Constraint violada.*CHECK preco >= 0/
  );
  assert.equal(banco.produtos[0].preco, 89.9);
  assert.throws(
    () => executarSQL("INSERT INTO pedidos (cliente_id, produto_id, quantidade, data_pedido, status) VALUES (999, 1, 1, '2026-12-19', 'pendente');", banco),
    /chave estrangeira/
  );
  assert.throws(
    () => executarSQL("INSERT INTO clientes (id, nome, cidade, idade) VALUES (1, 'Clone', 'Santos', 30);", banco),
    /chave primária é única/
  );
});

test("CREATE INDEX valida tabela e coluna (cap. 13)", () => {
  const r = executarSQL("CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);", bancoInicial());
  assert.match(r.mensagem, /Índice "idx_pedidos_cliente" criado/);
  assert.throws(
    () => executarSQL("CREATE INDEX idx_x ON pedidos (nao_existe);", bancoInicial()),
    /não existe em pedidos/
  );
});

test("CREATE VIEW e consulta na view (cap. 14)", () => {
  const r = executarSQL(desafios[26].solucao, bancoInicial());
  assert.deepEqual(r.linhas, [["Ana Souza"], ["Carla Mendes"], ["Felipe Alves"], ["Helder Costa"]]);
});

test("view com JOIN esconde as junções (cap. 14)", () => {
  const r = executarSQL(desafios[27].solucao, bancoInicial());
  assert.equal(r.linhas.length, 4);
  assert.ok(r.linhas.every((linha) => linha[2] >= 3));
});

test("view duplicada pede OR REPLACE e DROP VIEW apaga (cap. 14)", () => {
  const banco = bancoInicial();
  executarSQL("CREATE VIEW clientes_sp AS SELECT nome FROM clientes WHERE cidade = 'São Paulo';", banco);
  assert.throws(
    () => executarSQL("CREATE VIEW clientes_sp AS SELECT nome FROM clientes;", banco),
    /OR REPLACE/
  );
  executarSQL("CREATE OR REPLACE VIEW clientes_sp AS SELECT nome FROM clientes WHERE cidade = 'Curitiba';", banco);
  assert.equal(executarSQL("SELECT nome FROM clientes_sp;", banco).linhas.length, 2);
  executarSQL("DROP VIEW clientes_sp;", banco);
  assert.throws(() => executarSQL("SELECT nome FROM clientes_sp;", banco), /não existe/);
});
