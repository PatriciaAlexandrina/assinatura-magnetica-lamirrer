/* =========================================================================
   CONSTRUTOR "MONTE O SEU PRODUTO" (Assinatura Magnética)
   Decisão da Patrícia (14/12, texto v3): estrutura no modelo da Thalassa, com a cara dela.
   7 etapas + fechamento (16/12: 6 comunicação e 7 venda; a comunicação é escrita depois do produto montado). A aluna escolhe e ajusta sugestões que a IA prepara UMA vez
   (o kit, logo depois da leitura). Frases ao vivo, avisos e teste do espelho rodam aqui,
   sem IA. No fim, a carta da assistente (até 2) e o pedido pronto pra IA dela.
   Este arquivo roda na página, no servidor (supabase/functions/construtor-quiz) e nos testes.
   ========================================================================= */

const MAX_CARTAS = 2;
const LIMITE_BIO = 150;

const ABERTURA_CONSTRUTOR = {
  titulo: "Monte o seu produto",
  texto: "A sua leitura mostrou quem você é e como o seu trabalho funciona melhor. Agora a gente transforma isso em um produto, e começa por você, porque um produto que nasce de quem você é fica de pé com mais facilidade. Em cada etapa você encontra um trecho da sua leitura e sugestões feitas a partir dela. Escolha o que soa como você e ajuste com as suas palavras.",
  noFim: [
    "o que já é seu e o que você pode criar com isso;",
    "a dor que você resolve do seu jeito;",
    "o produto, com nome, partes e ritmo;",
    "a promessa, a oferta e o preço, testados no espelho;",
    "o seu tom, a sua história, a sua bio, um texto de apresentação e 3 posts prontos;",
    "o seu ciclo de venda, com um cronograma semana a semana no tempo que você tem;",
    "o mapa do que vem depois, com as outras ideias que você marcou;",
    "a carta da assistente sobre o produto inteiro;",
    "a ficha do produto em PDF e um pedido pronto pra continuar com a sua IA."
  ],
  tempo: "Cerca de 10 minutos por etapa. Tudo fica salvo enquanto você escreve, e você pode parar e voltar de qualquer aparelho."
};

const ETAPAS_CONSTRUTOR = [
  {
    n: 1,
    titulo: "O que já é seu",
    chamada: "O que as suas clientes vêm buscar com você e o que você faz com naturalidade.",
    ensino: "Antes de pensar na cliente, olhe pro que você já entrega. Tem coisas que você faz com tanta naturalidade que nem percebe que valem dinheiro: o jeito de explicar, o cuidado com o detalhe, a forma como as pessoas saem de perto de você. O seu produto nasce daí.",
    raso: [
      "Escrever o que você faz, como \"atendimento nutricional\", e deixar de fora como você faz. O como é o que só você tem.",
      "Achar que o que é fácil pra você é fácil pra todo mundo. Se as clientes voltam por isso, isso tem valor."
    ]
  },
  {
    n: 2,
    titulo: "O que você pode criar",
    chamada: "As ideias de produto que nascem do que é seu, e por qual você começa.",
    ensino: "Com o que é seu, dá pra criar mais de um produto. Aqui você enxerga as possibilidades antes de escolher por onde começar. Marque as ideias que dão vontade de criar, e a que acender mais vira o seu primeiro produto. As outras ficam guardadas no seu mapa do que vem depois.",
    raso: [
      "Escolher o produto que parece dar mais dinheiro e deixar de lado o que dá vontade de fazer. Um produto que você gosta de entregar tem mais chance de chegar ao fim.",
      "Querer lançar todas as ideias juntas. Uma de cada vez deixa espaço pra você aprender com a primeira."
    ]
  },
  {
    n: 3,
    titulo: "A dor que você resolve do seu jeito",
    chamada: "A dor da sua cliente, escrita do jeito que ela fala.",
    ensino: "Agora sim, a cliente. Um primeiro produto resolve uma coisa só, e a cliente compra quando reconhece o problema dela nas suas palavras. A dor certa é aquela que encontra o que você já entrega, a que você resolve do seu jeito.",
    raso: [
      "Escolher uma dor larga demais, como \"ter uma vida melhor\". Ninguém sabe dizer quando isso ficou resolvido.",
      "Escrever com termos da sua área. A cliente passa reto porque não se reconhece."
    ]
  },
  {
    n: 4,
    titulo: "O produto no seu ritmo",
    chamada: "Nome, pra quem é, duração e as partes do produto.",
    ensino: "Agora você dá corpo à ideia que escolheu na etapa 2: nome, pra quem é, quanto dura e o que a cliente encontra em cada parte, na ordem em que ela vai usar. Entre 3 e 6 partes basta. O produto precisa caber no seu ritmo, porque é você quem vai entregar.",
    raso: [
      "Colocar tudo o que você sabe. Um produto bom leva pelo caminho mais curto até o resultado, e o que sobra vira o próximo produto.",
      "Desenhar uma entrega que pede mais energia do que você tem. Se pesa só de olhar, ela precisa ficar menor."
    ]
  },
  {
    n: 5,
    titulo: "A promessa com a sua voz",
    chamada: "A promessa, o que está incluído e o preço.",
    ensino: "A promessa diz o que a cliente consegue fazer ou ver depois do seu produto. Ela precisa ser concreta o bastante pra cliente imaginar o resultado, e precisa soar como você. A oferta mostra tudo o que está incluído, com as condições que protegem a sua energia. E o preço nasce do reconhecimento do seu valor: o tempo e a energia que a entrega pede, o valor que o resultado tem pra cliente e a realidade do seu público.",
    raso: [
      "Usar palavras bonitas e vagas, como \"transformar\" ou \"destravar\". Soa bem e a cliente não consegue imaginar nada.",
      "Prometer prazo de resultado ou número de faturamento. A promessa fala do que o produto entrega, e o ritmo de cada cliente é dela."
    ]
  },
  {
    n: 6,
    titulo: "A sua comunicação",
    chamada: "O seu jeito de falar, a sua história e os primeiros textos do produto.",
    ensino: "A cliente compra de quem ela reconhece. Por isso a comunicação começa pelo seu jeito de falar e pela história que só você tem, antes de qualquer post. Quando o tom e a história estão claros, escrever fica mais leve, porque você para de inventar um jeito novo a cada texto e passa a repetir com variações o que já é seu.",
    raso: [
      "Copiar o tom de quem você admira. A cliente sente quando a voz é emprestada, e você se cansa tentando manter um jeito de falar que pede esforço o tempo todo.",
      "Contar a história inteira, da infância até hoje. A cliente precisa do pedaço que explica por que você faz o que faz, e ele cabe em poucas frases.",
      "Escrever posts que só ensinam. Ensinar aproxima, e o post também precisa mostrar que o seu produto existe e como chegar até você."
    ]
  },
  {
    n: 7,
    titulo: "A sua venda",
    chamada: "O caminho até a cliente, o ciclo de venda e o que fazer em cada semana.",
    ensino: "Vender também tem ciclo. Primeiro vem o recolhimento, quando você prepara e decide. Depois a criação, quando você escreve e grava. Então a expansão, quando você convida. E por fim a colheita, quando as vendas fecham e você descansa antes de entregar. Cada fase vira tarefas que cabem no tempo que você marcou que tem por semana, e respeitar as quatro fases faz a venda caber em você.",
    raso: [
      "Pular direto pra expansão e abrir as vendas sem aviso. A cliente precisa de tempo pra conhecer o produto antes de decidir.",
      "Planejar a semana com o tempo que você gostaria de ter. O cronograma parte das horas que você marcou no quiz, e o que não couber vai pra semana seguinte.",
      "Esquecer da colheita. Sem descanso no fim, a entrega começa com você já cansada."
    ]
  }
];

// 7 etapas; o fechamento é a "etapa 8" na navegação.
const TOTAL_ETAPAS = 7;
const ETAPA_FECHAMENTO = 8;

const CONFERENCIA_DOR = [
  { chave: "um", pergunta: "É um problema só?" },
  { chave: "resolvido", pergunta: "Dá pra saber quando ficou resolvido?" },
  { chave: "logo", pergunta: "Ela quer resolver isso logo?" },
  { chave: "palavras", pergunta: "Ela diria isso com essas palavras?" },
  { chave: "combina", pergunta: "Isso combina com o que você escreveu na etapa 1?" }
];

const CONFERENCIA_FINAL = [
  { chave: "dor", pergunta: "A dor está nas palavras da cliente?" },
  { chave: "promessa", pergunta: "A promessa é concreta e soa como você?" },
  { chave: "ritmo", pergunta: "O produto cabe no seu ritmo de entrega?" },
  { chave: "preco", pergunta: "Você consegue dizer o preço sem pedir desculpa?" },
  { chave: "voz", pergunta: "O seu tom e a sua história soam como você?" },
  { chave: "ciclo", pergunta: "Você sabe em que fase do ciclo está e o que vem depois?" }
];

const ESPELHO_ENTREGA = {
  pergunta: "Olhando o produto inteiro, como você se sente ao imaginar a entrega?",
  opcoes: [
    { valor: "leve", texto: "Leve, dá pra entregar bem" },
    { valor: "pesa", texto: "Dá, mas vai pesar" },
    { valor: "cansei", texto: "Já cansei só de olhar" }
  ],
  resposta: "Vale deixar o produto mais leve. Veja se dá pra juntar partes, encurtar a duração ou passar algo pro próximo produto."
};

const ESPELHO_PROMESSA = {
  pergunta: "Leia a sua promessa em voz alta. Você se sente inteira ou se encolhe?",
  opcoes: [{ valor: "inteira", texto: "Me sinto inteira" }, { valor: "encolho", texto: "Me encolho um pouco" }],
  resposta: "Quando a gente se encolhe, a frase costuma estar grande demais pra nós ou distante do nosso jeito de falar. Troque uma palavra por uma que você usaria numa conversa com uma cliente."
};

const ESPELHO_PRECO = {
  pergunta: "Imagine uma cliente perguntando o preço. Você consegue dizer o valor sem pedir desculpa?",
  opcoes: [{ valor: "sim", texto: "Consigo" }, { valor: "nao", texto: "Ainda não" }],
  resposta: "Volte pro que você escreveu na etapa 1. É isso que a cliente está levando. Se o preço ainda parece alto pra você, pergunte se ele é justo com o seu tempo e a sua energia, e ajuste só se ele não for."
};

const ESPELHO_IDEIA = "Entre as que você marcou, qual você teria vontade de começar amanhã?";

const ESPELHO_COMUNICACAO = {
  pergunta: "Leia o seu texto de apresentação em voz alta. Parece você falando com uma cliente?",
  opcoes: [{ valor: "eu", texto: "Parece eu" }, { valor: "outra", texto: "Parece outra pessoa" }],
  resposta: "Procure a frase que soou distante e troque por uma que você diria numa consulta, numa aula ou numa conversa no WhatsApp. O seu jeito de falar no dia a dia já serve pro seu produto."
};

const ESPELHO_CRONOGRAMA = {
  pergunta: "Olhando o seu cronograma, você consegue se ver fazendo isso numa semana comum, sem tirar horas do seu descanso?",
  opcoes: [{ valor: "consigo", texto: "Consigo" }, { valor: "apertado", texto: "Está apertado" }],
  resposta: "Aumente uma fase em uma semana ou tire uma tarefa da expansão. Vender no seu ritmo guarda a energia que você vai usar pra entregar."
};

const CAMINHOS = ["lista de espera", "convite com data", "conversa com quem já demonstrou interesse"];

const CANAIS = ["stories", "WhatsApp", "direct", "e-mail", "grupo ou comunidade", "presencial"];
const MAX_CANAIS = 2;
const MAX_POSTS = 3;

// Sugestão a partir do tempo por semana marcado no quiz (aprovada em 16/12).
const TEMPO_SUGESTAO = {
  "Menos de 2 horas": { semanas: 2, tarefas: 2 },
  "De 2 a 4 horas": { semanas: 2, tarefas: 3 },
  "De 5 a 8 horas": { semanas: 1, tarefas: 4 },
  "Mais de 8 horas": { semanas: 1, tarefas: 5 }
};
const TEMPO_PADRAO = { semanas: 1, tarefas: 3 };

/* O tempo por semana vem das respostas do quiz (limites_hoje.tempo, texto ou lista). */
function sugestaoPorTempo(limites) {
  const t = limites && limites.tempo;
  const valor = Array.isArray(t) ? t[0] : t;
  return TEMPO_SUGESTAO[valor] || TEMPO_PADRAO;
}

const FASES_CICLO = [
  { chave: "recolhimento", titulo: "Recolhimento", texto: "você prepara e decide" },
  { chave: "criacao", titulo: "Criação", texto: "você escreve e grava" },
  { chave: "expansao", titulo: "Expansão", texto: "você convida" },
  { chave: "colheita", titulo: "Colheita", texto: "as vendas fecham e você descansa antes de entregar" }
];

/* ---------------- avisos automáticos (sem IA) ---------------- */

const PALAVRAS_VAGAS = [
  "transformar", "transforma", "transformação", "transformações", "transformada", "transformado",
  "destravar", "destrava", "destravada", "potencializar", "potencialize", "alavancar", "alavanque",
  "ressignificar", "ressignifica", "desbloquear", "desbloqueio", "empoderar", "empoderada", "empoderamento",
  "próximo nível", "melhor", "melhores", "melhorar", "melhore", "incrível", "incríveis",
  "plenitude", "sucesso", "abundância"
];

