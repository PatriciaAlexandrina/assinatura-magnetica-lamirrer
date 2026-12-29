const test = require("node:test");
const assert = require("node:assert");
const C = require("../quiz-pago-construtor.js");
const G = require("../quiz-pago-geracao.js");

const KIT = {
  espelhos: { 1: "Você conduz com calma.", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "" },
  buscam: ["um plano que cabe na rotina", "escuta sem pressa"],
  naturalidade: ["explicar o difícil com exemplos"],
  ideias: [
    { nome: "Guia da rotina leve", formato: "guia", resumo: "Um guia.", da_leitura: true, nomes: ["Rotina Leve"], partes: ["a", "b", "c"], promessas: ["montar o cardápio da semana"], incluido: ["guia em PDF"] },
    { nome: "Oficina do prato", formato: "oficina de um dia", resumo: "Uma oficina.", da_leitura: true, nomes: [], partes: [], promessas: [], incluido: [] },
    { nome: "Encontro mensal", formato: "encontro em grupo", resumo: "", da_leitura: false, nomes: [], partes: [], promessas: [], incluido: [] }
  ],
  dores: ["comer bem e o corpo não responder", "x", "y"], repete: [], medos: [],
  caminho: { tipo: "lista de espera", porque: "combina." }, bios: [], convite: "", tom: ["Eu falo com calma."],
  historias: ["Eu comecei cuidando da minha família."], apresentacao: "Eu sou nutricionista.",
  posts: [{ tema: "cardápio", abertura: "Você abre a geladeira e trava.", desenvolvimento: "Comece pelo café.", fechamento: "Me chama pra conversar." }],
  canais: { lista: ["WhatsApp"], porque: "ok" }, tarefas: { recolhimento: ["fechar as datas"], criacao: [], expansao: [], colheita: [] }
};

function respostasCompletas() {
  const r = C.respostasVazias();
  r.e1.buscam = ["um plano que cabe na rotina"]; r.e1.naturalidade = ["explicar o difícil com exemplos"];
  r.e2.marcadas = ["k0", "k2"]; r.e2.primeira = "k0";
  r.e3.dor = "comer bem e o corpo não responder"; r.e3.medo = "desistir de novo";
  C.CONFERENCIA_DOR.forEach((c) => { r.e3.conf[c.chave] = "sim"; });
  Object.assign(r.e4, { nome: "Rotina Leve", para_quem: "mulheres com rotina corrida", duracao: "4 semanas", partes: ["a", "b", "c"], espelho: "leve", guardar: "receitas" });
  Object.assign(r.e5, { promessa: "montar o cardápio da semana sem culpa", incluido: ["guia em PDF"], preco: "R$ 97", espelho_promessa: "inteira", espelho_preco: "sim" });
  Object.assign(r.e6, { tom: ["Eu falo com calma."], historia: "Eu comecei cuidando da minha família.", bio: "Nutricionista", apresentacao: "Eu sou nutricionista.", espelho: "eu",
    posts: [{ tema: "a", texto: "post 1" }, { tema: "b", texto: "post 2" }, { tema: "c", texto: "post 3" }] });
  Object.assign(r.e7, { caminho: "lista de espera", canais: ["WhatsApp"], convite: "Vem.", colheita: "Fecho e descanso 3 dias", inicio: "2027-01-04", espelho: "consigo" });
  C.CONFERENCIA_FINAL.forEach((c) => { r.final[c.chave] = "sim"; });
  return r;
}

test("palavras vagas: acha a palavra inteira, ignora pedaço de outra", () => {
  assert.deepStrictEqual(C.palavrasVagas("Quero transformar a vida e ter sucesso"), ["transformar", "sucesso"]);
  assert.deepStrictEqual(C.palavrasVagas("Melhorias no sucessor"), []);
  assert.deepStrictEqual(C.palavrasVagas("chegar ao Próximo Nível"), ["Próximo Nível"]);
});

test("prazo ou faturamento na promessa", () => {
  assert.ok(C.temPrazoOuFaturamento("em 30 dias você emagrece"));
  assert.ok(C.temPrazoOuFaturamento("fature mais"));
  assert.ok(C.temPrazoOuFaturamento("ganhe R$ 5000"));
  assert.ok(!C.temPrazoOuFaturamento("montar o cardápio da semana"));
});

test("etapas liberam em ordem e a ideia escolhida vem do kit ou da aluna", () => {
  const r = C.respostasVazias();
  assert.strictEqual(C.situacaoDaEtapaConstrutor(1, r, KIT), "disponivel");
  assert.strictEqual(C.situacaoDaEtapaConstrutor(2, r, KIT), "bloqueada");
  r.e1.buscam = ["algo"]; r.e1.naturalidade = ["fazer algo"];
  assert.strictEqual(C.situacaoDaEtapaConstrutor(1, r, KIT), "concluida");
  assert.strictEqual(C.situacaoDaEtapaConstrutor(2, r, KIT), "disponivel");
  r.e2.primeira = "propria";
  assert.strictEqual(C.ideiaEscolhida(r, KIT), null, "ideia própria vazia não conta");
  r.e2.propria = "Mentoria em dupla";
  assert.strictEqual(C.ideiaEscolhida(r, KIT).nome, "Mentoria em dupla");
  r.e2.primeira = "k1";
  assert.strictEqual(C.ideiaEscolhida(r, KIT).formato, "oficina de um dia");
  assert.strictEqual(C.proximaEtapa(r, KIT), 3);
});

