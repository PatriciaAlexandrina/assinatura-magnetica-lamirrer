const { test } = require("node:test");
const assert = require("node:assert/strict");
const { salvarResposta, MENSAGEM_LIMITE, MENSAGEM_FALHA } = require("../quiz-pago-salvar.js");

const clienteCom = (resultado) => ({
  from: (tabela) => {
    assert.equal(tabela, "quiz_pago_respostas");
    return { insert: async () => resultado };
  }
});

test("salvou: devolve ok", async () => {
  const r = await salvarResposta(clienteCom({ error: null }), { a: 1 });
  assert.deepEqual(r, { ok: true });
});

test("limite de tentativas do banco vira mensagem própria, sem culpar a cliente", async () => {
  const r = await salvarResposta(clienteCom({ error: { code: "P0001", message: "limite_tentativas" } }), {});
  assert.equal(r.ok, false);
  assert.equal(r.tipo, "limite");
  assert.equal(r.mensagem, MENSAGEM_LIMITE);
  assert.match(MENSAGEM_LIMITE, /resultado mais recente/);
});

test("outro erro do banco NÃO pode parecer sucesso: devolve falha com nova tentativa", async () => {
  const r = await salvarResposta(clienteCom({ error: { code: "42501", message: "permission denied" } }), {});
  assert.equal(r.ok, false);
  assert.equal(r.tipo, "falha");
  assert.equal(r.mensagem, MENSAGEM_FALHA);
  assert.match(MENSAGEM_FALHA, /nada se perdeu/i);
});

test("exceção de rede também vira falha, nunca sucesso", async () => {
  const cliente = { from: () => ({ insert: async () => { throw new Error("offline"); } }) };
  const r = await salvarResposta(cliente, {});
  assert.equal(r.ok, false);
  assert.equal(r.tipo, "falha");
});