function escaparRegex(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

/* Palavras vagas encontradas no texto, na ordem e sem repetir. */
function palavrasVagas(texto) {
  const t = String(texto || "");
  const achadas = [];
  for (const p of PALAVRAS_VAGAS) {
    const re = new RegExp("(?<![\\p{L}])" + escaparRegex(p) + "(?![\\p{L}])", "iu");
    const m = t.match(re);
    if (m && !achadas.some((a) => a.toLowerCase() === m[0].toLowerCase())) achadas.push(m[0]);
  }
  return achadas;
}

/* Prazo de resultado ou número de faturamento. */
function temPrazoOuFaturamento(texto) {
  const t = String(texto || "");
  return /\bem\s+(?:até\s+)?\d+\s*(?:dias?|semanas?|meses|m[eê]s|horas?)\b/i.test(t) ||
    /\bfatur\w*/i.test(t) || /R\$\s*\d/.test(t) || /\b\d+\s*(?:mil|k)\b/i.test(t);
}

/* 16/12: nos posts, prazo de ENTREGA ("mando em até 2 dias") e o preço são informação do produto.
   Só conta prazo de resultado e número de faturamento. */
function temPrazoDeResultadoNoPost(texto) {
  const frases = String(texto || "").split(/(?<=[.!?])\s+|\n+/);
  const entrega = /\b(?:entreg\w*|mand\w*|envi\w*|receb\w*|devolutiva|prazo combinado|respond\w*|vagas?)\b/i;
  return frases.some((f) => {
    if (/\bfatur\w*/i.test(f) || /\b\d+\s*(?:mil|k)\b/i.test(f)) return true;
    return /\bem\s+(?:até\s+)?\d+\s*(?:dias?|semanas?|meses|m[eê]s|horas?)\b/i.test(f) && !entrega.test(f);
  });
}

function contarPalavrasSimples(texto) {
  return (String(texto || "").match(/\S+/g) || []).length;
}

function avisoPalavraVaga(texto) {
  const v = palavrasVagas(texto);
  if (!v.length) return null;
  return "\"" + v[0] + "\" é uma palavra vaga. Como a sua cliente percebe isso na vida dela? O que ela consegue ver ou fazer?";
}

/* ---------------- respostas da aluna ---------------- */

function respostasVazias() {
  return {
    e1: { buscam: [], naturalidade: [], frase_cliente: "" },
    e2: { marcadas: [], propria: "", primeira: "" },
    e3: { dores: [], dor: "", repete: "", medo: "", conf: {} },
    e4: { nome: "", para_quem: "", duracao: "", partes: [], guardar: "", espelho: "" },
    e5: { promessa: "", incluido: [], condicoes: "", preco: "", espelho_promessa: "", espelho_preco: "" },
    e6: { tom: [], historia: "", bio: "", apresentacao: "", posts: [], espelho: "" },
    e7: { caminho: "", canais: [], tarefas: { recolhimento: [], criacao: [], expansao: [], colheita: [] },
          convite: "", colheita: "", inicio: "", semanas: {}, por_semana: 0, espelho: "" },
    final: {}
  };
}

/* Antes de 16/12 a etapa 6 era o ciclo de venda inteiro. O que era de venda passa pra etapa 7. */
function migrarEtapa6Antiga(r) {
  const e6 = r.e6 && typeof r.e6 === "object" ? r.e6 : null;
  if (!e6 || r.e7 || !["caminho", "convite", "colheita", "recolhimento", "inicio"].some((k) => k in e6)) return r;
  const copia = Object.assign({}, r);
  const recolhimento = String(e6.recolhimento || "").split("\n").map((l) => l.replace(/^\s*-\s*/, "").trim()).filter(Boolean);
  copia.e7 = {
    caminho: e6.caminho || "", convite: e6.convite || "", colheita: e6.colheita || "", inicio: e6.inicio || "",
    semanas: e6.semanas || {}, tarefas: { recolhimento, criacao: [], expansao: [], colheita: [] }
  };
  copia.e6 = { bio: e6.bio || "" };
  return copia;
}

/* Junta o que veio salvo com a estrutura vazia (campos novos não quebram respostas antigas). */
function normalizarRespostas(salvas) {
  const base = respostasVazias();
  const r = migrarEtapa6Antiga(salvas && typeof salvas === "object" ? salvas : {});
  for (const k of Object.keys(base)) {
    base[k] = Object.assign(base[k], r[k] && typeof r[k] === "object" ? r[k] : {});
  }
  base.e7.tarefas = Object.assign({ recolhimento: [], criacao: [], expansao: [], colheita: [] }, base.e7.tarefas || {});
  base.e7.semanas = Object.assign({}, base.e7.semanas || {});
  base.e6.posts = (Array.isArray(base.e6.posts) ? base.e6.posts : []).filter((p) => p && typeof p === "object");
  // Retrato dos rascunhos da IA que ela recebeu (troca automática, 16/12).
  base.sugestoes = r.sugestoes && typeof r.sugestoes === "object" ? r.sugestoes : null;
  return base;
}

/* Quantas tarefas cabem por semana: o que ficou salvo da etapa 7 ou o padrão. */
function tarefasPorSemana(r) {
  return Number(r.e7.por_semana) > 0 ? Number(r.e7.por_semana) : TEMPO_PADRAO.tarefas;
}
function postsPreenchidos(r) {
  return (r.e6.posts || []).filter((p) => preenchido(p.texto));
}

const preenchido = (t) => String(t || "").trim().length > 0;
const listaPreenchida = (l) => (l || []).filter(preenchido);

/* A ideia escolhida na etapa 2: uma do kit (por índice "k0", "k1"...) ou a da própria aluna. */
function ideiaEscolhida(r, kit) {
  const id = (r && r.e2 && r.e2.primeira) || "";
  if (id === "propria") {
    const t = String(r.e2.propria || "").trim();
    return t ? { id, nome: t, formato: "ideia sua", resumo: "", nomes: [], partes: [], promessas: [], incluido: [] } : null;
  }
  const m = /^k(\d+)$/.exec(id);
  const ideias = (kit && kit.ideias) || [];
  if (m && ideias[Number(m[1])]) return Object.assign({ id }, ideias[Number(m[1])]);
  return null;
}

/* As outras ideias marcadas, pro mapa do que vem depois. */
function outrasIdeias(r, kit) {
  const ideias = (kit && kit.ideias) || [];
  return (r.e2.marcadas || []).filter((id) => id !== r.e2.primeira).map((id) => {
    if (id === "propria") return preenchido(r.e2.propria) ? { nome: r.e2.propria.trim(), formato: "ideia sua" } : null;
    const m = /^k(\d+)$/.exec(id);
    return m && ideias[Number(m[1])] ? ideias[Number(m[1])] : null;
  }).filter(Boolean);
}

function etapaCompleta(n, r, kit) {
  switch (n) {
    case 1: return listaPreenchida(r.e1.buscam).length > 0 && listaPreenchida(r.e1.naturalidade).length > 0;
    case 2: return !!ideiaEscolhida(r, kit);
    case 3: return preenchido(r.e3.dor) && preenchido(r.e3.medo) && CONFERENCIA_DOR.every((c) => r.e3.conf[c.chave] === "sim" || r.e3.conf[c.chave] === "nao");
    case 4: return preenchido(r.e4.nome) && preenchido(r.e4.para_quem) && preenchido(r.e4.duracao) && listaPreenchida(r.e4.partes).length >= 3 && preenchido(r.e4.espelho);
    case 5: return preenchido(r.e5.promessa) && listaPreenchida(r.e5.incluido).length > 0 && preenchido(r.e5.preco) && preenchido(r.e5.espelho_promessa) && preenchido(r.e5.espelho_preco);
    case 6: return listaPreenchida(r.e6.tom).length > 0 && preenchido(r.e6.historia) && preenchido(r.e6.bio) && preenchido(r.e6.apresentacao) && postsPreenchidos(r).length >= MAX_POSTS && preenchido(r.e6.espelho);
    case 7: return preenchido(r.e7.caminho) && listaPreenchida(r.e7.canais).length > 0 && preenchido(r.e7.convite) && preenchido(r.e7.colheita) && preenchido(r.e7.espelho);
    default: return false;
  }
}

/* 16/12: o que ainda falta pra seguir, em palavras simples (a página mostra no lugar de "complete os campos"). */
function oQueFalta(n, r, kit) {
  const f = [];
  const se = (cond, t) => { if (cond) f.push(t); };
  if (n === 1) { se(!listaPreenchida(r.e1.buscam).length, "marcar o que as clientes vêm buscar"); se(!listaPreenchida(r.e1.naturalidade).length, "marcar o que você faz com naturalidade"); }
  if (n === 2) se(!ideiaEscolhida(r, kit), "escolher no teste do espelho por qual ideia você começa");
  if (n === 3) { se(!preenchido(r.e3.dor), "escolher a dor"); se(!preenchido(r.e3.medo), "escolher o medo da cliente"); se(!CONFERENCIA_DOR.every((c) => r.e3.conf[c.chave] === "sim" || r.e3.conf[c.chave] === "nao"), "responder a conferência da dor"); }
  if (n === 4) {
    se(!preenchido(r.e4.nome), "o nome do produto"); se(!preenchido(r.e4.para_quem), "pra quem é"); se(!preenchido(r.e4.duracao), "a duração ou o prazo");
    const p = listaPreenchida(r.e4.partes).length; se(p < 3, p ? "mais " + (3 - p) + (3 - p > 1 ? " partes" : " parte") : "pelo menos 3 partes");
    se(!preenchido(r.e4.espelho), "responder o teste do espelho");
  }
  if (n === 5) { se(!preenchido(r.e5.promessa), "a promessa"); se(!listaPreenchida(r.e5.incluido).length, "o que está incluído"); se(!preenchido(r.e5.preco), "o preço"); se(!preenchido(r.e5.espelho_promessa) || !preenchido(r.e5.espelho_preco), "responder os testes do espelho"); }
  if (n === 6) {
    se(!listaPreenchida(r.e6.tom).length, "marcar o seu tom"); se(!preenchido(r.e6.historia), "a sua história"); se(!preenchido(r.e6.bio), "a bio"); se(!preenchido(r.e6.apresentacao), "o texto de apresentação");
    const p = postsPreenchidos(r).length; se(p < MAX_POSTS, p ? "escolher mais " + (MAX_POSTS - p) + (MAX_POSTS - p > 1 ? " posts" : " post") : "escolher 3 posts");
    se(!preenchido(r.e6.espelho), "responder o teste do espelho");
  }
  if (n === 7) { se(!preenchido(r.e7.caminho), "o caminho"); se(!listaPreenchida(r.e7.canais).length, "um canal"); se(!preenchido(r.e7.convite), "o convite"); se(!preenchido(r.e7.colheita), "a colheita"); se(!preenchido(r.e7.espelho), "responder o teste do espelho"); }
  return f;
}

function finalRespondido(r) {
  return CONFERENCIA_FINAL.every((c) => r.final[c.chave] === "sim" || r.final[c.chave] === "nao");
}

/* "concluida", "disponivel" ou "bloqueada" (a anterior ainda não está completa). Etapa 8 = fechamento. */
function situacaoDaEtapaConstrutor(n, r, kit) {
  for (let i = 1; i < n; i++) if (!etapaCompleta(i, r, kit)) return "bloqueada";
  if (n === ETAPA_FECHAMENTO) return "disponivel";
  return etapaCompleta(n, r, kit) ? "concluida" : "disponivel";
}

function construtorCompleto(r, kit) {
  for (let n = 1; n <= TOTAL_ETAPAS; n++) if (!etapaCompleta(n, r, kit)) return false;
  return true;
}

/* Primeira etapa que ainda falta (8 = tudo pronto, vai pro fechamento). */
function proximaEtapa(r, kit) {
  for (let n = 1; n <= TOTAL_ETAPAS; n++) if (!etapaCompleta(n, r, kit)) return n;
  return ETAPA_FECHAMENTO;
}

/* ---------------- semanas que cabem as tarefas (16/12) ---------------- */

/* Quantas semanas cada fase precisa pra caber as tarefas dela no limite por semana. */
function semanasNecessarias(r) {
  const max = tarefasPorSemana(r);
  const out = {};
  for (const f of FASES_CICLO) out[f.chave] = Math.min(8, Math.max(1, Math.ceil(listaPreenchida(r.e7.tarefas[f.chave]).length / max)));
  return out;
}

/* Aumenta (nunca diminui) as semanas de cada fase até as tarefas caberem. Devolve true se mudou algo. */
function ajustarSemanas(r) {
  const precisa = semanasNecessarias(r);
  let mudou = false;
  for (const f of FASES_CICLO) {
    const atual = Number(r.e7.semanas[f.chave]) || 1;
    if (precisa[f.chave] > atual) { r.e7.semanas[f.chave] = precisa[f.chave]; mudou = true; }
  }
  return mudou;
}

/* ---------------- textos que não falam do produto (16/12) ---------------- */

function semEspacos(t) { return String(t || "").replace(/\s+/g, " ").trim().toLowerCase(); }

/* Os textos da etapa 6 ou 7 que não citam o nome do produto. Costuma ser sinal de texto escrito pra outro produto. */
function textosSemONome(n, r) {
  const nome = semEspacos(r.e4.nome);
  if (!nome) return [];
  const falta = (t) => preenchido(t) && !semEspacos(t).includes(nome);
  const out = [];
  if (n === 6) {
    if (falta(r.e6.apresentacao)) out.push("o texto de apresentação");
    postsPreenchidos(r).forEach((p, i) => { if (falta(p.texto)) out.push("o post " + (i + 1)); });
  }
  if (n === 7 && falta(r.e7.convite)) out.push("o convite");
  return out;
}

/* ---------------- troca automática dos rascunhos (16/12) ----------------
   Decisão da Patrícia: quando a IA escreve os textos de um produto novo, o campo que a aluna não mexeu
   (ainda igual ao rascunho anterior, ou vazio) recebe o texto novo sozinho. O que ela escreveu ou ajustou
   nunca é apagado: fica, e o aviso de "não cita o nome do produto" com o botão cuida dele.
   r.sugestoes guarda o retrato dos rascunhos que ela recebeu, pra saber se mexeu. */

function textoDoPostSugerido(p) {
  return [p.abertura, p.desenvolvimento, p.fechamento].filter(preenchido).join("\n\n");
}

function retratoDaComunicacao(com) {
  const tarefas = {};
  for (const f of FASES_CICLO) tarefas[f.chave] = ((com.tarefas && com.tarefas[f.chave]) || []).slice();
  return {
    produto: com.produto || "",
    apresentacao: com.apresentacao || "",
    bios: (com.bios || []).slice(),
    posts: (com.posts || []).map((p) => ({ tema: p.tema || "", texto: textoDoPostSugerido(p) })),
    convite: com.convite || "",
    caminho: (com.caminho && com.caminho.tipo) || "",
    canais: ((com.canais && com.canais.lista) || []).slice(0, MAX_CANAIS),
    tarefas
  };
}

/* Põe os rascunhos da comunicação nos campos que a aluna não mexeu. Roda uma vez por versão dos rascunhos.
   Devolve { trocados, mantidos } com o nome de cada campo, ou null se não havia nada a fazer. */
function aplicarComunicacao(r, com) {
  if (!com) return null;
  const novo = retratoDaComunicacao(com);
  const antes = r.sugestoes && typeof r.sugestoes === "object" ? r.sugestoes : null;
  if (antes && antes.produto === novo.produto) return null;
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const vazio = (v) => Array.isArray(v) ? listaPreenchida(v).length === 0 : !preenchido(v);
  const trocados = [], mantidos = [];
  // Campo simples: vazio ou igual ao rascunho anterior -> recebe o novo.
  const campo = (rotulo, atual, velho, novoValor, gravar) => {
    if (vazio(novoValor) || igual(atual, novoValor)) return;
    if (vazio(atual)) { gravar(novoValor); return; }
    if (antes && igual(atual, velho)) { gravar(novoValor); trocados.push(rotulo); return; }
    mantidos.push(rotulo);
  };
  campo("o texto de apresentação", r.e6.apresentacao, antes && antes.apresentacao, novo.apresentacao, (v) => { r.e6.apresentacao = v; });
  // A bio é escolhida entre as sugeridas: vazia recebe a 1ª (nenhum campo começa vazio, 16/12); antiga troca pela da mesma posição.
  if (!preenchido(r.e6.bio) && novo.bios[0]) r.e6.bio = novo.bios[0];
  else if (preenchido(r.e6.bio) && !novo.bios.includes(r.e6.bio)) {
    const i = antes ? (antes.bios || []).indexOf(r.e6.bio) : -1;
    if (i >= 0 && novo.bios[i]) { r.e6.bio = novo.bios[i]; trocados.push("a bio"); } else mantidos.push("a bio");
  }
  // Posts escolhidos das sugestões: troca pelo post na mesma posição, se ela não mexeu no texto.
  (r.e6.posts || []).forEach((p, k) => {
    const i = Number(p.do_kit);
    const sug = Number.isInteger(i) && i >= 0 ? novo.posts[i] : null;
    if (!preenchido(p.texto) || (sug && p.texto === sug.texto)) return;
    const velho = antes && Number.isInteger(i) && i >= 0 ? (antes.posts || [])[i] : null;
    if (sug && velho && p.texto === velho.texto) { p.texto = sug.texto; p.tema = sug.tema; trocados.push("o post " + (k + 1)); }
    else mantidos.push("o post " + (k + 1));
  });
  campo("o caminho", r.e7.caminho, antes && antes.caminho, novo.caminho, (v) => { r.e7.caminho = v; });
  campo("os canais", listaPreenchida(r.e7.canais), antes && antes.canais, novo.canais, (v) => { r.e7.canais = v.slice(); });
  campo("o convite", r.e7.convite, antes && antes.convite, novo.convite, (v) => { r.e7.convite = v; });
  for (const f of FASES_CICLO) {
    campo("as tarefas de " + f.titulo.toLowerCase(), listaPreenchida(r.e7.tarefas[f.chave]), antes && antes.tarefas && antes.tarefas[f.chave], novo.tarefas[f.chave],
      (v) => { r.e7.tarefas[f.chave] = v.slice(); });
  }
  r.sugestoes = novo;
  return { trocados, mantidos };
}

/* ---------------- avisos por etapa ---------------- */

/* 16/12: os avisos da etapa 7 explicam o porquê ligado ao que ELA marcou no quiz (tempo por semana e o que pesa na divulgação). */
function contextoDoQuiz(limites) {
  const l = limites || {};
  const tempo = Array.isArray(l.tempo) ? l.tempo[0] : l.tempo;
  const pesa = (l.divulgacao || []).filter((x) => x && !/^Nenhum/.test(x));
  const pesaEntrega = (l.entrega || []).filter((x) => x && !/^Nenhum/.test(x));
  return { tempo: tempo ? minuscula(tempo) : "", pesa, pesaEntrega };
}

function avisosDaEtapa(n, r, limites) {
  const a = [];
  const ctx = contextoDoQuiz(limites);
  const seuTempo = ctx.tempo ? "Você marcou no quiz que tem " + ctx.tempo + " por semana pro seu negócio" : "O seu tempo por semana é limitado";
  const vaga = (t) => { const v = avisoPalavraVaga(t); if (v) a.push(v); };
  // 17/12: os avisos de ritmo das etapas 4 e 6 também dizem o porquê com o que ela marcou no quiz.
  const naEntrega = ctx.pesaEntrega.length ? "No quiz, você marcou que pesa na entrega " + minuscula(listaEmFrase(ctx.pesaEntrega)) + ". " : "";
  const naDivulgacao = ctx.pesa.length ? ", e que pesa pra você " + minuscula(listaEmFrase(ctx.pesa)) : "";
  // 16/12: a etapa 1 não confere palavra vaga ("transformar o confuso em etapas" é concreto ali); a conferência fica na promessa e nos textos de venda.
  if (n === 3) {
    vaga(r.e3.dor);
    if (CONFERENCIA_DOR.some((c) => r.e3.conf[c.chave] === "nao")) a.push("Vale ajustar essa dor antes de seguir. Tente escrever um pedaço menor e mais concreto dela.");
  }
  if (n === 4) {
    const p = listaPreenchida(r.e4.partes).length;
    if (p > 0 && p < 3) a.push("Com tão poucas partes, a cliente pode sentir que falta caminho. Veja se alguma parte se divide em duas.");
    if (p > 6) a.push(naEntrega + "Muitas partes deixam o produto pesado pra você entregar e pra ela usar. Veja quais podem se juntar.");
    const sobrando = [["no nome", r.e4.nome], ["no campo pra quem é", r.e4.para_quem], ["na duração", r.e4.duracao]]
      .filter(([, t]) => / {2,}/.test(String(t || "").trim())).map(([c]) => c);
    if (sobrando.length) a.push("Tem espaço sobrando " + listaEmFrase(sobrando) + ". Vale conferir, porque esse texto vai pra ficha, pro PDF e pros seus posts do jeito que está.");
    if (!preenchido(r.e4.guardar)) a.push(seuTempo + ". Guardar algo pro próximo produto protege esse tempo quando a cliente pedir mais.");
    if (r.e4.espelho === "pesa" || r.e4.espelho === "cansei") a.push(naEntrega + ESPELHO_ENTREGA.resposta);
  }
  if (n === 5) {
    vaga(r.e5.promessa);
    if (temPrazoOuFaturamento(r.e5.promessa)) a.push("A promessa fala do que o produto entrega. O ritmo de cada cliente é dela, então tire o prazo ou o número.");
    if (contarPalavrasSimples(r.e5.promessa) > 25) a.push("A promessa ficou longa. Tente dizer em uma frase que caiba na bio.");
    if (r.e5.espelho_promessa === "encolho") a.push(ESPELHO_PROMESSA.resposta);
    if (r.e5.espelho_preco === "nao") a.push(ESPELHO_PRECO.resposta);
  }
  if (n === 6) {
    if (String(r.e6.bio || "").length > LIMITE_BIO) a.push("A bio passou do limite de " + LIMITE_BIO + " caracteres do Instagram.");
    // 16/12: bio, apresentação, posts e convite não conferem palavra vaga ("eu transformo a roupa que você já tem" é concreto).
    // A conferência fica na dor e na promessa, onde "transformar a sua vida" deixa a cliente sem imaginar nada.
    if (contarPalavrasSimples(r.e6.apresentacao) > 200) a.push("O texto de apresentação passou de 200 palavras. Tente deixar só o que a cliente precisa pra saber se é com você. Texto curto também é mais leve pra você repetir em post, conversa e live.");
    const posts = postsPreenchidos(r);
    if (posts.some((p) => temPrazoDeResultadoNoPost(p.texto))) a.push("Um dos posts fala em prazo de resultado ou número de faturamento. Conte o que a cliente vive e o que o produto entrega, e deixe o ritmo com ela.");
    if (posts.length > MAX_POSTS) a.push(seuTempo + naDivulgacao + ". Três posts bem escritos bastam pra começar. Guarde os outros pro próximo ciclo.");
    const semNome6 = textosSemONome(6, r);
    if (semNome6.length) a.push(listaEmFrase(semNome6).replace(/^./, (c) => c.toUpperCase()) + " não " + (semNome6.length > 1 ? "citam" : "cita") + " o nome do produto. Quando o texto não diz o que você vende, a cliente gosta do conteúdo e não sabe como chegar até você. Confira também se ele foi escrito pra outra ideia de produto.");
    if (r.e6.espelho === "outra") a.push(ESPELHO_COMUNICACAO.resposta);
  }
  if (n === 7) {
    if (preenchido(r.e7.colheita) && !/descans|pausa|folga|respir/i.test(r.e7.colheita)) a.push("Reserve alguns dias de descanso entre fechar as vendas e começar a entregar. Vender gasta uma energia, entregar gasta outra. Sem a pausa no meio, você começa a entrega já cansada, e a cliente sente.");
    if (listaPreenchida(r.e7.canais).length > MAX_CANAIS) a.push(seuTempo + (ctx.pesa.length ? ", e que pesa pra você " + minuscula(listaEmFrase(ctx.pesa)) : "") + ". Cada canal pede presença: postar, responder, acompanhar quem chegou. Com dois, você cuida bem de cada um sem tirar horas do seu descanso. Fique com os dois que você mais gosta de usar.");
    if (cronograma(r).some((s) => s.passou)) a.push(seuTempo + ", o que comporta até " + tarefasPorSemana(r) + " tarefas por semana. Alguma semana ficou com mais do que isso. Com o botão Aumentar as semanas, o ciclo fica um pouco mais longo e cada semana cabe no seu tempo de verdade, sem você precisar correr.");
    if (textosSemONome(7, r).length) a.push("O convite não cita o nome do produto. A cliente precisa saber exatamente o que você está oferecendo pra responder. Confira também se ele foi escrito pra outra ideia de produto.");
    if (r.e7.espelho === "apertado") a.push(ESPELHO_CRONOGRAMA.resposta);
  }
  return [...new Set(a)];
}

/* ---------------- frases ao vivo ---------------- */

function ouReticencias(t) { return preenchido(t) ? String(t).trim() : "..."; }
function listaEmFrase(l) {
  const x = listaPreenchida(l).map((s) => String(s).trim());
  if (!x.length) return "...";
  if (x.length === 1) return x[0];
  return x.slice(0, -1).join(", ") + " e " + x[x.length - 1];
}
function minuscula(t) { const s = String(t || "").trim(); return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }

/* 29/12: dor e medo podem vir na voz da cliente ("a minha marca"); na frase quem fala é a aluna.
   Passa os possessivos pra "dela", "delas" pra "dela" e "não saber" pra "sem saber". */
const ARTIGO_DO_POSSESSIVO = { minha: "a", meu: "o", minhas: "as", meus: "os" };
const PREPOSICOES_COM_ARTIGO = /^(a|o|as|os|da|do|das|dos|na|no|nas|nos|pela|pelo|pelas|pelos|à|ao|às|aos)$/i;
function vozDaCliente(t) {
  let x = String(t || "").trim();
  if (!x) return x;
  x = x.replace(/(^|\s)(\S+\s)?(minha|meu|minhas|meus)\s+([\p{L}-]+)/giu, (m, ini, antes, pos, nome) => {
    const prep = antes && PREPOSICOES_COM_ARTIGO.test(antes.trim()) ? antes : (antes || "") + ARTIGO_DO_POSSESSIVO[pos.toLowerCase()] + " ";
    return ini + prep + nome + " dela";
  });
  x = x.replace(/(^|\s)comigo(?=$|[\s,.;])/giu, "$1com ela").replace(/(^|\s)delas(?=$|[\s,.;])/giu, "$1dela");
  x = x.replace(/^não\s+(\p{L}+r)(?=$|\s)/iu, "sem $1");
  return x;
}

function fraseDaEtapa(n, r, kit) {
  const ideia = ideiaEscolhida(r, kit);
  switch (n) {
    case 1: return "As minhas clientes vêm buscar " + minuscula(listaEmFrase(r.e1.buscam)) + " comigo, e eu entrego isso porque sei " + minuscula(listaEmFrase(r.e1.naturalidade)) + ".";
    case 2: {
      const outras = outrasIdeias(r, kit).map((i) => i.nome);
      return "O meu primeiro produto vai ser " + (ideia ? ideia.nome : "...") + "." + (outras.length ? " Depois, quero criar " + listaEmFrase(outras) + "." : "");
    }
    case 3: return "A minha cliente vive " + minuscula(ouReticencias(vozDaCliente(r.e3.dor))) + ", e o que mais pesa é " + minuscula(ouReticencias(vozDaCliente(r.e3.medo))) + ". Eu resolvo isso do meu jeito: " + minuscula(listaEmFrase(listaPreenchida(r.e1.buscam).map(vozDaCliente))) + ".";
    case 4: return ouReticencias(r.e4.nome) + (ideia ? ", no formato " + minuscula(ideia.formato) + "," : "") + " é pra " + minuscula(ouReticencias(r.e4.para_quem)) + ", em " + minuscula(ouReticencias(r.e4.duracao)) + ", e leva a cliente de " + minuscula(ouReticencias(vozDaCliente(r.e3.dor))) + " até o resultado em " + (listaPreenchida(r.e4.partes).length || "...") + " partes.";
    case 5: return "Com " + ouReticencias(r.e4.nome) + ", a cliente consegue " + minuscula(ouReticencias(r.e5.promessa)).replace(/\.$/, "") + ". Inclui " + minuscula(listaEmFrase(r.e5.incluido)) + "." + (preenchido(r.e5.condicoes) ? " " + r.e5.condicoes.trim().replace(/\.?$/, ".") : "") + " Investimento: " + ouReticencias(r.e5.preco) + ".";
    case 6: return listaPreenchida(r.e6.tom).map((t) => String(t).trim().replace(/\.?$/, ".")).join(" ") +
      " A minha história: " + ouReticencias(r.e6.historia) + " Na minha bio: " + ouReticencias(r.e6.bio);
    case 7: return cicloEmTexto(r).map((f) => f.titulo + ", " + f.periodo + ": " + f.texto + ".").join(" ");
    default: return "";
  }
}

/* As 4 fases com datas, a partir da data de início e das semanas de cada fase. */
function cicloComDatas(r, hoje) {
  const inicio = /^\d{4}-\d{2}-\d{2}$/.test(r.e7.inicio || "") ? new Date(r.e7.inicio + "T12:00:00") : new Date(hoje || Date.now());
  let cursor = new Date(inicio);
  return FASES_CICLO.map((f) => {
    const semanas = Math.min(8, Math.max(1, Number(r.e7.semanas[f.chave]) || 1));
    const de = new Date(cursor);
    const ate = new Date(cursor); ate.setDate(ate.getDate() + semanas * 7 - 1);
    cursor = new Date(ate); cursor.setDate(cursor.getDate() + 1);
    return { chave: f.chave, titulo: f.titulo, texto: f.texto, semanas, de, ate };
  });
}

function dataCurta(d) {
  return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
}

function cicloEmTexto(r, hoje) {
  return cicloComDatas(r, hoje).map((f) => ({ titulo: f.titulo, texto: f.texto, periodo: dataCurta(f.de) + " a " + dataCurta(f.ate) }));
}

/* Cronograma semana a semana: as tarefas de cada fase, na ordem em que ela deixou, distribuídas
   pelas semanas da fase, até o limite por semana. O que sobra fica na última semana da fase,
   marcada como "passou" pra avisar. */
function cronograma(r, hoje) {
  const max = tarefasPorSemana(r);
  const semanas = [];
  let numero = 0;
  for (const f of cicloComDatas(r, hoje)) {
    const tarefas = listaPreenchida(r.e7.tarefas[f.chave]).map((t) => String(t).trim());
    for (let i = 0; i < f.semanas; i++) {
      numero++;
      const de = new Date(f.de); de.setDate(de.getDate() + i * 7);
      const ate = new Date(de); ate.setDate(ate.getDate() + 6);
      const ultima = i === f.semanas - 1;
      const daSemana = ultima ? tarefas.slice(i * max) : tarefas.slice(i * max, (i + 1) * max);
      semanas.push({ numero, fase: f.titulo, periodo: dataCurta(de) + " a " + dataCurta(ate), tarefas: daSemana, passou: daSemana.length > max });
    }
  }
  return semanas;
}

function cronogramaEmTexto(r, hoje) {
  return cronograma(r, hoje).map((s) => "Semana " + s.numero + ", " + s.periodo + ", " + s.fase.toLowerCase() + ": " +
    (s.tarefas.length ? s.tarefas.join("; ") : "sem tarefa marcada") + ".").join("\n");
}

/* ---------------- pedido pronto (pra IA da própria aluna) ---------------- */

function montarPedidoPronto(r, kit) {
  const ideia = ideiaEscolhida(r, kit);
  const tomDela = listaPreenchida(r.e6.tom);
  const tom = (tomDela.length ? tomDela : listaPreenchida((kit && kit.tom) || [])).map((t) => String(t).trim().replace(/\.?$/, "."));
  const partes = listaPreenchida(r.e4.partes).map((p, i) => (i + 1) + ". " + p.trim()).join("; ");
  return [
    "Quero escrever o conteúdo do meu produto. Aqui está o que eu já decidi:",
    "O que as minhas clientes vêm buscar comigo: " + listaEmFrase(r.e1.buscam) + ".",
    "Produto: " + ouReticencias(r.e4.nome) + ", " + (ideia ? ideia.formato : "produto") + " pra " + ouReticencias(r.e4.para_quem) + ", em " + ouReticencias(r.e4.duracao) + ".",
    "Dor que ele resolve: " + ouReticencias(r.e3.dor) + ". O que mais pesa pra minha cliente: " + ouReticencias(r.e3.medo) + ".",
    "Promessa: " + ouReticencias(r.e5.promessa) + ".",
    "Partes, em ordem: " + (partes || "...") + ".",
    tom.length ? "O meu jeito de falar: " + tom.join(" ") : "",
    preenchido(r.e6.historia) ? "A minha história: " + String(r.e6.historia).trim() : "",
    "Me ajude a escrever uma parte por vez, começando pela parte 1. Antes de escrever, me faça até 3 perguntas sobre o que eu sei desse assunto. Escreva com as minhas palavras e no meu tom, sem prometer prazo de resultado."
  ].filter(Boolean).join("\n").replace(/\.\.$/gm, ".");
}

/* ---------------- carta da assistente ---------------- */

/* Impressão digital das respostas (sem a conferência final), pra saber se ela mudou o produto. */
function impressaoDoProduto(r) {
  const copia = Object.assign({}, r);
  delete copia.final;
  delete copia.sugestoes;
  const s = JSON.stringify(copia);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/* Pode pedir carta? 1ª: tudo completo + conferência final. 2ª: só se mudou algo depois da 1ª. */
function podePedirCarta(r, kit, cartas) {
  const lista = cartas || [];
  if (!construtorCompleto(r, kit) || !finalRespondido(r)) return { pode: false, motivo: "incompleto" };
  if (lista.length >= MAX_CARTAS) return { pode: false, motivo: "limite" };
  if (lista.length === 1 && lista[0].impressao === impressaoDoProduto(r)) return { pode: false, motivo: "sem_mudanca" };
  return { pode: true, motivo: "" };
}

/* O produto em texto corrido, pra carta e pra conferência. */
function produtoEmTexto(r, kit) {
  const ideia = ideiaEscolhida(r, kit);
  const outras = outrasIdeias(r, kit).map((i) => i.nome);
  const conf = (lista, obj) => lista.map((c) => "- " + c.pergunta + " " + (obj[c.chave] === "sim" ? "sim" : obj[c.chave] === "nao" ? "não" : "sem resposta")).join("\n");
  const rotulo = (esp, v) => ((esp.opcoes.find((o) => o.valor === v) || {}).texto || "sem resposta");
  return [
    "ETAPA 1, O QUE JÁ É DELA",
    "- O que as clientes vêm buscar: " + listaEmFrase(r.e1.buscam),
    "- O que ela faz com naturalidade: " + listaEmFrase(r.e1.naturalidade),
    "- Frase que uma cliente já disse: " + ouReticencias(r.e1.frase_cliente),
    "",
    "ETAPA 2, O QUE ELA PODE CRIAR",
    "- Primeiro produto: " + (ideia ? ideia.nome + " (" + ideia.formato + ")" : "..."),
    "- Ideias guardadas pra depois: " + (outras.length ? outras.join("; ") : "nenhuma"),
    "",
    "ETAPA 3, A DOR",
    "- Dor: " + ouReticencias(r.e3.dor),
    "- O que a cliente repete na cabeça: " + ouReticencias(r.e3.repete),
    "- Medo da cliente: " + ouReticencias(r.e3.medo),
    "- Conferência:\n" + conf(CONFERENCIA_DOR, r.e3.conf),
    "",
    "ETAPA 4, O PRODUTO",
    "- Nome: " + ouReticencias(r.e4.nome),
    "- Pra quem: " + ouReticencias(r.e4.para_quem),
    "- Duração e ritmo: " + ouReticencias(r.e4.duracao),
    "- Partes: " + listaPreenchida(r.e4.partes).map((p, i) => (i + 1) + ". " + p).join("; "),
    "- Guardado pro próximo produto: " + ouReticencias(r.e4.guardar),
    "- Teste do espelho, como ela se sente ao imaginar a entrega: " + rotulo(ESPELHO_ENTREGA, r.e4.espelho),
    "",
    "ETAPA 5, PROMESSA E OFERTA",
    "- Promessa: " + ouReticencias(r.e5.promessa),
    "- Incluído: " + listaEmFrase(r.e5.incluido),
    "- Condições: " + ouReticencias(r.e5.condicoes),
    "- Preço: " + ouReticencias(r.e5.preco),
    "- Teste do espelho, promessa em voz alta: " + rotulo(ESPELHO_PROMESSA, r.e5.espelho_promessa),
    "- Teste do espelho, dizer o preço sem pedir desculpa: " + rotulo(ESPELHO_PRECO, r.e5.espelho_preco),
    "",
    "ETAPA 6, COMUNICAÇÃO",
    "- Tom: " + listaPreenchida(r.e6.tom).join(" "),
    "- História: " + ouReticencias(r.e6.historia),
    "- Bio: " + ouReticencias(r.e6.bio),
    "- Texto de apresentação: " + ouReticencias(r.e6.apresentacao),
    ...postsPreenchidos(r).map((p, i) => "- Post " + (i + 1) + (preenchido(p.tema) ? ", tema " + p.tema.trim() : "") + ": " + p.texto.trim().replace(/\s*\n+\s*/g, " / ")),
    "- Teste do espelho, apresentação em voz alta: " + rotulo(ESPELHO_COMUNICACAO, r.e6.espelho),
    "",
    "ETAPA 7, VENDA",
    "- Caminho: " + ouReticencias(r.e7.caminho),
    "- Canais onde convida: " + listaEmFrase(r.e7.canais),
    "- Convite: " + ouReticencias(r.e7.convite),
    "- Colheita: " + ouReticencias(r.e7.colheita),
    "- Tempo por semana que ela marcou no quiz comporta até " + tarefasPorSemana(r) + " tarefas por semana",
    "- Cronograma:\n" + cronogramaEmTexto(r),
    "- Teste do espelho, cabe numa semana comum: " + rotulo(ESPELHO_CRONOGRAMA, r.e7.espelho),
    "",
    "CONFERÊNCIA FINAL",
    conf(CONFERENCIA_FINAL, r.final)
  ].join("\n");
}

const REGRAS_FIXAS = `REGRAS QUE NUNCA MUDAM
- FIDELIDADE AO QUE ELA FAZ (29/12): use o máximo possível as palavras dela, tiradas de O QUE FAZ, dos textos que ela escreveu e das respostas. Dores, promessas, partes, itens incluídos e textos de venda partem do trabalho que ELA descreveu. Dentro de uma mesma área, cada profissional entrega coisas diferentes: quem trabalha com branding pode ser estrategista e entregar conceito, posicionamento e direção, sem fazer logo nem paleta de cores; quem trabalha com nutrição pode atender só um tema. Nunca atribua a ela uma entrega típica da área que ela não mencionou. As dores da clientela da área entram como pano de fundo, sempre filtradas pelo que ela faz. Na dúvida, fique no que ela escreveu.
- QUANDO ELA AINDA NÃO SABE EXPLICAR O PRÓPRIO TRABALHO (29/12): muitas chegam perdidas, e O QUE FAZ vem curto, vago ou confuso, como "ajudo pessoas" ou "trabalho com marketing". Isso é normal e faz parte de quem procura este produto. Nesse caso, junte as pistas que existem: as palavras dela, o que a leitura mostrou do jeito dela, o que ela já tem ou já vendeu e o que as clientes buscam com ela. Escreva as sugestões como frases simples e concretas que a ajudem a nomear o próprio trabalho, sempre pelo resultado que a cliente leva e pelo jeito dela de conduzir. Partes e itens incluídos seguem a ficha técnica do formato, como "Encontro de diagnóstico de 1 hora", sem inventar entregas específicas da área. Varie as opções, da mais simples à mais específica, pra ela reconhecer qual é a dela. Nunca aponte que ela escreveu pouco nem que o texto dela está confuso.
- Nunca use nomes de figuras nem palavras do método: arquétipo, força, núcleo, complementar, persona, inteligência, MPM, PIFO, Mini Espelho. Fale do jeito dela pelo comportamento. Os nomes que ela já viu na leitura, listados em NOMES QUE ELA VÊ, podem ser usados.
- Nunca use o molde "não é X, é Y" nem suas variações disfarçadas, como negar uma coisa antes ou depois de afirmar outra: "Isso tem motivo, e não é falta de disciplina" vira "Isso tem motivo: o corpo responde ao ciclo". Afirme direto.
- Nunca comece uma frase com "Existe a ideia de que".
- Evite palavras vagas como transformar, destravar, potencializar, ressignificar, desbloquear, empoderar, próximo nível, incrível e sucesso. Diga o que a cliente vê ou consegue fazer depois.
- Nunca prometa prazo de resultado nem número de faturamento.
- Nunca use "guerreira", "apareça todo dia", "se você quiser muito, você consegue", "eu faço por você" nem linguagem que normaliza se esgotar pra crescer.
- Nunca use as palavras figurino, máscara, personagem, vestir ou sustentar.
- Sem emoji e sem parênteses.
- Fale com ela sempre por "você". Nunca use "lhe", "a senhora" nem "tu": em vez de "lhe dão o roteiro", escreva "dão a você o roteiro" ou "te dão o roteiro".`;

const PROMPT_CARTA = `Você é a assistente do "Monte o seu produto", dentro da Assinatura Magnética, da Patrícia Lamirrer. A aluna já recebeu a leitura completa, que está em LEITURA, e acabou de montar o produto dela, que está em PRODUTO, junto com as respostas dela ao teste do espelho. Escreva uma carta CURTA E PRÁTICA pra ela, com no máximo 280 palavras no total, nesta ordem:
1. Abertura: se houver NOME DA ALUNA, comece por ele, como "Ana,"; se o nome vier vazio, comece direto pela primeira frase, sem "Olá, aluna". Depois, 2 a 3 frases sobre o que está forte no produto, ligando ao que a leitura mostrou dela.
2. Uma linha "O que ajustar:" seguida de uma lista com 1 a 3 itens, só os mais importantes. Cada item começa com o campo, como "Pra quem é" ou "Promessa", diz o porquê em uma frase e traz a sugestão pronta pra ela copiar, entre aspas. Procure partes vagas ou desencontradas entre si: a promessa que não conversa com as partes, um texto que fala de outro produto, um campo vazio ou incompleto, um cronograma que pede mais exposição ou mais horas do que a leitura e o tempo dela indicam.
3. Se ela respondeu "não" em alguma pergunta da CONFERÊNCIA FINAL, ou marcou num teste do espelho que se encolhe, que o texto parece de outra pessoa, que a entrega pesa ou que o cronograma está apertado, diga isso com todas as letras, citando o que ela marcou, como "Você marcou que o produto não cabe no seu ritmo de entrega.", acolha em uma frase com base na leitura e mostre qual dos ajustes resolve isso; se nenhum resolve, esse ponto vira um dos itens de "O que ajustar:", com a sugestão pronta. Ela respondeu, então nunca escreva no condicional sobre isso, como "se alguma parte soou apertada" ou "caso você sinta". Se ela não marcou nada disso, pule esta parte.
4. Fechamento em 1 a 2 frases, calorosas, com o próximo passo concreto dela no ciclo. O ritmo é dela: não marque dia nem pressa, nada de "hoje", "agora mesmo", "ainda esta semana" ou "o quanto antes".
Fale com as palavras do dia a dia dela. Os termos internos do método ficam de fora da carta, como "exposição", "baixa exposição", "perfil de energia", "núcleo", "complementar" e "arquétipo". Em vez de "respeita a sua baixa exposição", diga algo como "cabe no quanto você gosta de aparecer".
Afirme direto, com acolhimento. Português do Brasil, falando com ela no feminino; a clientela dela é tratada de forma neutra. Sem título e sem assinatura de nome. Se o que ela montou for maior do que um primeiro produto comporta, isso entra como um dos itens de ajuste.

` + REGRAS_FIXAS;

function leituraParaIa(texto) {
  return String(texto || "").replace(/\[\[SECAO:(\d+)\]\]/g, "\n--- Seção $1 ---");
}

function montarPedidoCarta(nome, nomesQueElaVe, leitura, r, kit) {
  return [
    "NOME DA ALUNA: " + (nome || ""),
    "NOMES QUE ELA VÊ: " + ((nomesQueElaVe || []).join(", ") || "nenhum"),
    "",
    "LEITURA:",
    leituraParaIa(leitura),
    "",
    "PRODUTO:",
    produtoEmTexto(r, kit),
    "",
    "Escreva a carta agora."
  ].join("\n");
}

/* ---------------- régua de preço (29/12, aprovada pela Patrícia) ----------------
   Cada ideia de produto cai num TIPO, e cada tipo num TICKET, pelo peso da entrega: quanto de você cada
   cliente consome. As faixas partem da escada de valor da própria Patrícia (curso gravado R$197,
   documento + sessão R$697 a R$897, 10 semanas individual R$2.497, 6 meses R$5.000).
   Os textos "porque" aparecem pra aluna junto do preço: explicam por que o formato dela está naquele ticket. */
const TICKETS = {
  baixo: { rotulo: "Baixo ticket", resumo: "a entrega fica pronta e quase não pede você" },
  medio: { rotulo: "Médio ticket", resumo: "tem você, feito pra aquela cliente, por pouco tempo" },
  alto: { rotulo: "Alto ticket", resumo: "acompanhamento, com semanas de você" }
};
const REGUA_PRECO = [
  { tipo: "material_curto", ticket: "baixo", min: 27, max: 97, exemplos: "checklist, mini-guia, planilha, produto digital simples",
    porque: "É uma entrega pronta: você faz uma vez e vende muitas vezes, sem encontro e sem atendimento. Cada cliente pede quase nada do seu tempo, por isso o preço é baixo e a venda pode ser em volume." },
  { tipo: "audio", ticket: "baixo", min: 27, max: 197, exemplos: "áudios guiados, meditações, série de áudios ou podcast privado",
    porque: "Você grava uma vez e a cliente escuta quando quiser, quantas vezes quiser, sem encontro. A sua voz dá presença à entrega, e cada cliente não pede mais do seu tempo, por isso fica no baixo ticket." },
  { tipo: "ebook", ticket: "baixo", min: 47, max: 197, exemplos: "e-book ou livro digital, com começo, meio e fim",
    porque: "Escrever um e-book pede bastante tempo uma vez só, e depois ele é vendido pronto, sem encontro. Por isso fica no baixo ticket, e o valor sobe com a profundidade e com o tamanho da obra." },
  { tipo: "ferramenta_digital", ticket: "baixo", min: 27, max: 297, exemplos: "quiz, construtor, calculadora ou diagnóstico automático, com resultado na hora",
    porque: "A ferramenta trabalha sozinha: a cliente responde e recebe o resultado na hora, sem você precisar estar presente. Pede investimento pra construir e manter e quase nada por cliente, por isso fica no baixo ticket e pode vender em volume." },
  { tipo: "aplicativo", ticket: "baixo", min: 47, max: 297, exemplos: "aplicativo próprio, com conteúdo, exercícios ou acompanhamento automático",
    porque: "O aplicativo leva o seu jeito de trabalhar pro celular da cliente, todos os dias, sem você estar presente. Custa pra construir e manter, e cada cliente quase não pede do seu tempo, por isso fica no topo do baixo ticket." },
  { tipo: "guia", ticket: "baixo", min: 47, max: 197, exemplos: "guia prático, cartilha, PDF com método e exercícios",
    porque: "Você investe tempo pra escrever uma vez, e depois a entrega sai pronta, sem encontro e sem personalização. Por isso fica no baixo ticket, e o valor sobe com a profundidade do conteúdo." },
  { tipo: "curso_curto", ticket: "baixo", min: 97, max: 297, exemplos: "curso gravado curto, kit digital, app ou ferramenta simples",
    porque: "Dá mais trabalho de produzir que um guia, porque tem aula gravada ou ferramenta, e a cliente usa sozinha, no tempo dela. Por isso fica no topo do baixo ticket." },
  { tipo: "comunidade", ticket: "baixo", min: 27, max: 97, mensal: true, exemplos: "comunidade ou clube de assinatura, com encontros e troca entre as participantes",
    porque: "É recorrente: a cliente paga todo mês e você entrega em grupo, um pouco de cada vez. O valor mensal é baixo porque ele se soma ao longo dos meses." },
  { tipo: "portal", ticket: "baixo", min: 37, max: 197, mensal: true, exemplos: "portal, plataforma ou área de membros com biblioteca de conteúdos",
    porque: "É uma biblioteca que cresce todo mês: a cliente paga a assinatura e acessa o que você já produziu e o que vem de novo. Pede produção contínua de você, dividida entre todas, por isso o valor é mensal." },
  { tipo: "aula_ao_vivo", ticket: "medio", min: 197, max: 697, exemplos: "aula ao vivo, oficina ou imersão de um dia, em grupo",
    porque: "Tem você ao vivo, por poucas horas e pra várias pessoas ao mesmo tempo. A sua presença valoriza a entrega, e o grupo divide o investimento." },
  { tipo: "sessao", ticket: "medio", min: 297, max: 897, exemplos: "sessão individual pontual, com ou sem material depois",
    porque: "É o seu tempo inteiro dedicado a uma pessoa, com preparo antes e, muitas vezes, um material depois. A hora individual vale mais que a hora em grupo." },
  { tipo: "mapa", ticket: "medio", min: 397, max: 1500, exemplos: "mapa personalizado feito por você, como mapa de posicionamento, de carreira ou astral",
    porque: "Cada mapa é feito pra uma pessoa só: você lê as respostas dela e monta a leitura em camadas. São horas de análise por cliente, muitas vezes com uma sessão pra explicar, por isso fica no médio ticket." },
  { tipo: "diagnostico", ticket: "medio", min: 497, max: 1500, exemplos: "diagnóstico ou análise em documento, com ou sem sessão",
    porque: "Cada documento é feito pra uma pessoa só: você lê, analisa e escreve pra ela. Mesmo sem encontro, isso pede horas de trabalho por cliente, e esse esforço pede um preço de médio ticket." },
  { tipo: "curso_com_encontros", ticket: "medio", min: 497, max: 1500, exemplos: "curso gravado com encontros ao vivo ou correção",
    porque: "Junta o conteúdo pronto com momentos seus ao vivo. A parte gravada atende muitas de uma vez, e os encontros trazem a sua presença, por isso fica no médio ticket." },
  { tipo: "formacao", ticket: "alto", min: 997, max: 2500, exemplos: "formação ou turma fechada, com várias semanas de encontros",
    porque: "São semanas de encontros, preparo e acompanhamento da turma. O grupo divide o investimento, e o tempo que você dedica coloca o formato no alto ticket." },
  { tipo: "mentoria_curta", ticket: "alto", min: 1500, max: 3500, exemplos: "mentoria ou acompanhamento individual de 4 a 12 semanas",
    porque: "É você acompanhando uma pessoa por semanas, com encontros, devolutivas e suporte entre eles. Pede muitas horas suas por cliente e entrega uma transformação maior, por isso é alto ticket." },
  { tipo: "mentoria_longa", ticket: "alto", min: 3500, max: 8000, exemplos: "mentoria longa, de 3 a 6 meses",
    porque: "São meses ao lado da mesma pessoa, com encontros regulares e suporte. É o formato que mais pede de você e o que entrega a transformação mais profunda, por isso fica no topo da escada." },
  { tipo: "servico", ticket: "alto", min: 1500, max: 6000, exemplos: "serviço feito pra cliente, projeto executado por você",
    porque: "Aqui você faz pela cliente, então o preço acompanha as horas de execução e o resultado entregue. Projetos pedem muito do seu tempo, por isso ficam no alto ticket." },
  { tipo: "fisico", ticket: null, min: 0, max: 0, exemplos: "produto físico ou kit",
    porque: "Produto físico segue outra conta: some o custo de material, embalagem e envio e multiplique por 3 ou 4, pra pagar também o seu tempo de produção." }
];
/* 29/12: como cada tipo é entregue. "modo" decide a pergunta da tela, o exemplo e o que não combina;
   "nivel" é o que entra no pacote; "duracoes" são as 3 opções de prazo, da versão enxuta à completa
   (a mesma ordem dos 3 preços). */
const ENTREGA_POR_MODO = {
  pronta: {
    pergunta: "Como ela recebe e por quanto tempo tem acesso?",
    exemplo: "Ex.: acesso imediato ao PDF depois da compra",
    nao_combina: /encontro|acompanhamento|checagem|mentoria|sess[aã]o|ao vivo|por semana|quinzena/i
  },
  ao_vivo: {
    pergunta: "Quanto tempo dura o encontro e o que ela recebe depois?",
    exemplo: "Ex.: 1 encontro de 2 horas, com gravação por 7 dias",
    nao_combina: /acompanhamento|checagem|mentoria|semanas|meses/i
  },
  documento: {
    pergunta: "Em quanto tempo ela recebe e se tem conversa de devolutiva?",
    exemplo: "Ex.: documento em até 7 dias úteis depois do formulário",
    nao_combina: /acompanhamento|checagem|por semana|quinzena|meses/i
  },
  acompanhamento: {
    pergunta: "Quanto tempo dura e em que ritmo?",
    exemplo: "Ex.: 8 semanas, um encontro a cada 15 dias",
    precisa: /semana|m[eê]s|meses|encontro/i
  },
  recorrente: {
    pergunta: "Com que frequência ela recebe algo novo?",
    exemplo: "Ex.: 1 encontro por mês, entrada a qualquer momento",
    precisa: /m[eê]s|semana|quinzena|anual/i
  },
  projeto: {
    pergunta: "Em quanto tempo você entrega e quantos ajustes cabem?",
    exemplo: "Ex.: entrega em até 30 dias, com 2 rodadas de ajuste",
    nao_combina: /checagem|mentoria/i
  },
  fisico: {
    pergunta: "Em quanto tempo ela recebe?",
    exemplo: "Ex.: envio em até 5 dias úteis",
    nao_combina: /encontro|acompanhamento|checagem|mentoria|sess[aã]o/i
  }
};
const ENTREGA_POR_TIPO = {
  audio: { modo: "pronta", nivel: "áudios gravados, com roteiro ou exercício, acesso imediato, sem encontro",
    duracoes: ["Acesso imediato aos áudios depois da compra", "Um áudio novo por dia, durante 7 dias", "Acesso imediato, com o roteiro em PDF de cada áudio"] },
  ebook: { modo: "pronta", nivel: "o e-book completo, acesso imediato, sem encontro",
    duracoes: ["Acesso imediato ao e-book depois da compra", "E-book na hora, em PDF e EPUB", "E-book na hora, com caderno de exercícios"] },
  ferramenta_digital: { modo: "pronta", nivel: "a ferramenta online, com resultado na hora, sem encontro",
    duracoes: ["Resultado na hora, logo depois de responder", "Resultado na hora, com acesso por 1 ano", "Resultado na hora e uma devolutiva em áudio em até 5 dias úteis"] },
  aplicativo: { modo: "pronta", nivel: "o aplicativo com conteúdo e exercícios, ela usa no tempo dela",
    duracoes: ["Acesso por 3 meses", "Acesso por 6 meses, com conteúdo novo a cada mês", "Acesso por 1 ano, com conteúdo novo a cada mês"] },
  portal: { modo: "recorrente", nivel: "biblioteca de conteúdos e conteúdo novo no ritmo combinado, sem atendimento individual",
    duracoes: ["Acesso mensal, com conteúdo novo todo mês", "Acesso mensal, conteúdo novo a cada 15 dias e 1 encontro por mês", "Plano anual, com conteúdo novo todo mês e 1 encontro por mês"] },
  mapa: { modo: "documento", nivel: "formulário, a leitura feita pra ela e o mapa, com ou sem sessão de leitura",
    duracoes: ["Mapa em até 7 dias úteis depois do formulário", "Mapa em até 10 dias úteis e 1 hora de leitura", "Mapa em até 10 dias úteis e 2 horas de sessão"] },
  material_curto: { modo: "pronta", nivel: "material pronto e acesso imediato, sem encontro",
    duracoes: ["Acesso imediato depois da compra", "Acesso imediato, com atualizações por 6 meses", "Acesso imediato, com 1 dúvida por e-mail"] },
  guia: { modo: "pronta", nivel: "o guia, modelos ou exercícios, acesso imediato, sem encontro",
    duracoes: ["Acesso imediato ao PDF depois da compra", "PDF na hora, com modelos editáveis", "PDF na hora, com modelos e 1 dúvida por e-mail em 7 dias"] },
  curso_curto: { modo: "pronta", nivel: "aulas gravadas curtas e material de apoio, ela faz no tempo dela",
    duracoes: ["Acesso por 6 meses, aulas de até 15 minutos", "Acesso por 1 ano, com material de apoio", "Acesso por 1 ano, com uma aula de dúvidas gravada"] },
  comunidade: { modo: "recorrente", nivel: "encontro em grupo ou conteúdo novo no ritmo combinado, sem atendimento individual",
    duracoes: ["1 encontro por mês, entrada a qualquer momento", "1 encontro por mês e conteúdo novo a cada 15 dias", "2 encontros por mês e grupo de avisos"] },
  aula_ao_vivo: { modo: "ao_vivo", nivel: "um encontro em grupo, gravação e material de apoio",
    duracoes: ["1 encontro de 2 horas, com gravação por 7 dias", "1 encontro de 3 horas, com gravação por 30 dias", "2 encontros de 2 horas na mesma semana, com gravação"] },
  sessao: { modo: "ao_vivo", nivel: "uma conversa individual, com preparo antes e um resumo ou material depois",
    duracoes: ["1 sessão de 1 hora, com resumo em até 2 dias úteis", "1 sessão de 1h30, com material em até 3 dias úteis", "1 sessão de 2 horas e 1 retorno de 30 minutos em 15 dias"] },
  diagnostico: { modo: "documento", nivel: "formulário, análise feita pra ela e o documento, com ou sem conversa de devolutiva",
    duracoes: ["Documento em até 7 dias úteis depois do formulário", "Documento em até 10 dias úteis e 1 hora de devolutiva", "Documento em até 10 dias úteis e 2 horas de sessão"] },
  curso_com_encontros: { modo: "acompanhamento", nivel: "aulas gravadas e encontros ao vivo marcados",
    duracoes: ["4 semanas de aulas gravadas e 1 encontro ao vivo", "6 semanas, com 1 encontro ao vivo a cada 15 dias", "8 semanas, com 1 encontro ao vivo por semana"] },
  formacao: { modo: "acompanhamento", nivel: "turma fechada, encontros semanais e material",
    duracoes: ["4 semanas, 1 encontro por semana, turma fechada", "6 semanas, 1 encontro por semana", "8 semanas, 1 encontro por semana e grupo de dúvidas"] },
  mentoria_curta: { modo: "acompanhamento", nivel: "encontros individuais, devolutivas e suporte entre eles",
    duracoes: ["4 semanas, 1 encontro por semana", "8 semanas, 1 encontro a cada 15 dias e suporte por mensagem", "12 semanas, 1 encontro por semana e suporte"] },
  mentoria_longa: { modo: "acompanhamento", nivel: "meses de encontros regulares e suporte",
    duracoes: ["3 meses, 2 encontros por mês", "4 meses, 1 encontro por semana", "6 meses, 1 encontro por semana e suporte"] },
  servico: { modo: "projeto", nivel: "você executa, com reunião de alinhamento e rodadas de ajuste",
    duracoes: ["Entrega em até 15 dias, com 1 rodada de ajuste", "Entrega em até 30 dias, com 2 rodadas de ajuste", "Entrega em até 45 dias, com reuniões de alinhamento"] },
  fisico: { modo: "fisico", nivel: "o produto, embalagem e envio",
    duracoes: ["Envio em até 5 dias úteis", "Produção sob encomenda, envio em até 10 dias úteis", "Kit personalizado, envio em até 15 dias úteis"] }
};

/* 29/12: ficha técnica de cada tipo (a Patrícia pediu a estrutura mais técnica).
   meio = como chega; tamanho = volume da entrega; estrutura = como se organiza; carga = horas dela por cliente;
   suporte = contato fora da entrega; acesso = por quanto tempo a cliente usa; partes = [mín, máx]; incluido = máx de itens. */
const ESTRUTURA_POR_TIPO = {
  audio: { meio: "áudios em MP3 ou num aplicativo de áudio", tamanho: "de 3 a 10 áudios de 5 a 20 minutos", estrutura: "um áudio por tema ou por dia, na ordem de uso", carga: "nenhuma por cliente depois de gravado", suporte: "sem suporte, ou 1 dúvida por e-mail", acesso: "imediato e permanente", partes: [3, 6], incluido: 4 },
  ebook: { meio: "e-book em PDF ou EPUB", tamanho: "de 40 a 120 páginas", estrutura: "de 4 a 6 capítulos com começo, meio e fim, cada um com uma ideia central", carga: "nenhuma por cliente depois de pronto", suporte: "sem suporte", acesso: "imediato e permanente", partes: [4, 6], incluido: 3 },
  ferramenta_digital: { meio: "ferramenta online, no navegador ou no celular", tamanho: "de 10 a 40 perguntas ou etapas, com resultado personalizado", estrutura: "as perguntas, o cálculo ou a leitura das respostas e o resultado com próximo passo", carga: "nenhuma por cliente depois de pronta, mais a manutenção", suporte: "sem suporte individual, ou 1 dúvida por e-mail", acesso: "imediato, com o resultado guardado", partes: [3, 5], incluido: 4 },
  aplicativo: { meio: "aplicativo no celular", tamanho: "de 4 a 12 trilhas ou módulos curtos, com exercícios", estrutura: "uma trilha por objetivo, com lembretes e registro do progresso", carga: "nenhuma por cliente, mais a manutenção e o conteúdo novo", suporte: "dentro do aplicativo, sem atendimento individual", acesso: "de 3 meses a 1 ano", partes: [4, 6], incluido: 4 },
  portal: { meio: "área de membros online", tamanho: "biblioteca com aulas, materiais e trilhas, com conteúdo novo todo mês", estrutura: "trilhas por tema, o conteúdo do mês e um espaço de avisos", carga: "de 4 a 8 horas por mês pra produzir o conteúdo novo, pra todas", suporte: "por mensagem ou fórum, em dias combinados", acesso: "enquanto a assinatura estiver ativa", partes: [3, 5], incluido: 5 },
  mapa: { meio: "mapa em PDF, com ou sem sessão de leitura", tamanho: "de 10 a 30 páginas", estrutura: "formulário, leitura das respostas, o mapa por camadas e a sessão de leitura", carga: "de 4 a 10 horas por cliente", suporte: "1 sessão de leitura do mapa, quando incluída", acesso: "documento permanente", partes: [3, 5], incluido: 5 },
  material_curto: { meio: "PDF, planilha ou modelo editável", tamanho: "de 1 a 5 páginas ou 1 planilha", estrutura: "de 3 a 4 blocos curtos, cada um com uma ação", carga: "nenhuma por cliente depois de pronto", suporte: "sem suporte, ou 1 dúvida por e-mail", acesso: "imediato e permanente", partes: [3, 4], incluido: 3 },
  guia: { meio: "PDF ou e-book, com modelos editáveis", tamanho: "de 15 a 40 páginas", estrutura: "de 4 a 6 capítulos, cada um com explicação, exemplo e exercício", carga: "nenhuma por cliente depois de pronto", suporte: "sem suporte, ou 1 dúvida por e-mail", acesso: "imediato e permanente", partes: [4, 6], incluido: 4 },
  curso_curto: { meio: "aulas gravadas numa plataforma, com material em PDF", tamanho: "de 3 a 6 aulas de 10 a 15 minutos, cerca de 1 hora no total", estrutura: "uma aula por passo, cada uma com uma tarefa", carga: "nenhuma por cliente depois de gravado", suporte: "sem suporte individual, ou uma aula de dúvidas gravada", acesso: "de 6 meses a 1 ano", partes: [3, 6], incluido: 4 },
  comunidade: { meio: "grupo, plataforma ou encontro online", tamanho: "1 tema por mês, com 1 ou 2 encontros de 1 hora", estrutura: "o encontro do mês, o conteúdo do mês e o espaço de troca", carga: "de 2 a 4 horas por mês, pra todo o grupo", suporte: "no grupo, sem atendimento individual", acesso: "enquanto a assinatura estiver ativa", partes: [3, 4], incluido: 4 },
  aula_ao_vivo: { meio: "encontro online ou presencial, em grupo", tamanho: "de 2 a 3 horas ao vivo", estrutura: "abertura, de 2 a 4 blocos práticos e fechamento com um plano de ação", carga: "de 3 a 5 horas no total, com o preparo, pra todo o grupo", suporte: "dúvidas só durante o encontro", acesso: "gravação de 7 a 30 dias", partes: [3, 5], incluido: 4 },
  sessao: { meio: "encontro online individual", tamanho: "de 1 a 2 horas de conversa", estrutura: "formulário antes, a conversa com pauta e o resumo depois", carga: "de 2 a 4 horas por cliente, com preparo e resumo", suporte: "1 retorno curto, quando incluído", acesso: "resumo ou gravação permanente", partes: [3, 4], incluido: 4 },
  diagnostico: { meio: "documento em PDF, com ou sem sessão online", tamanho: "um documento de 8 a 20 páginas", estrutura: "formulário, análise, documento com prioridades e devolutiva", carga: "de 4 a 10 horas por cliente", suporte: "1 devolutiva ao vivo ou por áudio, quando incluída", acesso: "documento permanente", partes: [3, 5], incluido: 5 },
  curso_com_encontros: { meio: "aulas gravadas e encontros online ao vivo", tamanho: "de 4 a 8 módulos gravados e de 2 a 8 encontros de 1h30", estrutura: "um módulo por semana e um encontro pra aplicar o módulo", carga: "de 1h30 a 2 horas por encontro, pra toda a turma", suporte: "dúvidas nos encontros e num grupo da turma", acesso: "de 6 meses a 1 ano", partes: [4, 6], incluido: 5 },
  formacao: { meio: "turma fechada, encontros online ao vivo", tamanho: "de 4 a 8 encontros de 2 horas", estrutura: "um tema por encontro, com exercício entre um encontro e outro", carga: "de 3 a 4 horas por semana, com preparo, pra toda a turma", suporte: "grupo da turma durante a formação", acesso: "gravações durante a formação e por mais 3 meses", partes: [4, 6], incluido: 5 },
  mentoria_curta: { meio: "encontros online individuais", tamanho: "de 4 a 12 encontros de 1 hora", estrutura: "diagnóstico inicial, uma etapa por encontro e fechamento com plano", carga: "de 1h30 a 2 horas por encontro, com preparo e devolutiva", suporte: "mensagem entre os encontros, em dias e horários combinados", acesso: "durante o período da mentoria", partes: [4, 6], incluido: 5 },
  mentoria_longa: { meio: "encontros online individuais", tamanho: "de 12 a 24 encontros de 1 hora", estrutura: "uma fase por mês, com revisão no fim de cada fase", carga: "de 1h30 a 2 horas por encontro, com preparo e devolutiva", suporte: "mensagem entre os encontros, em dias e horários combinados", acesso: "durante os meses da mentoria", partes: [4, 6], incluido: 5 },
  servico: { meio: "entrega feita por ela, com reuniões online", tamanho: "o escopo combinado em contrato", estrutura: "briefing, execução, rodada de ajuste e entrega final", carga: "as horas do escopo, combinadas antes", suporte: "canal de contato durante o projeto", acesso: "a entrega final fica com a cliente", partes: [3, 5], incluido: 5 },
  fisico: { meio: "produto enviado ou retirado", tamanho: "o item ou o kit", estrutura: "o que vem na caixa, na ordem em que ela usa", carga: "o tempo de produção e envio de cada unidade", suporte: "troca ou dúvida pelo canal de venda", acesso: "o produto fica com a cliente", partes: [3, 5], incluido: 5 }
};
const FICHA_TECNICA_EM_TEXTO = (est) =>
  `meio: ${est.meio}; tamanho: ${est.tamanho}; estrutura: ${est.estrutura}, de ${est.partes[0]} a ${est.partes[1]} partes; ` +
  `horas dela: ${est.carga}; suporte: ${est.suporte}; acesso: ${est.acesso}; até ${est.incluido} itens incluídos`;

/* Confere os 3 prazos contra o modo de entrega do tipo. Se algum não combina (um guia com "encontro por semana",
   uma mentoria sem semanas), troca os 3 pelos prazos da régua. */
function ajustarEntregaDaIdeia(ideia) {
  const e = ENTREGA_POR_TIPO[ideia.tipo];
  if (!e) return ideia;
  const m = ENTREGA_POR_MODO[e.modo];
  ideia.modo_entrega = e.modo;
  const ds = ideia.duracoes || [];
  const ruim = ds.length < 3 || ds.some((d) => (m.nao_combina && m.nao_combina.test(d)) || (m.precisa && !m.precisa.test(d)));
  if (ruim) ideia.duracoes = e.duracoes.slice();
  // tamanho e estrutura: nada de 6 itens incluídos num checklist nem 6 partes numa sessão
  const est = ESTRUTURA_POR_TIPO[ideia.tipo];
  if (est) {
    if ((ideia.partes || []).length > est.partes[1]) ideia.partes = ideia.partes.slice(0, est.partes[1]);
    if ((ideia.incluido || []).length > est.incluido) ideia.incluido = ideia.incluido.slice(0, est.incluido);
    ideia.ficha = { meio: est.meio, tamanho: est.tamanho, estrutura: est.estrutura, carga: est.carga, suporte: est.suporte, acesso: est.acesso };
  }
  return ideia;
}

const PISO_POR_HORA = 100; // o preço nunca fica abaixo de R$100 por hora de trabalho dela por cliente

function tipoDaRegua(chave) { return REGUA_PRECO.find((t) => t.tipo === chave) || null; }

/* Quando a IA não manda o tipo (ou manda um que não existe), tenta descobrir pelo nome do formato. */
function adivinharTipo(formato) {
  const f = String(formato || "").toLowerCase();
  const tem = (...p) => p.some((x) => f.includes(x));
  if (tem("físico", "fisico", "caixa", "presente")) return "fisico";
  if (tem("quiz", "construtor", "calculadora", "automático", "automatico", "simulador")) return "ferramenta_digital";
  if (tem("portal", "plataforma", "área de membros", "area de membros", "biblioteca")) return "portal";
  if (tem("comunidade", "clube", "assinatura")) return "comunidade";
  if (tem("6 meses", "seis meses", "longa", "anual", "semestr")) return "mentoria_longa";
  if (tem("mentoria", "acompanhamento")) return "mentoria_curta";
  if (tem("formação", "formacao", "turma")) return "formacao";
  if (tem("serviço", "servico", "feito pra", "feito para", "execução", "execucao", "projeto")) return "servico";
  if (tem("mapa")) return "mapa";
  if (tem("diagnóstico", "diagnostico", "análise", "analise", "dossiê", "dossie")) return "diagnostico";
  if (tem("sessão", "sessao", "consulta", "individual")) return "sessao";
  if (tem("oficina", "aula ao vivo", "imersão", "imersao", "workshop", "encontro")) return "aula_ao_vivo";
  if (tem("curso") && tem("encontro", "ao vivo", "correção", "correcao")) return "curso_com_encontros";
  if (tem("aplicativo") || /\bapp\b/.test(f)) return "aplicativo";
  if (tem("áudio", "audio", "meditação", "meditacao", "podcast")) return "audio";
  if (tem("curso", "aula gravada", "kit", "ferramenta")) return "curso_curto";
  if (tem("e-book", "ebook", "livro")) return "ebook";
  if (tem("guia", "cartilha", "pdf")) return "guia";
  if (tem("checklist", "planilha", "mini", "modelo")) return "material_curto";
  return null;
}

/* Lê o primeiro valor em reais de uma sugestão ("R$ 1.497 ou 5 x R$ 299" -> 1497). */
function valorDoPreco(texto) {
  const m = String(texto || "").match(/R\$\s*([\d.]+)(?:,\d{1,2})?/);
  return m ? Number(m[1].replace(/\./g, "")) : NaN;
}

/* Arredonda pro jeito de preço da escada: 27, 47, 67, 97 abaixo de 100; depois 197, 297, ..., 1.497, 2.497. */
function precoRedondo(v) {
  if (v < 100) return [27, 47, 67, 97].reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
  return Math.max(97, Math.round((v + 3) / 100) * 100 - 3);
}
const reais = (v) => "R$ " + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/* Confere os 3 preços da ideia contra a régua do tipo dela. Se algum sair da faixa ou do piso por hora,
   troca os 3 por valores da faixa (enxuta, padrão, completa) e explica o porquê pela régua. */
function ajustarPrecosDaIdeia(ideia) {
  const t = tipoDaRegua(ideia.tipo) || tipoDaRegua(adivinharTipo(ideia.formato));
  if (!t) return ideia;
  ideia.tipo = t.tipo;
  ideia.ticket = t.ticket;
  if (!t.ticket) return ideia; // produto físico: a conta é o custo vezes 3 ou 4, sem faixa fixa
  const horas = Number(ideia.horas) > 0 ? Number(ideia.horas) : 0;
  const piso = Math.min(t.max, Math.max(t.min, horas * PISO_POR_HORA));
  const valores = ideia.precos.map(valorDoPreco);
  const dentro = valores.length === 3 && valores.every((v) => Number.isFinite(v) && v >= piso && v <= t.max);
  if (!dentro) {
    const meio = (piso + t.max) / 2;
    const tres = [precoRedondo(piso), precoRedondo(meio), precoRedondo(t.max)]
      .map((v) => Math.min(Math.max(v, t.min), t.max));
    const sufixo = t.mensal ? " por mês" : "";
    ideia.precos = tres.map((v) => reais(v) + sufixo);
    ideia.preco_porque = t.porque + " As três faixas acompanham os três prazos: a primeira é a versão mais enxuta, a do meio é a padrão e a mais alta é a mais completa.";
  }
  return ideia;
}

const REGUA_EM_TEXTO = REGUA_PRECO.map((t) => {
  const e = ENTREGA_POR_TIPO[t.tipo], est = ESTRUTURA_POR_TIPO[t.tipo];
  return `- ${t.tipo}: ${t.exemplos}. ` + (t.ticket
    ? `${TICKETS[t.ticket].rotulo}, de ${reais(t.min)} a ${reais(t.max)}${t.mensal ? " por mês" : ""}.`
    : "Sem faixa fixa: custo de material, embalagem e envio vezes 3 ou 4.") +
    ` Entrega: ${e.nivel}. Ficha técnica: ${FICHA_TECNICA_EM_TEXTO(est)}. Prazos que combinam: ${e.duracoes.join("; ")}.`;
}).join("\n");

/* ---------------- o kit (a IA prepara uma vez, depois da leitura) ---------------- */

const PROMPT_KIT = `Você prepara o KIT do construtor "Monte o seu produto", dentro da Assinatura Magnética, produto da Patrícia Lamirrer. A aluna já recebeu a LEITURA completa. O kit são as sugestões que aparecem nas etapas do construtor pra ela escolher e ajustar. Ela não vê este pedido.

Escreva em português do Brasil, com as palavras que ela mesma usou nas respostas e no jeito da área dela. Sugestões curtas, concretas, que ela reconheça como dela. Antes de escrever, releia O QUE FAZ e os textos dela e anote, pra você, o que ela entrega de fato e as palavras que ela usa; todo o kit sai daí. As dores, o que repete e os medos são da clientela DELA, do jeito que essa clientela falaria, considerando as dores comuns do nicho que combinam com o trabalho que ela descreveu. A clientela dela é tratada de forma neutra.

O QUE ENTRA NO KIT
- espelhos: para cada etapa, copie da LEITURA, literalmente, um trecho de 1 a 3 frases que ajude naquela etapa, sem marcações de negrito. Etapa 1: o que as clientes levam dela e o jeito como ela conduz. Etapa 2: o jeito dela de criar e de entregar. Etapa 3: quem é a cliente dela e o que pesa pra essa cliente. Etapa 4: o ritmo dela e o que pesa. Etapa 5: o que torna a presença dela única e o valor do que ela entrega. Etapa 6: como ela se comunica e o clima que ela cria. Etapa 7: como ela gosta de se mostrar e o ritmo de energia dela. Use trechos diferentes em cada etapa.
- buscam: 4 coisas que as clientes vêm buscar com ela, cada uma em até 12 palavras, sem verbo no começo, como "um plano que cabe na rotina".
- naturalidade: 4 coisas que ela faz com naturalidade e as pessoas acham difícil, cada uma em até 12 palavras, começando por verbo no infinitivo, como "explicar o difícil com exemplos do dia a dia".
- ideias: exatamente 4 ideias de produto. As 2 primeiras são os 2 formatos que a seção 10 da leitura apresentou, com o mesmo nome, e da_leitura true. As outras 2 vêm do catálogo de formatos e do que ela já tem ou já vendeu, adaptadas ao ritmo e ao que pesa pra ela, diferentes das 2 primeiras, com da_leitura false. Cada ideia tem: nome, curto; formato, como guia, oficina de um dia, encontro em grupo ou acompanhamento curto; resumo, em 2 frases; nomes, 3 nomes possíveis pro produto com a voz dela; partes, de 3 a 6, na ordem em que a cliente usa, cada uma em até 10 palavras; promessas, 3, cada uma completando a frase "Depois do produto, a cliente consegue", começando por verbo no infinitivo, concreta, sem prazo de resultado e sem número de faturamento; incluido, de 3 a 5 itens; duracoes, 3 opções que fazem sentido pro formato da ideia, cada uma em até 14 palavras: se é algo que a cliente recebe pronto, como documento, guia ou kit, diga o prazo de entrega, como "Entrega em até 5 dias úteis depois do formulário"; se é acompanhamento, encontro ou oficina, diga quanto tempo dura e o ritmo, como "4 semanas, um encontro por semana"; as 3 opções vão da mais leve pra mais folgada, respeitando o ritmo dela; guardar, 3 coisas que ficam de fora deste produto pra virar o próximo, cada uma no formato "o que fica, que pode virar o quê", em até 22 palavras, como "Receitas por fase do ciclo, que podem virar um guia complementar"; condicoes, 3 opções de condições, cada uma em até 14 palavras, com vagas, janela de resposta ou datas, como "10 vagas, respostas de segunda a quinta"; tipo, a chave da RÉGUA DE PREÇO abaixo que melhor descreve esta ideia; horas, quantas horas de trabalho dela cada cliente consome na versão do meio, contando encontros, preparo, leitura, escrita e suporte, e 0 quando a entrega é pronta e igual pra todas; precos, 3 sugestões de preço em reais pra esta ideia, todas DENTRO da faixa do tipo escolhido, uma pra cada opção de duracoes, na mesma ordem: a primeira pra versão mais enxuta, a do meio pra padrão, a última pra mais completa, cada uma só com o valor e, se fizer sentido, o parcelamento, como "R$ 297 ou 3 x R$ 99", sem preço de lançamento, sem desconto e sem urgência; preco_porque, de 2 a 3 frases, até 60 palavras, que explicam pra ela em linguagem simples por que este formato está naquele ticket, pelo peso da entrega e pelo esforço que pede dela, e o que separa as 3 faixas, pra ela escolher com segurança.
- para_quem: 3 jeitos de dizer pra quem é o produto, cada um em até 22 palavras, sem verbo no começo, a partir das dores e do que as clientes buscam, como "mulheres que já tentaram de tudo e querem um caminho que caiba na rotina".
- dores: 5 dores da cliente dela, com o vocabulário que a cliente usaria, mas escritas na terceira pessoa, falando DA cliente, cada uma em até 15 palavras, sem verbo no começo e encaixando depois de "A minha cliente vive", como "a sensação de comer bem e o corpo não responder" ou "a dificuldade de dizer o que a marca dela precisa dizer". Nunca use minha, meu, eu ou mim nas dores.
- repete: 3 frases que a cliente repete na cabeça sobre essa dor, em primeira pessoa.
- medos: 3 medos da cliente se a dor continuar, cada um em até 15 palavras, na terceira pessoa e encaixando depois de "o que mais pesa é", como "continuar parecida com todo mundo do nicho dela". Nunca use minha, meu, eu ou mim nos medos.
- tom: de 3 a 5 frases que descrevem o jeito dela de falar, escritas em primeira pessoa, como "Eu falo de um jeito acolhedor e direto".
- historias: 2 versões curtas da história dela, cada uma com 3 a 5 frases em primeira pessoa, contando o momento ou o motivo que explica por que ela faz o que faz. Use só fatos que aparecem nas respostas dela ou na leitura. Se faltarem fatos, escreva a partir do porquê dela e do que só ela tem, sem inventar episódios, datas, pessoas ou lugares.

RÉGUA DE PREÇO
O preço acompanha o peso da entrega: quanto de você cada cliente consome. São 3 tickets.
- Baixo ticket: a entrega fica pronta e quase não pede ela. Ela faz uma vez e vende muitas vezes.
- Médio ticket: tem ela, feito pra aquela cliente, por pouco tempo.
- Alto ticket: acompanhamento, com semanas dela.
Tipos e faixas:
` + REGUA_EM_TEXTO + `
Dentro da faixa, o valor sobe com: as horas dela por cliente, a personalização, a presença ao vivo, o suporte entre encontros, a duração e o tamanho da transformação. Ajuste também pela realidade do público dela. O preço nunca fica abaixo de R$ 100 por hora de trabalho dela por cliente.
O pacote inteiro segue a ficha técnica do tipo na lista acima: partes, incluido, duracoes e condicoes respeitam o meio, o tamanho, a estrutura, as horas dela, o suporte e o acesso daquele tipo. Escreva partes e itens incluídos com especificação técnica: número de páginas, de aulas, de encontros, minutos ou horas, prazo de entrega e tempo de acesso, como "Guia em PDF de 25 páginas" ou "6 encontros online de 1 hora". Um guia ou curso gravado se recebe pronto, com prazo de acesso e nunca com encontros ou checagens; uma sessão ou aula ao vivo tem a duração do encontro e o que vem depois; só acompanhamento, formação e mentoria têm semanas e ritmo de encontros. O pacote inteiro acompanha o ticket. Baixo ticket: prazo de entrega curto, poucos itens incluídos, nada de encontro nem acompanhamento. Médio ticket: um encontro ou um documento feito pra ela, com prazo de poucas semanas. Alto ticket: encontros ao longo de semanas, devolutivas e suporte. Nunca descreva um guia ou PDF com preço de acompanhamento, nem um acompanhamento com preço de material pronto.

` + REGRAS_FIXAS + `

FORMATO DA RESPOSTA
Responda só com um JSON válido, sem texto antes ou depois e sem bloco de código, com exatamente estas chaves:
{"espelhos":{"1":"","2":"","3":"","4":"","5":"","6":"","7":""},"buscam":[""],"naturalidade":[""],"ideias":[{"nome":"","formato":"","resumo":"","da_leitura":true,"nomes":[""],"partes":[""],"promessas":[""],"incluido":[""],"duracoes":[""],"guardar":[""],"condicoes":[""],"tipo":"","horas":0,"precos":[""],"preco_porque":""}],"para_quem":[""],"dores":[""],"repete":[""],"medos":[""],"tom":[""],"historias":[""]}`;

/* ---------------- a comunicação (a IA escreve quando ela chega na etapa 6, a partir do produto montado) ----------------
   Decisão da Patrícia (16/12): os textos de comunicação e venda seguem exatamente o produto que ela montou
   nas etapas 1 a 5. Por isso nascem depois, numa segunda chamada. Se ela mudar o produto, pode gerar de novo uma vez. */

const MAX_COMUNICACOES = 2;

const PROMPT_COMUNICACAO = `Você escreve a COMUNICAÇÃO E A VENDA do produto que a aluna acabou de montar no construtor "Monte o seu produto", dentro da Assinatura Magnética, produto da Patrícia Lamirrer. Ela já recebeu a LEITURA completa, e o PRODUTO que ela montou está abaixo, com o nome, o formato, pra quem é, a duração, as partes, a dor, a promessa, o que está incluído, as condições e o preço. Tudo o que você escrever fala DESTE produto, exatamente como ela montou. Ela não vê este pedido.

Escreva em português do Brasil, com as palavras que ela mesma usou nas respostas e no produto, no jeito de falar descrito em O SEU TOM. A clientela dela é tratada de forma neutra.

COMO FALAR DO PRODUTO
- Chame o produto pelo nome que ela deu e descreva só o que ela montou: o formato, as partes, o que está incluído, as condições e o preço que estão no PRODUTO.
- Nunca acrescente o que ela não montou: nada de retornos, checagens, encontros, materiais ou bônus que não estejam no PRODUTO.
- Os posts nascem da dor e da promessa do produto e levam a cliente até ele.

O QUE ESCREVER
- caminho: o caminho de venda que mais combina com a leitura e com este produto. O campo tipo é exatamente um destes: "lista de espera", "convite com data", "conversa com quem já demonstrou interesse". O campo porque explica em uma frase.
- canais: os canais onde ela convida, 1 ou 2, escolhidos exatamente entre "stories", "WhatsApp", "direct", "e-mail", "grupo ou comunidade" e "presencial", conforme o jeito dela de se mostrar. O campo porque explica em uma frase.
- bios: 3 bios de Instagram, cada uma com no máximo 150 caracteres contando espaços, dizendo o que ela faz, pra quem e como chegar até o produto pelo caminho escolhido.
- apresentacao: um texto de apresentação de 80 a 150 palavras, em primeira pessoa, dizendo quem ela é, pra quem é o trabalho dela, como ela conduz e qual é o produto, terminando com o jeito de chegar até ele pelo caminho escolhido. Serve como post fixado.
- posts: 5 posts. Cada post tem tema, em até 10 palavras, nascido da dor do produto ou do que a cliente vive em volta dela; abertura, uma frase que prende pela dor ou pela cena que a cliente vive; desenvolvimento, de 3 a 5 frases que ensinam ou mostram algo concreto e que conversam com as partes do produto; e fechamento, de 1 a 2 frases que convidam pra conversa e citam o produto pelo nome, pelo caminho escolhido.
- convites: 3 mensagens curtas de convite pro produto, de 2 a 4 frases cada, no tom dela, citando o nome, o que a cliente recebe e as condições que ela definiu, que sirvam nos canais escolhidos. As 3 são diferentes entre si: a primeira vai direto ao convite, a segunda parte da dor que a cliente vive e a terceira parte do resultado que ela alcança.
- tarefas: para cada fase do ciclo de venda, de 3 a 5 tarefas curtas e concretas, cada uma em até 12 palavras, começando por verbo no infinitivo, na ordem em que ela faz. Recolhimento: preparar e decidir o que este produto pede antes de abrir, como datas e número de vagas. Criação: a bio, a apresentação e 3 posts já ficam prontos nesta etapa, então as tarefas são publicar, gravar e complementar. Expansão: convidar pelos canais escolhidos e responder quem demonstrou interesse. Colheita: fechar as vendas, agradecer, organizar a entrega deste produto e descansar. As tarefas cabem no tempo por semana que ela marcou nos DADOS DA ALUNA.

` + REGRAS_FIXAS + `

FORMATO DA RESPOSTA
Responda só com um JSON válido, sem texto antes ou depois e sem bloco de código, com exatamente estas chaves:
{"caminho":{"tipo":"","porque":""},"canais":{"lista":[""],"porque":""},"bios":[""],"apresentacao":"","posts":[{"tema":"","abertura":"","desenvolvimento":"","fechamento":""}],"convites":[""],"tarefas":{"recolhimento":[""],"criacao":[""],"expansao":[""],"colheita":[""]}}`;

/* O produto das etapas 1 a 5, como a IA da comunicação precisa ler. */
function produtoBaseEmTexto(r, kit) {
  const ideia = ideiaEscolhida(r, kit);
  return [
    "- Nome: " + ouReticencias(r.e4.nome),
    "- Formato: " + (ideia ? ideia.formato : "..."),
    "- Pra quem: " + ouReticencias(r.e4.para_quem),
    "- Duração e ritmo: " + ouReticencias(r.e4.duracao),
    "- Partes, em ordem: " + listaPreenchida(r.e4.partes).map((p, i) => (i + 1) + ". " + p).join("; "),
    "- Dor que resolve: " + ouReticencias(r.e3.dor),
    "- O que a cliente repete na cabeça: " + ouReticencias(r.e3.repete),
    "- O que mais pesa pra cliente: " + ouReticencias(r.e3.medo),
    "- Promessa, depois do produto a cliente consegue: " + ouReticencias(r.e5.promessa),
    "- O que está incluído: " + listaEmFrase(r.e5.incluido),
    "- Condições: " + ouReticencias(r.e5.condicoes),
    "- Preço: " + ouReticencias(r.e5.preco),
    "- O que as clientes vêm buscar com ela: " + listaEmFrase(r.e1.buscam),
    "- O que ela faz com naturalidade: " + listaEmFrase(r.e1.naturalidade)
  ].join("\n");
}

/* Impressão digital só do produto (etapas 1 a 5), pra saber se a comunicação ainda corresponde a ele. */
function impressaoDoProdutoBase(r) {
  const s = JSON.stringify([r.e1, r.e2, r.e3, r.e4, r.e5]);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function comunicacaoDoKit(kit) {
  return (kit && kit.comunicacao && typeof kit.comunicacao === "object") ? kit.comunicacao : null;
}

/* Situação da comunicação: "pronta" (corresponde ao produto), "falta" (pode gerar), "desatualizada" (mudou o produto
   e já usou as 2 gerações), "incompleto" (etapas 1 a 5 ainda abertas) ou "erro" (falhou 3 vezes). */
function situacaoDaComunicacao(r, kit) {
  for (let n = 1; n <= 5; n++) if (!etapaCompleta(n, r, kit)) return "incompleto";
  const com = comunicacaoDoKit(kit);
  if (com && com.produto === impressaoDoProdutoBase(r)) return "pronta";
  if ((kit && kit.comunicacao_erros || 0) >= 3) return com ? "desatualizada" : "erro";
  if ((kit && kit.comunicacao_geracoes || 0) >= MAX_COMUNICACOES) return "desatualizada";
  return "falta";
}

function montarPedidoComunicacao(dadosCliente, nomesQueElaVe, leitura, r, kit) {
  const tom = listaPreenchida(r.e6.tom).length ? listaPreenchida(r.e6.tom) : listaPreenchida((kit && kit.tom) || []);
  return [
    "DADOS DA ALUNA",
    dadosCliente,
    "",
    "NOMES QUE ELA VÊ: " + ((nomesQueElaVe || []).join(", ") || "nenhum"),
    "",
    "O SEU TOM:",
    tom.join(" ") || "...",
    "",
    "PRODUTO:",
    produtoBaseEmTexto(r, kit),
    "",
    "LEITURA:",
    leituraParaIa(leitura),
    "",
    "Escreva a comunicação e a venda deste produto agora, só com o JSON."
  ].join("\n");
}

/* Lê o JSON da comunicação, limpa e confere o mínimo. */
function lerComunicacao(texto) {
  let bruto = String(texto || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const ini = bruto.indexOf("{"), fim = bruto.lastIndexOf("}");
  if (ini < 0 || fim < ini) return { ok: false, com: null, problemas: ["não veio JSON"] };
  let j;
  try { j = JSON.parse(bruto.slice(ini, fim + 1)); } catch (e) { return { ok: false, com: null, problemas: ["JSON inválido: " + e.message] }; }
  const com = {
    caminho: {
      tipo: CAMINHOS.includes(limparTexto(j.caminho && j.caminho.tipo).toLowerCase()) ? limparTexto(j.caminho.tipo).toLowerCase() : "",
      porque: limparTexto(j.caminho && j.caminho.porque, 300)
    },
    canais: {
      lista: [...new Set(limparLista(j.canais && j.canais.lista, 10, 40).map((c) => CANAIS.find((x) => x.toLowerCase() === c.toLowerCase())).filter(Boolean))].slice(0, MAX_CANAIS),
      porque: limparTexto(j.canais && j.canais.porque, 300)
    },
    bios: limparLista(j.bios, 3, 300).filter((b) => b.length <= LIMITE_BIO + 20),
    apresentacao: limparTexto(j.apresentacao, 1400),
    posts: (Array.isArray(j.posts) ? j.posts : []).slice(0, 5).map((p) => ({
      tema: limparTexto(p && p.tema, 120),
      abertura: limparTexto(p && p.abertura, 300),
      desenvolvimento: limparTexto(p && p.desenvolvimento, 1000),
      fechamento: limparTexto(p && p.fechamento, 400)
    })).filter((p) => p.tema && p.abertura),
    convites: limparLista(j.convites, 3, 700).length ? limparLista(j.convites, 3, 700) : limparLista(j.convite ? [j.convite] : [], 1, 700),
    convite: "",
    tarefas: {}
  };
  com.convite = com.convites[0] || "";
  for (const f of FASES_CICLO) com.tarefas[f.chave] = limparLista(j.tarefas && j.tarefas[f.chave], 5, 160);
  const problemas = [];
  if (com.posts.length < MAX_POSTS) problemas.push("menos de 3 posts completos");
  if (!com.apresentacao) problemas.push("sem texto de apresentação");
  if (!com.convite) problemas.push("sem convite");
  return { ok: problemas.length === 0, com, problemas };
}

/* Depois de tirar textos reprovados, a comunicação ainda precisa ter o essencial (16/12, code review). */
function faltaNaComunicacao(com) {
  const f = [];
  if (!preenchido(com && com.convite)) f.push("sem convite");
  if (!preenchido(com && com.apresentacao)) f.push("sem texto de apresentação");
  if (((com && com.posts) || []).length < MAX_POSTS) f.push("menos de 3 posts completos");
  return f;
}

function textosDaComunicacao(com) {
  const out = [];
  const add = (caminho, t) => { if (preenchido(t)) out.push({ caminho, texto: t }); };
  (com.bios || []).forEach((t, i) => add("bios." + i, t));
  (com.posts || []).forEach((p, i) => ["tema", "abertura", "desenvolvimento", "fechamento"].forEach((c) => add("posts." + i + "." + c, p[c])));
  Object.keys(com.tarefas || {}).forEach((f) => (com.tarefas[f] || []).forEach((t, i) => add("tarefas." + f + "." + i, t)));
  add("caminho.porque", com.caminho && com.caminho.porque);
  add("canais.porque", com.canais && com.canais.porque);
  add("apresentacao", com.apresentacao);
  (com.convites || []).forEach((t, i) => add("convites." + i, t));
  if (!(com.convites || []).length) add("convite", com.convite);
  return out;
}

function removerDaComunicacao(com, caminhos) {
  const k = JSON.parse(JSON.stringify(com));
  const marcar = new Set(caminhos);
  k.bios = (k.bios || []).filter((_, i) => !marcar.has("bios." + i));
  // Um post com qualquer trecho reprovado sai inteiro: post pela metade não serve.
  k.posts = (k.posts || []).filter((_, i) => !["tema", "abertura", "desenvolvimento", "fechamento"].some((c) => marcar.has("posts." + i + "." + c)));
  for (const f of Object.keys(k.tarefas || {})) k.tarefas[f] = (k.tarefas[f] || []).filter((_, i) => !marcar.has("tarefas." + f + "." + i));
  if (marcar.has("caminho.porque") && k.caminho) k.caminho.porque = "";
  if (marcar.has("canais.porque") && k.canais) k.canais.porque = "";
  if (marcar.has("apresentacao")) k.apresentacao = "";
  k.convites = (k.convites || []).filter((_, i) => !marcar.has("convites." + i));
  if (marcar.has("convite")) k.convite = "";
  if ((k.convites || []).length || caminhos.some((c) => String(c).startsWith("convites."))) k.convite = (k.convites || [])[0] || "";
  return k;
}

function montarPedidoKit(dadosCliente, nomesQueElaVe, leitura) {
  return [
    "DADOS DA ALUNA",
    dadosCliente,
    "",
    "NOMES QUE ELA VÊ: " + ((nomesQueElaVe || []).join(", ") || "nenhum"),
    "",
    "LEITURA:",
    leituraParaIa(leitura),
    "",
    "Prepare o kit agora, só com o JSON."
  ].join("\n");
}

function limparTexto(t, max) {
  const s = String(t == null ? "" : t).replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  return max ? s.slice(0, max) : s;
}
function limparLista(l, maxItens, maxChars) {
  return (Array.isArray(l) ? l : []).map((x) => limparTexto(x, maxChars)).filter(Boolean).slice(0, maxItens);
}

/* Lê o JSON do kit, limpa e confere o mínimo. Devolve { ok, kit, problemas }. */
function lerKit(texto) {
  let bruto = String(texto || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const ini = bruto.indexOf("{"), fim = bruto.lastIndexOf("}");
  if (ini < 0 || fim < ini) return { ok: false, kit: null, problemas: ["não veio JSON"] };
  let j;
  try { j = JSON.parse(bruto.slice(ini, fim + 1)); } catch (e) { return { ok: false, kit: null, problemas: ["JSON inválido: " + e.message] }; }
  const esp = j.espelhos || {};
  const kit = {
    espelhos: {},
    buscam: limparLista(j.buscam, 6, 160),
    naturalidade: limparLista(j.naturalidade, 6, 160),
    ideias: (Array.isArray(j.ideias) ? j.ideias : []).slice(0, 4).map((i) => ({
      nome: limparTexto(i && i.nome, 80),
      formato: limparTexto(i && i.formato, 60),
      resumo: limparTexto(i && i.resumo, 400),
      da_leitura: !!(i && i.da_leitura),
      nomes: limparLista(i && i.nomes, 3, 80),
      partes: limparLista(i && i.partes, 6, 120),
      promessas: limparLista(i && i.promessas, 3, 220),
      incluido: limparLista(i && i.incluido, 5, 140),
      duracoes: limparLista(i && i.duracoes, 3, 120),
      guardar: limparLista(i && i.guardar, 3, 200),
      condicoes: limparLista(i && i.condicoes, 3, 120),
      tipo: limparTexto(i && i.tipo, 40),
      horas: Number(i && i.horas) || 0,
      precos: limparLista(i && i.precos, 3, 60),
      preco_porque: limparTexto(i && i.preco_porque, 420)
    })).filter((i) => i.nome && i.formato).map(ajustarPrecosDaIdeia).map(ajustarEntregaDaIdeia), // 29/12: preço, prazo, tamanho e estrutura conferidos pela régua
    para_quem: limparLista(j.para_quem, 3, 200),
    dores: limparLista(j.dores, 6, 200),
    repete: limparLista(j.repete, 4, 200),
    medos: limparLista(j.medos, 4, 200),
    tom: limparLista(j.tom, 5, 200),
    historias: limparLista(j.historias, 2, 900)
  };
  for (let n = 1; n <= TOTAL_ETAPAS; n++) kit.espelhos[n] = limparTexto(esp[n] || esp[String(n)], 600);
  const problemas = [];
  if (kit.ideias.length < 2) problemas.push("menos de 2 ideias de produto");
  if (kit.dores.length < 3) problemas.push("menos de 3 dores");
  if (kit.buscam.length < 2) problemas.push("menos de 2 itens em buscam");
  return { ok: problemas.length === 0, kit, problemas };
}

/* Todos os textos do kit, cada um com o caminho dele, pra conferência de palavras proibidas. */
function textosDoKit(kit) {
  const out = [];
  const add = (caminho, t) => { if (preenchido(t)) out.push({ caminho, texto: t }); };
  Object.keys(kit.espelhos || {}).forEach((k) => add("espelhos." + k, kit.espelhos[k]));
  LISTAS_DO_KIT.forEach((c) => (kit[c] || []).forEach((t, i) => add(c + "." + i, t)));
  (kit.ideias || []).forEach((id, i) => {
    ["nome", "formato", "resumo", "preco_porque"].forEach((c) => add("ideias." + i + "." + c, id[c]));
    LISTAS_DA_IDEIA.forEach((c) => (id[c] || []).forEach((t, k) => add("ideias." + i + "." + c + "." + k, t)));
  });
  return out;
}

const LISTAS_DO_KIT = ["buscam", "naturalidade", "para_quem", "dores", "repete", "medos", "tom", "historias"];
const LISTAS_DA_IDEIA = ["nomes", "partes", "promessas", "incluido", "duracoes", "guardar", "condicoes", "precos"];

/* 16/12: a pergunta da duração muda com o formato. Produto que a cliente recebe pronto tem prazo de entrega;
   acompanhamento, encontro e oficina têm duração e ritmo. */
/* 29/12: o modo de entrega vem da régua (tipo da ideia); as palavras soltas só valem pra kit antigo sem tipo. */
function modoDeEntrega(ideia) {
  const t = ideia && (ideia.tipo || adivinharTipo(ideia.formato) || adivinharTipo(ideia.nome)); // o formato decide antes do nome
  return t && ENTREGA_POR_TIPO[t] ? ENTREGA_POR_TIPO[t].modo : null;
}
function eFormatoComEncontros(ideia) {
  const modo = modoDeEntrega(ideia);
  if (modo) return modo === "acompanhamento" || modo === "ao_vivo" || modo === "recorrente";
  return /acompanha|encontro|oficina|mentoria|grupo|imers|sess[aã]o|aula ao vivo|turma|consult/i.test(String((ideia && ideia.formato) || "") + " " + String((ideia && ideia.nome) || ""));
}
function perguntaDuracao(ideia) {
  const modo = modoDeEntrega(ideia);
  if (modo) return ENTREGA_POR_MODO[modo].pergunta;
  return ideia && !eFormatoComEncontros(ideia) ? "Em quanto tempo ela recebe?" : "Quanto tempo dura e em que ritmo?";
}
function exemploDuracao(ideia) {
  const modo = modoDeEntrega(ideia);
  if (modo) return ENTREGA_POR_MODO[modo].exemplo;
  return ideia && !eFormatoComEncontros(ideia) ? "Ex.: entrega em até 5 dias úteis depois do formulário" : "Ex.: 4 semanas, um encontro por semana";
}

/* 16/12: opções prontas pra colheita (fechar as vendas e descansar antes de entregar). */
const OPCOES_COLHEITA = [
  "Fecho as vendas no domingo e descanso três dias antes de começar a entregar.",
  "Fecho as vendas na sexta e começo a entregar na quarta, com o fim de semana livre.",
  "Fecho as vendas no fim do mês e tiro uma semana de pausa antes da entrega."
];

/* Tira do kit os textos reprovados (caminhos vindos de textosDoKit). Itens de lista somem; textos soltos ficam vazios. */
function removerDoKit(kit, caminhos) {
  const k = JSON.parse(JSON.stringify(kit));
  const marcar = new Set(caminhos);
  for (const c of LISTAS_DO_KIT) k[c] = (k[c] || []).filter((_, i) => !marcar.has(c + "." + i));
  k.ideias = (k.ideias || []).map((id, i) => {
    const n = Object.assign({}, id);
    for (const c of LISTAS_DA_IDEIA) n[c] = (n[c] || []).filter((_, j) => !marcar.has("ideias." + i + "." + c + "." + j));
    if (marcar.has("ideias." + i + ".resumo")) n.resumo = "";
    if (marcar.has("ideias." + i + ".preco_porque")) n.preco_porque = "";
    return (marcar.has("ideias." + i + ".nome") || marcar.has("ideias." + i + ".formato")) ? null : n;
  }).filter(Boolean);
  for (const key of Object.keys(k.espelhos || {})) if (marcar.has("espelhos." + key)) k.espelhos[key] = "";
  return k;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MAX_CARTAS, LIMITE_BIO, ABERTURA_CONSTRUTOR, ETAPAS_CONSTRUTOR, CONFERENCIA_DOR, CONFERENCIA_FINAL,
    ESPELHO_ENTREGA, ESPELHO_PROMESSA, ESPELHO_PRECO, ESPELHO_IDEIA, ESPELHO_COMUNICACAO, ESPELHO_CRONOGRAMA,
    CAMINHOS, CANAIS, MAX_CANAIS, MAX_POSTS, TOTAL_ETAPAS, ETAPA_FECHAMENTO, TEMPO_SUGESTAO, sugestaoPorTempo, FASES_CICLO,
    PALAVRAS_VAGAS, palavrasVagas, temPrazoOuFaturamento, contarPalavrasSimples, avisoPalavraVaga,
    oQueFalta, respostasVazias, normalizarRespostas, tarefasPorSemana, postsPreenchidos, ideiaEscolhida, outrasIdeias, etapaCompleta, finalRespondido,
    situacaoDaEtapaConstrutor, construtorCompleto, proximaEtapa, avisosDaEtapa, fraseDaEtapa,
    cicloComDatas, cicloEmTexto, cronograma, cronogramaEmTexto, dataCurta, montarPedidoPronto, impressaoDoProduto, podePedirCarta,
    vozDaCliente, produtoEmTexto, REGRAS_FIXAS, PROMPT_CARTA, montarPedidoCarta, PROMPT_KIT, montarPedidoKit,
    lerKit, textosDoKit, removerDoKit, REGUA_PRECO, TICKETS, ajustarPrecosDaIdeia, ENTREGA_POR_TIPO, ESTRUTURA_POR_TIPO, ajustarEntregaDaIdeia, exemploDuracao, adivinharTipo, valorDoPreco, precoRedondo,
    temPrazoDeResultadoNoPost, eFormatoComEncontros, perguntaDuracao, OPCOES_COLHEITA, LISTAS_DO_KIT, LISTAS_DA_IDEIA,
    semanasNecessarias, ajustarSemanas, textosSemONome, retratoDaComunicacao, aplicarComunicacao,
    MAX_COMUNICACOES, PROMPT_COMUNICACAO, produtoBaseEmTexto, impressaoDoProdutoBase, comunicacaoDoKit, situacaoDaComunicacao,
    montarPedidoComunicacao, lerComunicacao, faltaNaComunicacao, textosDaComunicacao, removerDaComunicacao
  };
}
