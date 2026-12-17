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