test("construtor completo vai pro fechamento e libera a carta", () => {
  const r = respostasCompletas();
  assert.ok(C.construtorCompleto(r, KIT));
  assert.strictEqual(C.proximaEtapa(r, KIT), 8);
  assert.deepStrictEqual(C.podePedirCarta(r, KIT, []), { pode: true, motivo: "" });
});

test("segunda carta só se mudou o produto, e no máximo 2", () => {
  const r = respostasCompletas();
  const cartas = [{ texto: "carta", impressao: C.impressaoDoProduto(r) }];
  assert.strictEqual(C.podePedirCarta(r, KIT, cartas).motivo, "sem_mudanca");
  r.final.dor = "nao";
  assert.strictEqual(C.podePedirCarta(r, KIT, cartas).motivo, "sem_mudanca", "mexer só na conferência final não conta");
  r.e5.promessa = "montar o cardápio da semana";
  assert.strictEqual(C.podePedirCarta(r, KIT, cartas).pode, true);
  assert.strictEqual(C.podePedirCarta(r, KIT, [cartas[0], cartas[0]]).motivo, "limite");
});

test("avisos da etapa 5: palavra vaga, prazo e espelho", () => {
  const r = respostasCompletas();
  r.e5.promessa = "transformar a sua vida em 30 dias";
  r.e5.espelho_promessa = "encolho";
  const a = C.avisosDaEtapa(5, r);
  assert.ok(a.some((x) => x.includes("\"transformar\"")));
  assert.ok(a.some((x) => x.includes("tire o prazo")));
  assert.ok(a.includes(C.ESPELHO_PROMESSA.resposta));
});

test("frases ao vivo montam com o que ela escreveu", () => {
  const r = respostasCompletas();
  assert.strictEqual(C.fraseDaEtapa(2, r, KIT), "O meu primeiro produto vai ser Guia da rotina leve. Depois, quero criar Encontro mensal.");
  assert.ok(C.fraseDaEtapa(5, r, KIT).startsWith("Com Rotina Leve, a cliente consegue montar o cardápio"));
  const ciclo = C.cicloEmTexto(r);
  assert.deepStrictEqual(ciclo.map((f) => f.periodo), ["04/01 a 10/01", "11/01 a 17/01", "18/01 a 24/01", "25/01 a 31/01"]);
});

test("pedido pronto leva o produto e o tom", () => {
  const p = C.montarPedidoPronto(respostasCompletas(), KIT);
  assert.ok(p.includes("Produto: Rotina Leve, guia pra mulheres com rotina corrida, em 4 semanas."));
  assert.ok(p.includes("Partes, em ordem: 1. a; 2. b; 3. c."));
  assert.ok(p.includes("O meu jeito de falar: Eu falo com calma."));
  assert.ok(p.includes("A minha história: Eu comecei cuidando da minha família."));
});

test("lerKit aceita bloco de código, limpa e confere o mínimo", () => {
  const bruto = "```json\n" + JSON.stringify(Object.assign({}, KIT, { tom: ["**Eu falo com calma.**", "x".repeat(400)] })) + "\n```";
  const { ok, kit } = C.lerKit(bruto);
  assert.ok(ok);
  assert.deepStrictEqual(kit.tom, ["Eu falo com calma.", "x".repeat(200)]);
  assert.strictEqual(kit.espelhos[1], "Você conduz com calma.");
  assert.strictEqual(C.lerKit("sem json").ok, false);
  assert.strictEqual(C.lerKit(JSON.stringify({ ideias: [] })).ok, false);
});

test("textos do kit reprovados saem sem quebrar o resto", () => {
  const lista = C.textosDoKit(KIT);
  assert.ok(lista.some((x) => x.caminho === "ideias.0.promessas.0"));
  const k = C.removerDoKit(KIT, ["buscam.0", "ideias.1.nome", "ideias.0.partes.1", "espelhos.1"]);
  assert.deepStrictEqual(k.buscam, ["escuta sem pressa"]);
  assert.strictEqual(k.ideias.length, 2);
  assert.deepStrictEqual(k.ideias[0].partes, ["a", "c"]);
  assert.strictEqual(k.espelhos[1], "");
});

