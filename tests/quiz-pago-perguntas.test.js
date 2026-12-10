const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  PERGUNTAS_FUNCIONA, PERGUNTAS_MENSAGEM, PERGUNTAS_LIMITES,
  embaralhar, alternarMarcacao
} = require("../quiz-pago-perguntas.js");

const ALMA = ["Donzela","Amante","Mãe","Rainha","Feiticeira","Anciã","Sacerdotisa","Guerreira","Curadora","Selvagem"];
const PERSONA = ["Governante","Criadora","Cuidadora","Rebelde","Boba da Corte","Maga","Inocente","Heroína","Sábia","Exploradora","Mulher Comum","Amante Externa"];

test("mantém o gabarito do MPM: 10 + 10 perguntas, mesma ordem de arquétipos", () => {
  assert.equal(PERGUNTAS_FUNCIONA.length, 10);
  assert.equal(PERGUNTAS_MENSAGEM.length, 10);
  PERGUNTAS_FUNCIONA.forEach((p) => assert.deepEqual(p.options.map((o) => o.a), ALMA, p.q));
  PERGUNTAS_MENSAGEM.forEach((p) => assert.deepEqual(p.options.map((o) => o.a), PERSONA, p.q));
});

test("três perguntas de limite, a última de escolha única", () => {
  assert.deepEqual(PERGUNTAS_LIMITES.map((p) => p.chave), ["divulgacao", "entrega", "tempo"]);
  assert.deepEqual(PERGUNTAS_LIMITES.map((p) => p.multipla), [true, true, false]);
});

test("embaralhar devolve todos os índices originais, sem repetir", () => {
  const ordem = embaralhar(12);
  assert.deepEqual([...ordem].sort((a, b) => a - b), [...Array(12).keys()]);
});

test("'Nenhuma dessas' exclui as outras marcações e vice-versa", () => {
  assert.deepEqual(alternarMarcacao(["Ao vivo"], "Nenhuma dessas"), ["Nenhuma dessas"]);
  assert.deepEqual(alternarMarcacao(["Nenhuma dessas"], "Ao vivo"), ["Ao vivo"]);
  assert.deepEqual(alternarMarcacao(["Ao vivo"], "Ao vivo"), []);
});
