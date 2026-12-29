const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  TITULOS_SECOES, dividirResultado, podeRefazer, serializarProgresso, restaurarProgresso
} = require("../quiz-pago-area.js");

test("14 títulos aprovados, sem palavras do método", () => {
  assert.equal(TITULOS_SECOES.length, 14);
  assert.equal(TITULOS_SECOES[0], "De onde a gente parte");
  assert.equal(TITULOS_SECOES[13], "Uma carta para você");
  assert.ok(!/arquétipo|força|complementar|núcleo|persona|MPM|PIFO/i.test(TITULOS_SECOES.join(" ")));
});

test("divide o texto pelos marcadores e põe o título aprovado em cada seção", () => {
  const texto = "[[SECAO:1]]\nPrimeira.\n[[SECAO:2]]\nSegunda **negrito**.\n[[SECAO:3]]\nTerceira.";
  const s = dividirResultado(texto);
  assert.equal(s.length, 3);
  assert.equal(s[0].n, 1);
  assert.equal(s[0].titulo, "De onde a gente parte");
  assert.equal(s[0].corpo, "Primeira.");
  assert.equal(s[1].titulo, "O que brilha em você e o que pede cuidado");
  assert.equal(s[2].corpo, "Terceira.");
});

test("texto vazio ou sem marcador devolve lista vazia, nunca quebra", () => {
  assert.deepEqual(dividirResultado(""), []);
  assert.deepEqual(dividirResultado(null), []);
  assert.deepEqual(dividirResultado("só texto solto"), []);
});

test("marcador fora de 1 a 14 é ignorado", () => {
  const s = dividirResultado("[[SECAO:15]]\nx\n[[SECAO:2]]\ny");
  assert.equal(s.length, 1);
  assert.equal(s[0].n, 2);
});

const agora = new Date("2026-12-13T12:00:00Z");
const diasAtras = (d) => new Date(agora.getTime() - d * 86400000).toISOString();

test("pode refazer com menos de 3 tentativas nos últimos 30 dias", () => {
  const r = podeRefazer([diasAtras(2), diasAtras(10)], agora);
  assert.equal(r.pode, true);
  assert.equal(r.restantes, 1);
});

test("com 3 tentativas na janela não pode, e diz quando libera (30 dias após a mais antiga)", () => {
  const r = podeRefazer([diasAtras(1), diasAtras(5), diasAtras(20)], agora);
  assert.equal(r.pode, false);
  assert.equal(r.restantes, 0);
  assert.equal(new Date(r.liberaEm).toISOString().slice(0, 10), "2026-12-23");
});

test("tentativas com mais de 30 dias não contam", () => {
  const r = podeRefazer([diasAtras(31), diasAtras(40), diasAtras(50)], agora);
  assert.equal(r.pode, true);
  assert.equal(r.restantes, 3);
});

test("progresso guarda só o que é resposta, não o usuário nem mensagens", () => {
  const estado = {
    step: "soul", soulIdx: 3, soulAnswers: [1, 2, 3, null], user: { id: "u" }, msgEntrada: "x", ordens: { a: [1] },
    camada0: { nome: "Ana", whatsapp: "11", area: "x", oQueFaz: "y" }, limites: { divulgacao: ["Ao vivo"] }
  };
  const p = serializarProgresso(estado);
  assert.equal(p.passo, "soul");
  assert.equal(p.estado.soulIdx, 3);
  assert.equal(p.estado.user, undefined);
  assert.equal(p.estado.msgEntrada, undefined);
  assert.equal(p.estado.ordens, undefined);
  assert.equal(p.estado.camada0.nome, "Ana");
});

test("restaurar devolve o estado salvo sobre o estado novo e o passo", () => {
  const novo = { step: "camada0", soulIdx: 0, soulAnswers: [], user: { id: "u" } };
  const r = restaurarProgresso(novo, { passo: "soul", estado: { soulIdx: 3, soulAnswers: [1, 2, 3] } });
  assert.equal(r.step, "soul");
  assert.equal(r.soulIdx, 3);
  assert.deepEqual(r.user, { id: "u" });
});

const { validarCorrecaoDados, extrasValidos } = require("../quiz-pago-area.js");