test("textos fixos do construtor passam pela conferência da leitura", () => {
  const fixos = [C.ABERTURA_CONSTRUTOR.texto, ...C.ABERTURA_CONSTRUTOR.noFim,
    ...C.ETAPAS_CONSTRUTOR.flatMap((e) => [e.titulo, e.chamada, e.ensino, ...e.raso]),
    C.ESPELHO_ENTREGA.resposta, C.ESPELHO_PROMESSA.resposta, C.ESPELHO_PRECO.resposta, C.ESPELHO_IDEIA,
    C.ESPELHO_COMUNICACAO.pergunta, C.ESPELHO_COMUNICACAO.resposta, C.ESPELHO_CRONOGRAMA.pergunta, C.ESPELHO_CRONOGRAMA.resposta,
    ...C.CONFERENCIA_FINAL.map((c) => c.pergunta)];
  const figuras = { nucleo: [], complementares: [], derivados: { nucleo: [], complementares: [] } };
  for (const t of fixos) {
    const p = G.conferirTextoLivre(t, figuras).filter((x) => x.tipo !== "nomes");
    assert.deepStrictEqual(p, [], t);
  }
});

test("etapa 6 antiga migra pra etapa 7 sem perder o que ela escreveu", () => {
  const antigas = { e1: { buscam: ["x"] }, e6: { caminho: "convite com data", recolhimento: "- fechar datas\n- abrir lista", bio: "Minha bio",
    temas: ["t"], abertura: "a", convite: "Vem.", colheita: "descanso", inicio: "2027-02-01", semanas: { recolhimento: 2 } } };
  const r = C.normalizarRespostas(antigas);
  assert.strictEqual(r.e6.bio, "Minha bio");
  assert.deepStrictEqual(r.e6.tom, []);
  assert.strictEqual(r.e7.caminho, "convite com data");
  assert.strictEqual(r.e7.convite, "Vem.");
  assert.strictEqual(r.e7.inicio, "2027-02-01");
  assert.deepStrictEqual(r.e7.tarefas.recolhimento, ["fechar datas", "abrir lista"]);
  assert.strictEqual(r.e7.semanas.recolhimento, 2);
  const nova = C.normalizarRespostas(r);
  assert.strictEqual(nova.e7.caminho, "convite com data", "respostas já no formato novo não mudam");
});

test("etapa 6 pede tom, história, bio, apresentação, 3 posts e o espelho", () => {
  const r = C.respostasVazias();
  assert.strictEqual(C.etapaCompleta(6, r, KIT), false);
  Object.assign(r.e6, { tom: ["Eu falo com calma."], historia: "h", bio: "b", apresentacao: "a", espelho: "eu",
    posts: [{ texto: "1" }, { texto: "2" }] });
  assert.strictEqual(C.etapaCompleta(6, r, KIT), false, "com 2 posts ainda falta");
  r.e6.posts.push({ texto: "3" });
  assert.strictEqual(C.etapaCompleta(6, r, KIT), true);
  r.e6.espelho = "outra";
  assert.ok(C.avisosDaEtapa(6, r).includes(C.ESPELHO_COMUNICACAO.resposta));
  r.e6.posts[0].texto = "Fature 10 mil em 30 dias";
  assert.ok(C.avisosDaEtapa(6, r).some((x) => x.includes("prazo de resultado")));
});

test("tempo do quiz vira semanas e tarefas por semana", () => {
  assert.deepStrictEqual(C.sugestaoPorTempo({ tempo: ["Menos de 2 horas"] }), { semanas: 2, tarefas: 2 });
  assert.deepStrictEqual(C.sugestaoPorTempo({ tempo: "Mais de 8 horas" }), { semanas: 1, tarefas: 5 });
  assert.deepStrictEqual(C.sugestaoPorTempo({}), { semanas: 1, tarefas: 3 });
});

test("cronograma distribui as tarefas nas semanas e avisa quando não cabe", () => {
  const r = C.respostasVazias();
  r.e7.inicio = "2027-01-04";
  r.e7.por_semana = 2;
  r.e7.semanas = { recolhimento: 2, criacao: 1, expansao: 1, colheita: 1 };
  r.e7.tarefas.recolhimento = ["a", "b", "c"];
  r.e7.tarefas.criacao = ["d", "e", "f"];
  const s = C.cronograma(r);
  assert.strictEqual(s.length, 5);
  assert.deepStrictEqual(s[0].tarefas, ["a", "b"]);
  assert.deepStrictEqual(s[1].tarefas, ["c"]);
  assert.strictEqual(s[1].periodo, "11/01 a 17/01");
  assert.deepStrictEqual(s[2].tarefas, ["d", "e", "f"]);
  assert.strictEqual(s[2].passou, true);
  assert.ok(C.avisosDaEtapa(7, r).some((x) => x.includes("Alguma semana ficou com mais do que isso")));
  r.e7.canais = ["stories", "WhatsApp", "e-mail"];
  assert.ok(C.avisosDaEtapa(7, r).some((x) => x.includes("Com dois, você cuida bem de cada um")));
  assert.ok(C.cronogramaEmTexto(r).startsWith("Semana 1, 04/01 a 10/01, recolhimento: a; b."));
});

