const { test } = require("node:test");
const assert = require("node:assert/strict");
const { analisarEmpates, resolverNucleo } = require("../quiz-pago-desempate.js");

const dentro = (o) => o;
const fora = (o) => o;

test("sem empate: núcleo é o 1º e complementares são 2º e 3º de cada camada", () => {
  const d = { Rainha: 9, Anciã: 6, Mãe: 4, Donzela: 1 };
  const f = { Governante: 8, Sábia: 5, Criadora: 3, Rebelde: 2 };
  assert.deepEqual(analisarEmpates(d, f), []);
  const r = resolverNucleo(d, f, [], "u1");
  assert.equal(r.dentro.nucleo, "Rainha");
  assert.deepEqual(r.dentro.complementares, ["Anciã", "Mãe"]);
  assert.equal(r.fora.nucleo, "Governante");
  assert.deepEqual(r.fora.complementares, ["Sábia", "Criadora"]);
});

test("empate no topo de dentro gera 1 pergunta com todas as empatadas", () => {
  const d = { Rainha: 7, Anciã: 7, Mãe: 4 };
  const f = { Governante: 8, Sábia: 5, Criadora: 3 };
  const e = analisarEmpates(d, f);
  assert.equal(e.length, 1);
  assert.equal(e[0].camada, "dentro");
  assert.equal(e[0].tipo, "topo");
  assert.deepEqual(e[0].candidatas.sort(), ["Anciã", "Rainha"]);
});

test("a resposta do desempate decide o núcleo, e a outra vira complementar", () => {
  const d = { Rainha: 7, Anciã: 7, Mãe: 4 };
  const f = { Governante: 8, Sábia: 5, Criadora: 3 };
  const r = resolverNucleo(d, f, [{ camada: "dentro", tipo: "topo", escolhida: "Anciã" }], "u1");
  assert.equal(r.dentro.nucleo, "Anciã");
  assert.deepEqual(r.dentro.complementares, ["Rainha", "Mãe"]);
});

test("prioridade: topo de dentro, topo de fora, depois fronteira; máximo de 3 perguntas", () => {
  const d = { Rainha: 7, Anciã: 7, Mãe: 4, Donzela: 4, Amante: 4 };
  const f = { Governante: 8, Sábia: 8, Criadora: 3, Rebelde: 3, Maga: 3 };
  const e = analisarEmpates(d, f);
  assert.equal(e.length, 3);
  assert.deepEqual(e.map((x) => `${x.camada}:${x.tipo}`), ["dentro:topo", "fora:topo", "dentro:fronteira"]);
});

test("empate de fronteira só conta se cruza o corte do 3º lugar", () => {
  const d = { Rainha: 9, Anciã: 6, Mãe: 4, Donzela: 4 };
  const f = { Governante: 8, Sábia: 5, Criadora: 3 };
  const e = analisarEmpates(d, f);
  assert.equal(e.length, 1);
  assert.equal(e[0].tipo, "fronteira");
  assert.deepEqual(e[0].candidatas.sort(), ["Donzela", "Mãe"]);
});

test("empate entre o 2º e o 3º lugar não gera pergunta (os dois entram)", () => {
  const d = { Rainha: 9, Anciã: 5, Mãe: 5, Donzela: 1 };
  const f = { Governante: 8, Sábia: 5, Criadora: 3 };
  assert.deepEqual(analisarEmpates(d, f), []);
});

test("pontuação zero nunca vira complementar", () => {
  const d = { Rainha: 9, Anciã: 0, Mãe: 0 };
  const f = { Governante: 8, Sábia: 0 };
  const r = resolverNucleo(d, f, [], "u1");
  assert.deepEqual(r.dentro.complementares, []);
  assert.deepEqual(r.fora.complementares, []);
});

test("empate que sobra sem pergunta é resolvido por sorteio fixo pelo id da conta", () => {
  const d = { Rainha: 7, Anciã: 7 };
  const f = { Governante: 5 };
  const a = resolverNucleo(d, f, [], "conta-A");
  const b = resolverNucleo(d, f, [], "conta-A");
  assert.equal(a.dentro.nucleo, b.dentro.nucleo);
  assert.ok(["Rainha", "Anciã"].includes(a.dentro.nucleo));
});

test("resposta do topo vence a da fronteira (4 empatadas no topo): a escolha principal nunca é cancelada", () => {
  const d = { Rainha: 5, Anciã: 5, Mãe: 5, Donzela: 5 };
  const f = { Governante: 5 };
  const respostas = [
    { camada: "dentro", tipo: "topo", escolhida: "Rainha" },
    { camada: "dentro", tipo: "fronteira", escolhida: "Anciã" }
  ];
  for (const conta of ["a", "b", "c", "d", "e", "f", "g", "h"]) {
    const r = resolverNucleo(d, f, respostas, conta);
    assert.equal(r.dentro.nucleo, "Rainha", `conta ${conta}`);
  }
});

test("resposta de fronteira decide quem fica entre as complementares, sem tirar o núcleo", () => {
  const d = { Rainha: 9, Anciã: 6, Mãe: 4, Donzela: 4 };
  const f = { Governante: 8 };
  const r = resolverNucleo(d, f, [{ camada: "dentro", tipo: "fronteira", escolhida: "Donzela" }], "u1");
  assert.equal(r.dentro.nucleo, "Rainha");
  assert.deepEqual(r.dentro.complementares, ["Anciã", "Donzela"]);
});
