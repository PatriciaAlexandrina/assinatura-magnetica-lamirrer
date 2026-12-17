const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  MINI_ESPELHO_QUESTIONS,
  scoreMiniEspelho,
  forcaDominante
} = require("../mini-espelho-engine.js");

test("conta 1 ponto por resposta na força certa", () => {
  const answers = [0, 2, 1, 2, 1, 1];
  const scores = scoreMiniEspelho(answers);
  assert.equal(scores.N, 3);
  assert.equal(scores.A, 2);
  assert.equal(scores.C, 1);
});

test("ignora perguntas não respondidas (null)", () => {
  const answers = [0, null, null, null, null, null];
  const scores = scoreMiniEspelho(answers);
  assert.equal(scores.N, 1);
  assert.equal(scores.A, 0);
  assert.equal(scores.C, 0);
});

test("força dominante é a de maior pontuação", () => {
  assert.equal(forcaDominante({ N: 1, A: 4, C: 2 }), "A");
});

test("em empate, prioriza na ordem N, A, C", () => {
  assert.equal(forcaDominante({ N: 2, A: 2, C: 0 }), "N");
  assert.equal(forcaDominante({ N: 0, A: 2, C: 2 }), "A");
});

test("todas as 10 perguntas têm exatamente as 3 forças (N, A, C)", () => {
  MINI_ESPELHO_QUESTIONS.forEach((q) => {
    const letras = q.options.map((o) => o.a).sort();
    assert.deepEqual(letras, ["A", "C", "N"]);
  });
});

test("o teste tem 10 perguntas", () => {
  assert.equal(MINI_ESPELHO_QUESTIONS.length, 10);
});