test("kit da leitura: espelho da etapa 7, tom e histórias; sem a comunicação", () => {
  const { ok, kit } = C.lerKit(JSON.stringify(Object.assign({}, KIT, { espelhos: { 1: "a", 7: "sete" } })));
  assert.ok(ok);
  assert.strictEqual(kit.espelhos[7], "sete");
  assert.deepStrictEqual(kit.historias, ["Eu comecei cuidando da minha família."]);
  assert.strictEqual(kit.posts, undefined, "posts saem do kit da leitura");
  assert.ok(C.textosDoKit(kit).some((x) => x.caminho === "historias.0"));
});

test("comunicação: lê, confere e tira post com trecho reprovado", () => {
  const bruto = JSON.stringify({
    caminho: { tipo: "Convite com data", porque: "ok" },
    canais: { lista: ["whatsapp", "pombo-correio", "stories", "e-mail"], porque: "ok" },
    bios: ["curta"], apresentacao: "Eu sou nutricionista.", convite: "Vem pro Rotina Leve.",
    posts: [1, 2, 3].map((i) => ({ tema: "t" + i, abertura: "a", desenvolvimento: "d", fechamento: "f" })).concat([{ tema: "sem abertura" }]),
    tarefas: { recolhimento: ["fechar as datas"], criacao: [], expansao: [], colheita: [] }
  });
  const { ok, com } = C.lerComunicacao(bruto);
  assert.ok(ok);
  assert.strictEqual(com.caminho.tipo, "convite com data");
  assert.deepStrictEqual(com.canais.lista, ["WhatsApp", "stories"]);
  assert.strictEqual(com.posts.length, 3);
  const caminhos = C.textosDaComunicacao(com).map((x) => x.caminho);
  assert.ok(caminhos.includes("posts.0.desenvolvimento") && caminhos.includes("tarefas.recolhimento.0") && caminhos.includes("convites.0"));
  const k = C.removerDaComunicacao(com, ["posts.0.fechamento", "tarefas.recolhimento.0", "apresentacao"]);
  assert.strictEqual(k.posts.length, 2, "post com trecho reprovado sai inteiro");
  assert.deepStrictEqual(k.tarefas.recolhimento, []);
  assert.strictEqual(k.apresentacao, "");
  assert.strictEqual(C.lerComunicacao(JSON.stringify({ posts: [] })).ok, false);
});

test("comunicação segue o produto: pronta, falta de novo se ele mudar, e no máximo 2", () => {
  const r = respostasCompletas();
  const kit = Object.assign({}, KIT);
  assert.strictEqual(C.situacaoDaComunicacao(C.respostasVazias(), kit), "incompleto");
  assert.strictEqual(C.situacaoDaComunicacao(r, kit), "falta");
  kit.comunicacao = { posts: [], produto: C.impressaoDoProdutoBase(r) };
  kit.comunicacao_geracoes = 1;
  assert.strictEqual(C.situacaoDaComunicacao(r, kit), "pronta");
  r.e6.bio = "outra bio";
  assert.strictEqual(C.situacaoDaComunicacao(r, kit), "pronta", "mexer na etapa 6 não muda o produto");
  r.e5.preco = "R$ 120";
  assert.strictEqual(C.situacaoDaComunicacao(r, kit), "falta");
  kit.comunicacao_geracoes = 2;
  assert.strictEqual(C.situacaoDaComunicacao(r, kit), "desatualizada");
  const pedido = C.montarPedidoComunicacao("DADOS", [], "[[SECAO:1]] leitura", r, kit);
  assert.ok(pedido.includes("- Nome: Rotina Leve") && pedido.includes("- Preço: R$ 120") && pedido.includes("O SEU TOM:\nEu falo com calma."));
});

test("texto da carta leva comunicação, venda e cronograma", () => {
  const t = C.produtoEmTexto(respostasCompletas(), KIT);
  assert.ok(t.includes("ETAPA 6, COMUNICAÇÃO"));
  assert.ok(t.includes("- Post 3, tema c: post 3"));
  assert.ok(t.includes("ETAPA 7, VENDA"));
  assert.ok(t.includes("Semana 1, 04/01 a 10/01"));
});

test("semanas crescem até caber as tarefas, e nunca diminuem (16/12)", () => {
  const r = C.respostasVazias();
  r.e7.por_semana = 2;
  r.e7.semanas = { recolhimento: 1, criacao: 3, expansao: 1, colheita: 1 };
  r.e7.tarefas = { recolhimento: ["a", "b", "c", "d", "e"], criacao: ["a"], expansao: ["a", "b"], colheita: ["a", "b", "c"] };
  assert.deepStrictEqual(C.semanasNecessarias(r), { recolhimento: 3, criacao: 1, expansao: 1, colheita: 2 });
  assert.strictEqual(C.ajustarSemanas(r), true);
  assert.deepStrictEqual(r.e7.semanas, { recolhimento: 3, criacao: 3, expansao: 1, colheita: 2 });
  assert.ok(!C.cronograma(r, "2027-01-04").some((s) => s.passou));
  assert.strictEqual(C.ajustarSemanas(r), false);
});