test("correção de dados: exige WhatsApp, área e o que faz", () => {
  assert.deepEqual(validarCorrecaoDados({ whatsapp: "11999999999", area: "nutrição", oQueFaz: "consultas" }), []);
  const erros = validarCorrecaoDados({ whatsapp: "", area: " ", oQueFaz: "" });
  assert.equal(erros.length, 3);
});

test("correção de dados: WhatsApp precisa ter dígitos suficientes", () => {
  assert.equal(validarCorrecaoDados({ whatsapp: "123", area: "a", oQueFaz: "b" }).length, 1);
  assert.deepEqual(validarCorrecaoDados({ whatsapp: "(11) 99999-9999", area: "a", oQueFaz: "b" }), []);
});

test("extras: lista vazia não mostra nada; itens incompletos são ignorados", () => {
  assert.deepEqual(extrasValidos([]), []);
  assert.deepEqual(extrasValidos(undefined), []);
  const lista = [
    { titulo: "Perfil de Valor", descricao: "Curso gravado", rotulo: "R$ 197", link: "https://exemplo.com" },
    { titulo: "Sem link", descricao: "x", rotulo: "R$ 1" },
    { descricao: "sem título", link: "https://exemplo.com" }
  ];
  const ok = extrasValidos(lista);
  assert.equal(ok.length, 1);
  assert.equal(ok[0].titulo, "Perfil de Valor");
});

test("extras: só aceita links https", () => {
  assert.equal(extrasValidos([{ titulo: "a", descricao: "b", link: "javascript:alert(1)" }]).length, 0);
  assert.equal(extrasValidos([{ titulo: "a", descricao: "b", link: "http://x.com" }]).length, 0);
});

test("correção de dados: letras e símbolos não contam como dígitos do WhatsApp", () => {
  assert.equal(validarCorrecaoDados({ whatsapp: "abcdefghijkl", area: "a", oQueFaz: "b" }).length, 1);
});

test("aviso de leitura indisponível: com número, traz link de WhatsApp com a mensagem pronta", () => {
  const { avisoLeituraIndisponivel } = require("../quiz-pago-area.js");
  const a = avisoLeituraIndisponivel("55 (11) 99999-8888");
  assert.match(a.texto, /24 horas úteis/);
  assert.match(a.texto, /chamar no WhatsApp/);
  assert.ok(a.link.startsWith("https://wa.me/5511999998888?text="));
  assert.match(decodeURIComponent(a.link), /Assinatura Magnética/);
});

test("aviso de leitura indisponível: sem número válido, não promete WhatsApp nem mostra link", () => {
  const { avisoLeituraIndisponivel } = require("../quiz-pago-area.js");
  for (const n of ["", null, "11999998888"]) {
    const a = avisoLeituraIndisponivel(n);
    assert.equal(a.link, null);
    assert.doesNotMatch(a.texto, /WhatsApp/);
    assert.match(a.texto, /24 horas úteis/);
  }
});

test("Minha área só fica conferindo enquanto a leitura está sendo escrita", () => {
  const { aguardandoResultado, ESPERA_RESULTADO } = require("../quiz-pago-area.js");
  assert.equal(aguardandoResultado("pendente"), true);
  assert.equal(aguardandoResultado("gerando"), true);
  for (const s of ["pronto", "erro", null, undefined]) assert.equal(aguardandoResultado(s), false);
  assert.match(ESPERA_RESULTADO, /1 ou 2 minutos/);
  assert.doesNotMatch(ESPERA_RESULTADO, /[()]/);
});

test("senha nova: mínimo 6 caracteres e as duas iguais", () => {
  const { validarNovaSenha } = require("../quiz-pago-area.js");
  assert.match(validarNovaSenha("", ""), /6 caracteres/);
  assert.match(validarNovaSenha("abc12", "abc12"), /6 caracteres/);
  assert.match(validarNovaSenha("abc123", "abc124"), /não estão iguais/);
  assert.equal(validarNovaSenha("abc123", "abc123"), "");
});

