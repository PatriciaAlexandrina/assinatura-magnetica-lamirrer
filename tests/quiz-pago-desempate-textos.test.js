const { test } = require("node:test");
const assert = require("node:assert/strict");
const { DESCRICOES_DESEMPATE } = require("../quiz-pago-desempate-textos.js");
const { PERGUNTAS_FUNCIONA, PERGUNTAS_MENSAGEM } = require("../quiz-pago-perguntas.js");

const nomes = (lista) => new Set(lista.flatMap((p) => p.options.map((o) => o.a)));

test("há uma descrição para cada figura de dentro e de fora", () => {
  assert.deepEqual(new Set(Object.keys(DESCRICOES_DESEMPATE.dentro)), nomes(PERGUNTAS_FUNCIONA));
  assert.deepEqual(new Set(Object.keys(DESCRICOES_DESEMPATE.fora)), nomes(PERGUNTAS_MENSAGEM));
});

test("as descrições não expõem o método nem o nome da própria figura", () => {
  const proibidas = /arquétipo|MPM|PIFO|Inteligência|(?<!à )\bforça\b|complementar|núcleo|persona/i;
  for (const camada of ["dentro", "fora"]) {
    for (const [nome, texto] of Object.entries(DESCRICOES_DESEMPATE[camada])) {
      assert.ok(texto.length > 300, `${nome} curta demais`);
      assert.ok(!proibidas.test(texto), `${nome} usa palavra do método`);
      assert.ok(!texto.includes(nome.replace(" Externa", "")), `${nome} cita o próprio nome`);
    }
  }
});