test("aviso quando apresentação, post ou convite não citam o nome do produto (16/12)", () => {
  const r = C.respostasVazias();
  r.e4.nome = "Meu Mapa  Alimentar";
  r.e6.apresentacao = "Sou nutricionista. Criei o meu mapa alimentar pra você.";
  r.e6.posts = [{ texto: "Abri o próximo ciclo de acompanhamento." }, { texto: "Conheça o Meu Mapa Alimentar." }];
  r.e7.convite = "Abri as vagas do ciclo de acompanhamento.";
  assert.deepStrictEqual(C.textosSemONome(6, r), ["o post 1"]);
  assert.ok(C.avisosDaEtapa(6, r).some((x) => /^O post 1 não cita o nome do produto/.test(x)));
  assert.ok(C.avisosDaEtapa(7, r).some((x) => /O convite não cita o nome/.test(x)));
  assert.ok(C.avisosDaEtapa(4, r).some((x) => /^Tem espaço sobrando no nome./.test(x)));
  r.e4.nome = "Meu Mapa Alimentar";
  assert.ok(!C.avisosDaEtapa(4, r).some((x) => /espaço sobrando/.test(x)));
});

test("etapa 1 não acusa palavra vaga (16/12)", () => {
  const r = C.respostasVazias();
  r.e1.naturalidade = ["Transformar o que parece confuso em etapas com começo, meio e fim"];
  assert.deepStrictEqual(C.avisosDaEtapa(1, r), []);
});

test("troca automática: o que ela não mexeu vira o texto novo; o que ela escreveu fica (16/12)", () => {
  const post = (t) => ({ tema: "tema " + t, abertura: "abre " + t, desenvolvimento: "meio " + t, fechamento: "fecha " + t });
  const comA = { produto: "A", apresentacao: "Apresento o produto A.", bios: ["bio A1", "bio A2"], posts: [post("A1"), post("A2"), post("A3")],
    convite: "Convite do A.", caminho: { tipo: "convite com data" }, canais: { lista: ["stories"] },
    tarefas: { recolhimento: ["preparar A"], criacao: [], expansao: [], colheita: [] } };
  const comB = { produto: "B", apresentacao: "Apresento o produto B.", bios: ["bio B1", "bio B2"], posts: [post("B1"), post("B2"), post("B3")],
    convite: "Convite do B.", caminho: { tipo: "lista de espera" }, canais: { lista: ["WhatsApp"] },
    tarefas: { recolhimento: ["preparar B"], criacao: [], expansao: [], colheita: [] } };
  const r = C.respostasVazias();
  // 1ª vez: campos vazios recebem os rascunhos; bio e posts esperam ela escolher.
  assert.deepStrictEqual(C.aplicarComunicacao(r, comA), { trocados: [], mantidos: [] });
  assert.strictEqual(r.e6.apresentacao, "Apresento o produto A.");
  assert.strictEqual(r.e7.convite, "Convite do A.");
  assert.deepStrictEqual(r.e7.tarefas.recolhimento, ["preparar A"]);
  assert.strictEqual(r.e6.bio, "bio A1", "nenhum campo começa vazio: a bio chega com a 1ª sugestão");
  assert.strictEqual(C.aplicarComunicacao(r, comA), null, "a mesma versão não roda de novo");
  // ela escolhe a bio 2 e os posts 1 e 2, e reescreve o convite e o post 2
  r.e6.bio = "bio A2";
  r.e6.posts = [{ do_kit: 0, tema: "tema A1", texto: "abre A1\n\nmeio A1\n\nfecha A1" }, { do_kit: 1, tema: "tema A2", texto: "O meu post, do meu jeito." }];
  r.e7.convite = "Meu convite com as minhas palavras.";
  // o produto muda e chegam os rascunhos do B
  const res = C.aplicarComunicacao(r, comB);
  assert.deepStrictEqual(res.trocados, ["o texto de apresentação", "a bio", "o post 1", "o caminho", "os canais", "as tarefas de recolhimento"]);
  assert.deepStrictEqual(res.mantidos, ["o post 2", "o convite"]);
  assert.strictEqual(r.e6.apresentacao, "Apresento o produto B.");
  assert.strictEqual(r.e6.bio, "bio B2", "troca pela bio na mesma posição");
  assert.strictEqual(r.e6.posts[0].texto, "abre B1\n\nmeio B1\n\nfecha B1");
  assert.strictEqual(r.e6.posts[1].texto, "O meu post, do meu jeito.");
  assert.strictEqual(r.e7.convite, "Meu convite com as minhas palavras.");
  assert.strictEqual(r.e7.caminho, "lista de espera");
  assert.deepStrictEqual(r.e7.canais, ["WhatsApp"]);
  // o retrato fica salvo junto das respostas e não conta como mudança de produto pra carta
  const salvo = C.normalizarRespostas(JSON.parse(JSON.stringify(r)));
  assert.strictEqual(salvo.sugestoes.produto, "B");
  const semRetrato = JSON.parse(JSON.stringify(salvo)); semRetrato.sugestoes = null;
  assert.strictEqual(C.impressaoDoProduto(salvo), C.impressaoDoProduto(semRetrato));
});

