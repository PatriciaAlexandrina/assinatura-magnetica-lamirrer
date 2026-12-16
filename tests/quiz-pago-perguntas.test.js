const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  PERGUNTAS_FUNCIONA, PERGUNTAS_MENSAGEM, PERGUNTAS_LIMITES, TEXTO_LIVRE_LIMITES, nomeDoTipo,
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

test("as três primeiras perguntas de limite, a terceira de escolha única", () => {
  assert.deepEqual(PERGUNTAS_LIMITES.slice(0, 3).map((p) => p.chave), ["divulgacao", "entrega", "tempo"]);
  assert.deepEqual(PERGUNTAS_LIMITES.slice(0, 3).map((p) => p.multipla), [true, true, false]);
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

test("quarta pergunta de contexto: o que ela já tem ou já vendeu (12 formatos + Nenhum ainda)", () => {
  const p = PERGUNTAS_LIMITES.find((x) => x.chave === "ja_tem");
  assert.ok(p, "pergunta ja_tem não existe");
  assert.equal(p.multipla, true);
  assert.equal(p.q, "Qual destes você já tem ou já vendeu?");
  assert.equal(p.options.length, 13);
  assert.equal(p.options[p.options.length - 1], "Nenhum ainda");
  assert.ok(p.options.includes("Serviço feito para a cliente (execução)"));
  assert.ok(p.options.includes("Produto físico ou kit"));
});

test("as quatro perguntas seguem a ordem: divulgação, entrega, tempo, o que já tem", () => {
  assert.deepEqual(PERGUNTAS_LIMITES.map((p) => p.chave), ["divulgacao", "entrega", "tempo", "ja_tem"]);
});

test("'Nenhum ainda' também exclui as outras marcações e vice-versa", () => {
  assert.deepEqual(alternarMarcacao(["Curso gravado"], "Nenhum ainda"), ["Nenhum ainda"]);
  assert.deepEqual(alternarMarcacao(["Nenhum ainda"], "Curso gravado"), ["Curso gravado"]);
});

test("texto livre é obrigatório (14/12), com redação positiva", () => {
  assert.equal(TEXTO_LIVRE_LIMITES.q, "Com as suas palavras: o que mais pesa na sua rotina de trabalho hoje?");
  assert.equal(TEXTO_LIVRE_LIMITES.opcional, false);
});

test("campo aberto exige pelo menos 3 palavras de verdade", () => {
  const { textoAbertoValido } = require("../quiz-pago-perguntas.js");
  assert.equal(textoAbertoValido(""), false);
  assert.equal(textoAbertoValido("   "), false);
  assert.equal(textoAbertoValido("nada"), false);
  assert.equal(textoAbertoValido("... - ok"), false);
  assert.equal(textoAbertoValido("Cresci vendo minha mãe costurar"), true);
});

test("tipos das Inteligências ganham nome no lugar da letra", () => {
  assert.equal(nomeDoTipo("autoral", "a"), "metodo");
  assert.equal(nomeDoTipo("autoral", "b"), "combinacao");
  assert.equal(nomeDoTipo("autoral", "c"), "formato");
  assert.equal(nomeDoTipo("autoral", "d"), "olhar");
  assert.equal(nomeDoTipo("ancestral", "a"), "vivencia");
  assert.equal(nomeDoTipo("ancestral", "b"), "trajetoria");
  assert.equal(nomeDoTipo("ancestral", "c"), "heranca");
  assert.equal(nomeDoTipo("ancestral", "d"), "travessia");
  assert.equal(nomeDoTipo("afetiva", "a"), "acolhimento");
  assert.equal(nomeDoTipo("afetiva", "b"), "intensidade");
  assert.equal(nomeDoTipo("afetiva", "c"), "vibracao");
  assert.equal(nomeDoTipo("afetiva", "d"), "serenidade");
});

test("tipo desconhecido gera erro em vez de gravar lixo", () => {
  assert.throws(() => nomeDoTipo("autoral", "z"), /desconhecido/);
  assert.throws(() => nomeDoTipo("outra", "a"), /desconhecido/);
});