test("abertura imediata: todo nome da tabela tem texto, sem parênteses nem palavras do método", () => {
  const { NOMES_DERIVADOS, ABERTURA_TEXTOS, aberturaImediata } = require("../quiz-pago-area.js");
  for (const camada of ["dentro", "fora"]) {
    for (const nome of Object.values(NOMES_DERIVADOS[camada])) {
      const t = ABERTURA_TEXTOS[camada][nome];
      assert.ok(t && t.length > 60, camada + " sem texto: " + nome);
      assert.doesNotMatch(t, /[()]/);
      assert.doesNotMatch(t, /arqu[eé]tip|intelig[eê]ncia|\bforça\b|personagem|sustent|figurino|máscara/i);
    }
  }
  const ab = aberturaImediata("Rainha", "Governante");
  assert.equal(ab.dentro.nome, "Centro que conduz");
  assert.equal(ab.fora.nome, "Ordem que dá direção");
  assert.equal(aberturaImediata("Inexistente", "Governante"), null);
});

const A = require("../quiz-pago-area.js");
test("leitura em 4 blocos: cobre as 14 seções, sem repetir, e marca pronto só com todas (17/12)", () => {
  const todas = A.BLOCOS_LEITURA.flatMap((b) => b.secoes);
  assert.deepStrictEqual(todas, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  const parciais = [1, 2, 3, 4, 5].map((n) => ({ n, titulo: "t" + n, corpo: "c" }));
  const b = A.agruparEmBlocos(parciais);
  assert.strictEqual(b.length, 4);
  assert.strictEqual(b[0].pronto, true);
  assert.strictEqual(b[1].pronto, false);
  assert.strictEqual(b[1].secoes.length, 2);
  assert.strictEqual(b[3].secoes.length, 0);
});

test("diagramação da leitura: cada marca vira um bloco visual, sem trocar o texto (17/12)", () => {
  const t = [
    "Primeiro parágrafo da seção.",
    "| Luz | Sombra |\n|---|---|\n| Conduz | Rigidez |",
    "*Cuidado com:* a exigência virar rigidez.",
    "*Na prática, o seu formato funciona quando tem:*\n- Data de início\n- Vagas limitadas",
    "- **Tempo que amadurece:** paciência com o ritmo.\n- **Colo que nutre:** calor humano.",
    "**1. Você conduz pela clareza.**\nEsse traço vem de dentro.",
    "**Versão para a bio**",
    "Nutricionista para mulheres.\nAtendimento online.",
    "Na prática, imagine a paciente que escapou do plano.",
    "<script>x</script>"
  ].join("\n\n");
  const h = A.markdownRico(t);
  assert.ok(h.includes('<p class="abertura-secao">Primeiro parágrafo da seção.</p>'));
  assert.ok(h.includes("tabela-leitura luz-sombra") && h.includes("<td>Rigidez</td>"));
  assert.ok(h.includes('caixa-leitura cuidado"><span class="rotulo-caixa">Cuidado com</span><p>a exigência virar rigidez.</p>'));
  assert.ok(h.includes('marcadores checks') && h.includes("<li>Data de início</li>"));
  assert.ok(h.includes('cartoes-leitura') && h.includes('<p class="titulo-item">Tempo que amadurece</p><p>paciência com o ritmo.</p>'));
  assert.ok(h.includes('destaque-numerado"><span>1</span>'));
  assert.ok(h.includes('<blockquote class="frase-pronta">Nutricionista para mulheres.<br>Atendimento online.</blockquote>'));
  assert.ok(h.includes('caixa-leitura exemplo') && h.includes("Na prática, imagine a paciente"));
  assert.ok(!h.includes("<script>") && h.includes("&lt;script&gt;"));
});

test("frase de destaque: linha com '> ' vira bloco próprio (17/12)", () => {
  const h = A.markdownRico("Parágrafo.\n\n> A sua presença conduz sem pressa.\n\nOutro parágrafo.");
  assert.ok(h.includes('<blockquote class="destaque-frase">A sua presença conduz sem pressa.</blockquote>'));
});

test("29/12: sem_credito conta como espera e tem mensagem própria", () => {
  const A = require("../quiz-pago-area.js");
  assert.equal(A.aguardandoResultado("sem_credito"), true);
  assert.equal(A.mensagemDeEspera("sem_credito", true), A.ESPERA_LONGA);
  assert.equal(A.mensagemDeEspera("gerando", true), A.ESCREVENDO_PROXIMA);
  assert.equal(A.mensagemDeEspera("pendente", false), A.ESPERA_RESULTADO);
});