test("troca automática sem retrato antigo (respostas de antes de 16/12): não apaga nada escrito", () => {
  const r = C.respostasVazias();
  r.e6.apresentacao = "Texto antigo de outro produto.";
  const res = C.aplicarComunicacao(r, { produto: "B", apresentacao: "Apresento o B.", bios: [], posts: [], convite: "", tarefas: {} });
  assert.deepStrictEqual(res, { trocados: [], mantidos: ["o texto de apresentação"] });
  assert.strictEqual(r.e6.apresentacao, "Texto antigo de outro produto.");
});

test("correções de 16/12: kit com 4 ideias e opções; pergunta da duração; prazo de entrega no post", () => {
  const ideia = (n, leitura) => ({ nome: "Ideia " + n, formato: "guia", resumo: "r", da_leitura: leitura, nomes: ["a"], partes: ["p1", "p2", "p3"], promessas: ["x"], incluido: ["i"],
    duracoes: ["Entrega em até 5 dias úteis", "Entrega em até 10 dias úteis", "Entrega em data fixa", "uma quarta"], guardar: ["g1", "g2", "g3"], condicoes: ["c1", "c2", "c3"] });
  const j = { ideias: [ideia(1, true), ideia(2, true), ideia(3, false), ideia(4, false), ideia(5, false), ideia(6, false)],
    para_quem: ["mulheres que já tentaram de tudo", "quem quer um caminho leve", "quem cansou de fórmula"], dores: ["a", "b", "c"], buscam: ["a", "b"] };
  const { ok, kit } = C.lerKit(JSON.stringify(j));
  assert.ok(ok);
  assert.strictEqual(kit.ideias.length, 4, "só 4 ideias: 2 da leitura e 2 outros caminhos");
  assert.strictEqual(kit.ideias[0].duracoes.length, 3);
  assert.deepStrictEqual(kit.ideias[0].guardar, ["g1", "g2", "g3"]);
  assert.strictEqual(kit.para_quem.length, 3);
  assert.ok(C.textosDoKit(kit).some((t) => t.caminho === "para_quem.0"));
  assert.ok(C.textosDoKit(kit).some((t) => t.caminho === "ideias.0.guardar.2"));
  assert.ok(/exatamente 4 ideias/.test(C.PROMPT_KIT) && /"para_quem"/.test(C.PROMPT_KIT) && /"duracoes"/.test(C.PROMPT_KIT));
  assert.strictEqual(C.perguntaDuracao({ nome: "Diagnóstico de guarda-roupa", formato: "guia" }), "Como ela recebe e por quanto tempo tem acesso?"); // 29/12: pergunta pela régua de entrega
  assert.strictEqual(C.perguntaDuracao({ nome: "Ciclo fechado", formato: "acompanhamento curto" }), "Quanto tempo dura e em que ritmo?");
  assert.strictEqual(C.OPCOES_COLHEITA.length, 3);
  assert.strictEqual(C.temPrazoDeResultadoNoPost("Eu faço a análise e mando em até 2 dias. O valor é R$ 97."), false, "prazo de entrega e preço não são promessa");
  assert.strictEqual(C.temPrazoDeResultadoNoPost("Você vai ver o corpo mudar em 30 dias."), true);
  assert.strictEqual(C.temPrazoDeResultadoNoPost("Fature 10 mil com isso."), true);
});

test("avisos de ritmo das etapas 4 e 6 dizem o porquê com o que ela marcou no quiz (17/12)", () => {
  const r = C.normalizarRespostas({});
  const limites = { tempo: ["Até 5 horas"], entrega: ["Atender uma a uma"], divulgacao: ["Gravar vídeo"] };
  r.e4.partes = ["a", "b", "c", "d", "e", "f", "g"];
  r.e4.espelho = "pesa";
  const a4 = C.avisosDaEtapa(4, r, limites);
  assert.ok(a4.some((x) => x.startsWith("No quiz, você marcou que pesa na entrega atender uma a uma. Muitas partes")));
  assert.ok(a4.some((x) => x.startsWith("Você marcou no quiz que tem até 5 horas por semana") && x.includes("Guardar algo pro próximo produto")));
  assert.ok(a4.some((x) => x.endsWith(C.ESPELHO_ENTREGA.resposta) && x.startsWith("No quiz")));
  r.e6.posts = [1, 2, 3, 4].map((i) => ({ texto: "post " + i }));
  const a6 = C.avisosDaEtapa(6, r, limites);
  assert.ok(a6.some((x) => x.includes("e que pesa pra você gravar vídeo. Três posts bem escritos")));
  // Sem o quiz, os avisos seguem sem inventar contexto.
  const semQuiz = C.avisosDaEtapa(4, r);
  assert.ok(semQuiz.some((x) => x.startsWith("Muitas partes")));
  assert.ok(semQuiz.some((x) => x.startsWith("O seu tempo por semana é limitado.")));
});

