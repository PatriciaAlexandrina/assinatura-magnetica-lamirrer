const { test } = require("node:test");
const assert = require("node:assert/strict");
const { GRUPOS_ALMA, nucleoAlmaRestrito } = require("../quiz-pago-nucleo.js");

test("grupos de Alma batem com o mapeamento do MPM.md", () => {
  assert.deepEqual(GRUPOS_ALMA.N, ["Mãe", "Curadora", "Sacerdotisa"]);
  assert.deepEqual(GRUPOS_ALMA.A, ["Anciã", "Feiticeira", "Rainha", "Selvagem"]);
  assert.deepEqual(GRUPOS_ALMA.C, ["Donzela", "Guerreira", "Amante"]);
});

test("escolhe o núcleo só entre os arquétipos do grupo travado", () => {
  const scores = { "Mãe": 1, "Curadora": 5, "Sacerdotisa": 2, "Rainha": 9, "Donzela": 9 };
  const resultado = nucleoAlmaRestrito(scores, "N");
  assert.equal(resultado.nucleo, "Curadora");
});

test("ignora pontuação mais alta fora do grupo travado", () => {
  const scores = { "Mãe": 1, "Curadora": 2, "Sacerdotisa": 0, "Rainha": 100 };
  const resultado = nucleoAlmaRestrito(scores, "N");
  assert.notEqual(resultado.nucleo, "Rainha");
  assert.equal(resultado.nucleo, "Curadora");
});

test("complementares são o 2º e 3º lugar dentro do grupo", () => {
  const scores = { "Anciã": 5, "Feiticeira": 3, "Rainha": 1, "Selvagem": 0 };
  const resultado = nucleoAlmaRestrito(scores, "A");
  assert.equal(resultado.nucleo, "Anciã");
  assert.deepEqual(resultado.complementares, ["Feiticeira", "Rainha"]);
});

test("arquétipo sem pontuação (undefined) conta como zero", () => {
  const scores = { "Donzela": 3 };
  const resultado = nucleoAlmaRestrito(scores, "C");
  assert.equal(resultado.nucleo, "Donzela");
  assert.deepEqual(resultado.complementares.sort(), ["Amante", "Guerreira"]);
});

test("lança erro se a letra do grupo não existir", () => {
  assert.throws(() => nucleoAlmaRestrito({}, "X"), /desconhecida/);
});
