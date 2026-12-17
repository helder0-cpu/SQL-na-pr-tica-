const { test } = require("node:test");
const assert = require("node:assert/strict");
const { bancoInicial, desafios, executarSQL, resultadosIguais } = require("../script.js");

test("SELECT simples retorna colunas e linhas", () => {
  const r = executarSQL("SELECT nome, cidade FROM clientes;", bancoInicial());
  assert.deepEqual(r.colunas, ["nome", "cidade"]);
  assert.equal(r.linhas.length, 12);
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
  assert.equal(banco.clientes.length, 13);
  assert.equal(banco.clientes[12].id, 13);

  executarSQL("UPDATE clientes SET cidade = 'Campinas' WHERE nome = 'Maria Teste';", banco);
  assert.equal(banco.clientes[12].cidade, "Campinas");

  executarSQL("DELETE FROM clientes WHERE nome = 'Maria Teste';", banco);
  assert.equal(banco.clientes.length, 12);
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
