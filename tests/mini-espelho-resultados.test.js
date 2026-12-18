const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const { MINI_ESPELHO_RESULTADOS } = require("../mini-espelho-resultados.js");

test("os três resultados existem com todas as partes", () => {
  for (const k of ["N", "A", "C"]) {
    for (const campo of ["titulo", "corpo", "luz", "frase", "porque"]) {
      assert.ok(MINI_ESPELHO_RESULTADOS[k][campo].length > 10, k + "." + campo);
    }
  }
});

test("a página usa o arquivo único de resultados", () => {
  const html = fs.readFileSync(__dirname + "/../mini-espelho.html", "utf8");
  assert.match(html, /src="mini-espelho-resultados\.js"/);
  assert.match(html, /const RESULTADOS = MINI_ESPELHO_RESULTADOS;/);
});

test("a função de e-mail está em dia com os resultados", () => {
  const caminho = __dirname + "/../supabase/functions/mini-espelho-email/index.ts";
  if (!fs.existsSync(caminho)) return; // a função mora só no computador da Patrícia
  const ts = fs.readFileSync(caminho, "utf8");
  for (const k of ["N", "A", "C"]) assert.ok(ts.includes(JSON.stringify(MINI_ESPELHO_RESULTADOS[k].porque)), "desatualizada: rode scripts/montar-funcao-mini-espelho-email.js");
});

test("gênero: escolhe feminino ou masculino e não deixa marcador sobrando", () => {
  const { MINI_ESPELHO_RESULTADOS: R, generoTexto } = require("../mini-espelho-resultados.js");
  const { MINI_ESPELHO_QUESTIONS: Q } = require("../mini-espelho-engine.js");
  assert.equal(generoTexto("Você é d{as|os|as pessoas} que", "m"), "Você é dos que");
  assert.equal(generoTexto("Você é d{as|os|as pessoas} que", "f"), "Você é das que");
  assert.equal(generoTexto("Você é d{as|os|as pessoas} que", "n"), "Você é das pessoas que");
  const textos = [];
  Object.values(R).forEach((r) => Object.values(r).forEach((t) => textos.push(t)));
  Q.forEach((q) => { textos.push(q.q); q.options.forEach((o) => textos.push(o.t)); });
  ["f", "m", "n"].forEach((gen) => textos.forEach((t) => assert.ok(!/[{}|]/.test(generoTexto(t, gen)), t)));
});