test("carta: trata o 'não' da conferência sem condicional, sem pressa e sem termo interno (17/12)", () => {
  assert.ok(C.PROMPT_CARTA.includes("CONFERÊNCIA FINAL"));
  assert.ok(C.PROMPT_CARTA.includes("nunca escreva no condicional"));
  assert.ok(C.PROMPT_CARTA.includes("nada de \"hoje\""));
  assert.ok(C.PROMPT_CARTA.includes("\"baixa exposição\""));
  const r = C.normalizarRespostas({ final: { ritmo: "nao" } });
  assert.ok(C.produtoEmTexto(r, null).includes("O produto cabe no seu ritmo de entrega? não"));
});

// 16/12: preço sugerido por ideia e 3 convites, pra ela não travar escrevendo do zero.
test("kit lê as 3 faixas de preço e o porquê de cada ideia", () => {
  const C = require("../quiz-pago-construtor.js");
  const k = C.lerKit(JSON.stringify({ buscam: ["a", "b"], dores: ["x", "y", "z"],
    ideias: [{ nome: "A", formato: "guia", precos: ["R$ 47", "R$ 97", "R$ 197", "R$ 397"], preco_porque: "o que separa" }, { nome: "B", formato: "oficina" }] }));
  assert.deepStrictEqual(k.kit.ideias[0].precos, ["R$ 47", "R$ 97", "R$ 197"]);
  assert.strictEqual(k.kit.ideias[0].preco_porque, "o que separa");
  assert.deepStrictEqual(k.kit.ideias[1].precos, ["R$ 197", "R$ 497", "R$ 697"]); // 29/12: sem preço, a régua sugere a faixa do formato
  assert.ok(C.textosDoKit(k.kit).some((t) => t.caminho === "ideias.0.precos.0"));
});
test("comunicação lê 3 convites, usa o 1º como convite e aceita o formato antigo", () => {
  const C = require("../quiz-pago-construtor.js");
  const posts = [1, 2, 3].map((i) => ({ tema: "t" + i, abertura: "a" }));
  const novo = C.lerComunicacao(JSON.stringify({ posts, apresentacao: "x", convites: ["c1", "c2", "c3"] }));
  assert.ok(novo.ok);
  assert.strictEqual(novo.com.convite, "c1");
  assert.deepStrictEqual(novo.com.convites, ["c1", "c2", "c3"]);
  const antigo = C.lerComunicacao(JSON.stringify({ posts, apresentacao: "x", convite: "velho" }));
  assert.strictEqual(antigo.com.convite, "velho");
  const sem = C.lerComunicacao(JSON.stringify({ posts, apresentacao: "x" }));
  assert.ok(!sem.ok);
});
test("convite reprovado sai e o próximo vira o convite", () => {
  const C = require("../quiz-pago-construtor.js");
  const com = { convites: ["c1", "c2", "c3"], convite: "c1", bios: [], posts: [], tarefas: {} };
  const k = C.removerDaComunicacao(com, ["convites.0"]);
  assert.deepStrictEqual(k.convites, ["c2", "c3"]);
  assert.strictEqual(k.convite, "c2");
});

/* 29/12: régua de preço por peso da entrega */
const Cr = require("../quiz-pago-construtor.js");
const ideiaKit = (o) => JSON.stringify({ ideias: [Object.assign({ nome: "X", formato: "guia", resumo: "r", nomes: ["a"], partes: ["p"], promessas: ["q"], incluido: ["i"], duracoes: ["d1", "d2", "d3"], guardar: ["g"], condicoes: ["c"] }, o)] });

test("régua: guia com preço de acompanhamento volta pra faixa do baixo ticket, com o porquê", () => {
  const i = Cr.lerKit(ideiaKit({ tipo: "guia", horas: 0, precos: ["R$ 2.400", "R$ 2.900", "R$ 3.400"], preco_porque: "x" })).kit.ideias[0];
  assert.equal(i.ticket, "baixo");
  assert.deepEqual(i.precos, ["R$ 47", "R$ 97", "R$ 197"]);
  assert.match(i.preco_porque, /baixo ticket/);
});

test("régua: preços dentro da faixa e acima do piso por hora ficam como a IA sugeriu", () => {
  const i = Cr.lerKit(ideiaKit({ tipo: "sessao", horas: 2, precos: ["R$ 397", "R$ 597 ou 3 x R$ 199", "R$ 797"], preco_porque: "ok" })).kit.ideias[0];
  assert.deepEqual(i.precos, ["R$ 397", "R$ 597 ou 3 x R$ 199", "R$ 797"]);
  assert.equal(i.preco_porque, "ok");
});

test("régua: sem tipo, descobre pelo formato e respeita o piso de R$100 por hora", () => {
  const i = Cr.lerKit(ideiaKit({ formato: "mentoria individual de 8 semanas", horas: 20, precos: ["R$ 497", "R$ 697", "R$ 897"] })).kit.ideias[0];
  assert.equal(i.tipo, "mentoria_curta");
  assert.ok(i.precos.every((p) => Cr.valorDoPreco(p) >= 1997 && Cr.valorDoPreco(p) <= 3500));
});

test("régua: comunidade é por mês e produto físico não ganha faixa fixa", () => {
  assert.deepEqual(Cr.lerKit(ideiaKit({ tipo: "comunidade", precos: ["R$ 10"] })).kit.ideias[0].precos, ["R$ 27 por mês", "R$ 67 por mês", "R$ 97 por mês"]);
  const f = Cr.lerKit(ideiaKit({ tipo: "fisico", precos: ["R$ 89", "R$ 129", "R$ 189"] })).kit.ideias[0];
  assert.deepEqual(f.precos, ["R$ 89", "R$ 129", "R$ 189"]);
});

test("régua de entrega: guia não recebe prazo de acompanhamento e ganha ficha técnica", () => {
  const i = Cr.lerKit(ideiaKit({ tipo: "guia", horas: 0, partes: ["a", "b", "c", "d", "e", "f", "g"], incluido: ["1", "2", "3", "4", "5", "6"], duracoes: ["4 semanas, checagem quinzenal", "x", "y"], precos: ["R$ 97", "R$ 147", "R$ 197"] })).kit.ideias[0];
  assert.equal(i.modo_entrega, "pronta");
  assert.equal(i.duracoes[0], "Acesso imediato ao PDF depois da compra");
  assert.equal(i.partes.length, 6);
  assert.equal(i.incluido.length, 4);
  assert.match(i.ficha.tamanho, /páginas/);
});

test("régua de entrega: os prazos de cada tipo combinam com o próprio modo, e a pergunta segue o formato", () => {
  for (const [tipo, e] of Object.entries(Cr.ENTREGA_POR_TIPO)) {
    const i = Cr.ajustarEntregaDaIdeia({ tipo, duracoes: e.duracoes.slice() });
    assert.deepEqual(i.duracoes, e.duracoes, tipo);
  }
  assert.equal(Cr.perguntaDuracao({ formato: "curso gravado" }), "Como ela recebe e por quanto tempo tem acesso?");
  assert.equal(Cr.perguntaDuracao({ formato: "mentoria de 8 semanas" }), "Quanto tempo dura e em que ritmo?");
});

test("régua: áudio, e-book, ferramenta, aplicativo, portal e mapa têm faixa, ficha e prazo coerente", () => {
  const casos = { "série de áudios": "audio", "e-book": "ebook", "quiz de estilo": "ferramenta_digital", "app": "aplicativo",
    "aplicativo de hábitos": "aplicativo", "área de membros": "portal", "mapa de carreira": "mapa", "clube do livro": "comunidade" };
  for (const [formato, tipo] of Object.entries(casos)) assert.equal(Cr.adivinharTipo(formato), tipo, formato);
  for (const t of Cr.REGUA_PRECO) {
    assert.ok(Cr.ENTREGA_POR_TIPO[t.tipo] && Cr.ESTRUTURA_POR_TIPO[t.tipo], t.tipo);
    const e = Cr.ENTREGA_POR_TIPO[t.tipo];
    assert.deepEqual(Cr.ajustarEntregaDaIdeia({ tipo: t.tipo, duracoes: e.duracoes.slice() }).duracoes, e.duracoes, t.tipo);
  }
  const portal = Cr.lerKit(ideiaKit({ tipo: "portal", precos: ["R$ 500"] })).kit.ideias[0];
  assert.ok(portal.precos.every((p) => / por mês$/.test(p)));
});

test("todos os pedidos pedem fidelidade ao que ela faz, com as palavras dela (29/12)", () => {
  assert.match(Cr.REGRAS_FIXAS, /FIDELIDADE AO QUE ELA FAZ/);
  assert.match(Cr.REGRAS_FIXAS, /sem fazer logo nem paleta de cores/);
  assert.match(Cr.REGRAS_FIXAS, /QUANDO ELA AINDA NÃO SABE EXPLICAR O PRÓPRIO TRABALHO/);
  for (const p of [Cr.PROMPT_KIT, Cr.PROMPT_CARTA, Cr.PROMPT_COMUNICACAO]) assert.match(p, /FIDELIDADE AO QUE ELA FAZ/);
});

test("frase da etapa 3 fica na voz da aluna, mesmo com dor escrita na voz da cliente (29/12)", () => {
  const r = Cr.respostasVazias();
  r.e1.buscam = ["uma marca que saia de dentro delas"];
  r.e3.dor = "não saber dizer o que a minha marca precisa dizer";
  r.e3.medo = "ficar parecida com todo mundo do meu nicho";
  assert.equal(Cr.fraseDaEtapa(3, r, null), "A minha cliente vive sem saber dizer o que a marca dela precisa dizer, e o que mais pesa é ficar parecida com todo mundo do nicho dela. Eu resolvo isso do meu jeito: uma marca que saia de dentro dela.");
  assert.equal(Cr.vozDaCliente("a sensação de comer bem e o corpo não responder"), "a sensação de comer bem e o corpo não responder");
  assert.match(Cr.PROMPT_KIT, /Nunca use minha, meu, eu ou mim nas dores/);
});
