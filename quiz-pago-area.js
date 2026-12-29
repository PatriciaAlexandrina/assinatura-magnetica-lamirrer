/* =========================================================================
   MINHA ÁREA E RETOMADA DO QUIZ PAGO
   - Títulos aprovados em 10/12 (o aplicativo escreve; a IA só escreve o corpo).
   - Divisão do texto gerado pelos marcadores [[SECAO:n]].
   - Regra de refazer: 3 tentativas a cada 30 dias (a mesma do banco, SQL 06).
   - Progresso: o que fica salvo para ela continuar de onde parou.
   ========================================================================= */

const TITULOS_SECOES = [
  "De onde a gente parte",
  "O que brilha em você e o que pede cuidado",
  "O que tempera o seu jeito",
  "O que as pessoas notam em você",
  "Onde o seu jeito aperta",
  "O que só você tem",
  "O clima que você cria",
  "O seu lugar no mercado",
  "Como a sua energia funciona",
  "O que você pode criar",
  "Como você se comunica",
  "O que isso resolve para quem te procura",
  "Uma frase para você usar agora",
  "Uma carta para você"
];

// Nomes que a cliente vê no lugar das figuras (aprovados pela Patrícia em 14/12/2026).
// Mesma figura, mesmo nome, sempre. Fonte única: esta tabela (repetida em quiz-pago-geracao.js; um teste confere que são iguais).
const NOMES_DERIVADOS = {
  dentro: {
    "Mãe": "Colo que nutre", "Curadora": "Escuta que transforma", "Sacerdotisa": "Intuição que guia",
    "Anciã": "Tempo que amadurece", "Feiticeira": "Fogo que transmuta", "Rainha": "Centro que conduz",
    "Selvagem": "Instinto livre", "Donzela": "Começo que acende", "Guerreira": "Garra que avança",
    "Amante": "Vínculo que aquece"
  },
  fora: {
    "Governante": "Ordem que dá direção", "Criadora": "Mão que dá forma", "Sábia": "Olhar que investiga",
    "Cuidadora": "Apoio que protege", "Mulher Comum": "Proximidade que acolhe", "Inocente": "Otimismo que ilumina",
    "Exploradora": "Caminho que se abre", "Rebelde": "Voz que questiona", "Maga": "Bastidor que faz acontecer",
    "Boba da Corte": "Humor que desarma", "Heroína": "Coragem que enfrenta", "Amante Externa": "Encanto que envolve"
  }
};

function nomeDerivado(camada, nome) {
  if (!nome) return null;
  const t = NOMES_DERIVADOS[camada] || {};
  const limpo = String(nome).trim().replace(/^A\s+/, "");
  if (t[limpo]) return t[limpo];
  if (camada === "fora" && limpo === "Amante") return t["Amante Externa"];
  return null;
}

/* Título da seção 2 com os nomes do núcleo da cliente (14/12). */
function tituloDoNucleo(alma, persona) {
  const d = nomeDerivado("dentro", alma), f = nomeDerivado("fora", persona);
  return d && f ? `Por dentro, ${d} · Por fora, ${f}` : null;
}

// Abertura imediata (aprovada pela Patrícia em 14/12): aparece no segundo em que a aluna termina,
// enquanto a leitura completa é escrita. Um texto por nome da tabela de nomes derivados.
const ABERTURA_INTRO = "Enquanto a sua leitura completa é escrita, aqui vai o essencial do seu jeito.";
const ABERTURA_TEXTOS = {
  dentro: {
    "Colo que nutre": "Por dentro, você funciona pelo cuidado. O seu trabalho ganha corpo quando nasce do desejo de ver o outro crescer, e quem chega até você sente que encontrou um lugar seguro.",
    "Escuta que transforma": "Por dentro, você funciona pela escuta. Você recebe a história de quem chega, junta os fios e devolve um caminho, e é desse movimento que nasce o melhor do seu trabalho.",
    "Intuição que guia": "Por dentro, você funciona pela percepção. Você enxerga o que ainda não foi dito e transforma essa leitura em direção prática para quem confia em você.",
    "Tempo que amadurece": "Por dentro, você funciona pelo tempo. As suas melhores decisões chegam depois de um intervalo de reflexão, e por isso a sua palavra carrega o peso de quem já viu muita coisa.",
    "Fogo que transmuta": "Por dentro, você funciona pela transformação. Você olha de frente o que incomoda e encontra ali a matéria-prima da mudança, para você e para quem atende.",
    "Centro que conduz": "Por dentro, você funciona pela presença. Você ocupa o centro com calma, decide com justiça e conduz quem está por perto com uma autoridade tranquila.",
    "Instinto livre": "Por dentro, você funciona pelo instinto. As suas ideias chegam inteiras e com intensidade, e o seu trabalho floresce quando tem espaço para seguir o próprio ritmo.",
    "Começo que acende": "Por dentro, você funciona pelo entusiasmo dos começos. Uma ideia nova acende a sua energia e contagia quem está perto, e é dessa faísca que nascem os seus melhores projetos.",
    "Garra que avança": "Por dentro, você funciona pela determinação. Quando um objetivo faz sentido, você avança com foco e abre caminho para quem vem junto.",
    "Vínculo que aquece": "Por dentro, você funciona pela conexão. O seu trabalho ganha vida nas relações, no prazer de estar perto e na beleza que você coloca em cada encontro."
  },
  fora: {
    "Ordem que dá direção": "Por fora, as pessoas percebem estrutura. Você transmite clareza, organiza o caminho e faz quem chega sentir que existe um plano seguro para seguir.",
    "Mão que dá forma": "Por fora, as pessoas percebem criação. Você dá forma às ideias com um olhar próprio, e o que sai das suas mãos tem uma assinatura que se reconhece de longe.",
    "Olhar que investiga": "Por fora, as pessoas percebem conhecimento. Você estuda, entende antes de propor e transmite a segurança de quem sabe do que está falando.",
    "Apoio que protege": "Por fora, as pessoas percebem amparo. Quem chega sente que pode confiar, que vai ter companhia até o fim do caminho e que existe alguém cuidando de verdade.",
    "Proximidade que acolhe": "Por fora, as pessoas percebem proximidade. Você fala de igual para igual e faz cada pessoa se sentir parte de alguma coisa.",
    "Otimismo que ilumina": "Por fora, as pessoas percebem leveza. A sua presença traz esperança e simplicidade, e quem convive com você sai com a sensação de que as coisas podem dar certo.",
    "Caminho que se abre": "Por fora, as pessoas percebem movimento. Você apresenta possibilidades que ninguém tinha imaginado e faz quem está perto enxergar mais de uma saída.",
    "Voz que questiona": "Por fora, as pessoas percebem coragem. Você questiona o que todo mundo aceita, e essa ousadia atrai quem também está cansada das regras de sempre.",
    "Bastidor que faz acontecer": "Por fora, as pessoas percebem transformação. Você faz as coisas acontecerem com uma habilidade que parece simples para quem vê, e o resultado encanta.",
    "Humor que desarma": "Por fora, as pessoas percebem alegria. O seu humor quebra o gelo, aproxima e deixa até os assuntos difíceis mais leves de conversar.",
    "Coragem que enfrenta": "Por fora, as pessoas percebem disposição para agir. Você encara os desafios de frente, e quem acompanha o seu trabalho se sente inspirada a agir também.",
    "Encanto que envolve": "Por fora, as pessoas percebem encanto. Você cria experiências que tocam os sentidos e o afeto, e quem chega perto sente vontade de ficar."
  }
};
function aberturaImediata(alma, persona) {
  const d = nomeDerivado("dentro", alma), f = nomeDerivado("fora", persona);
  if (!d || !f) return null;
  return { intro: ABERTURA_INTRO, dentro: { nome: d, texto: ABERTURA_TEXTOS.dentro[d] }, fora: { nome: f, texto: ABERTURA_TEXTOS.fora[f] } };
}

function dividirResultado(texto, opcoes) {
  if (!texto || typeof texto !== "string") return [];
  const partes = texto.split(/\[\[SECAO:(\d+)\]\]/);
  const secoes = [];
  for (let i = 1; i < partes.length; i += 2) {
    const n = parseInt(partes[i], 10);
    if (n >= 1 && n <= TITULOS_SECOES.length) {
      const titulo = n === 2 && opcoes && opcoes.tituloSecao2 ? opcoes.tituloSecao2 : TITULOS_SECOES[n - 1];
      secoes.push({ n, titulo, corpo: (partes[i + 1] || "").trim() });
    }
  }
  return secoes;
}

const LIMITE_TENTATIVAS = 3;
const JANELA_DIAS = 30;

function podeRefazer(datas, agora) {
  const hoje = agora ? new Date(agora) : new Date();
  const corte = hoje.getTime() - JANELA_DIAS * 86400000;
  const naJanela = (datas || [])
    .map((d) => new Date(d).getTime())
    .filter((t) => t > corte)
    .sort((a, b) => a - b);
  const restantes = Math.max(0, LIMITE_TENTATIVAS - naJanela.length);
  return {
    pode: restantes > 0,
    restantes,
    liberaEm: restantes > 0 ? null : new Date(naJanela[0] + JANELA_DIAS * 86400000).toISOString()
  };
}

// O que é resposta da cliente e precisa sobreviver a fechar a página.
const CHAVES_PROGRESSO = [
  "camada0", "forcaMiniEspelho", "soulAnswers", "externalAnswers", "soulIdx", "externalIdx",
  "desempatePerguntas", "desempateIdx", "respostasDesempate",
  "autoralAnswers", "autoralTexto", "autoralIdx", "ancestralAnswers", "ancestralTexto", "ancestralIdx",
  "afetivaAnswers", "afetivaIdx", "limites", "limitesIdx", "limitesTexto", "artificialAnswer"
];

function serializarProgresso(state) {
  const estado = {};
  CHAVES_PROGRESSO.forEach((k) => { if (state[k] !== undefined) estado[k] = state[k]; });
  return { passo: state.step, estado };
}

function restaurarProgresso(estadoNovo, salvo) {
  return { ...estadoNovo, ...salvo.estado, step: salvo.passo };
}

// Correção de dados (área, o que faz, WhatsApp) sem refazer as 20 perguntas.
function validarCorrecaoDados({ whatsapp, area, oQueFaz }) {
  const erros = [];
  const digitos = String(whatsapp || "").replace(/\D/g, "");
  if (!digitos) erros.push("Preencha o WhatsApp.");
  else if (digitos.length < 10) erros.push("O WhatsApp precisa ter DDD e número.");
  if (!String(area || "").trim()) erros.push("Preencha a sua área de atuação.");
  if (!String(oQueFaz || "").trim()) erros.push("Conte o que você faz dentro dessa área.");
  return erros;
}

// Extras da Minha área: a lista fica em quiz-pago-extras.js e a Patrícia preenche quando quiser.
function extrasValidos(lista) {
  if (!Array.isArray(lista)) return [];
  return lista.filter((e) => e && e.titulo && e.descricao && typeof e.link === "string" && e.link.startsWith("https://"));
}

// Quando a leitura não pôde ser mostrada (a geração desistiu, ou o texto veio sem as seções).
// Devolve o texto pra cliente e, se houver número de atendimento, o link de WhatsApp com a mensagem pronta.
function avisoLeituraIndisponivel(numeroWhatsapp) {
  const texto = "A sua leitura precisou de um cuidado a mais e a Patrícia já foi avisada. Ela vai te entregar em até 24 horas úteis. Se quiser falar com ela antes, é só chamar no WhatsApp.";
  const digitos = String(numeroWhatsapp || "").replace(/\D/g, "");
  if (digitos.length < 12) return { texto: texto.replace(" Se quiser falar com ela antes, é só chamar no WhatsApp.", ""), link: null };
  const msg = "Oi, Patrícia, fiz a Assinatura Magnética e a minha leitura ainda não apareceu.";
  return { texto, link: "https://wa.me/" + digitos + "?text=" + encodeURIComponent(msg) };
}

// Enquanto a leitura está sendo escrita, a Minha área confere de novo sozinha.
function aguardandoResultado(status) {
  return status === "pendente" || status === "gerando" || status === "sem_credito";
}
const ESPERA_RESULTADO = "Estamos começando a escrever a sua leitura. A primeira parte aparece aqui em 1 ou 2 minutos, e as outras vão chegando enquanto você lê. Não precisa recarregar a página.";
const ESCREVENDO_PROXIMA = "A próxima parte da sua leitura está sendo escrita e aparece aqui sozinha em instantes.";
const INTERVALO_ATUALIZAR_MS = 15000;
// 29/12: quando a escrita precisa esperar (ex.: créditos da IA), a cliente vê isto. A leitura recomeça sozinha.
const ESPERA_LONGA = "A sua leitura está levando um pouco mais de tempo que o normal. A Patrícia já foi avisada, e o que falta aparece aqui sozinho assim que ficar pronto. Você não precisa refazer nada.";
// O bloco que ainda não chegou, quando a leitura precisou de cuidado a mais (status erro).
const BLOCO_COM_A_PATRICIA = "Esta parte chega junto com a leitura que a Patrícia vai te entregar.";
function mensagemDeEspera(status, temSecoes) {
  if (status === "sem_credito") return ESPERA_LONGA;
  return temSecoes ? ESCREVENDO_PROXIMA : ESPERA_RESULTADO;
}

// Senha nova (fluxo "esqueci minha senha"): mesma regra do cadastro, mínimo 6 caracteres.
function validarNovaSenha(senha, confirmacao) {
  if (!senha || String(senha).length < 6) return "A senha precisa ter pelo menos 6 caracteres.";
  if (senha !== confirmacao) return "As duas senhas não estão iguais.";
  return "";
}

/* 17/12, decisão da Patrícia: na Minha área a leitura aparece em 4 blocos, pra cansar menos.
   Cada bloco lista as seções que já chegaram; "pronto" só quando todas as dele chegaram. */
const BLOCOS_LEITURA = [
  { titulo: "Quem você é", secoes: [1, 2, 3] },
  { titulo: "Como as pessoas te sentem", secoes: [4, 5, 6, 7] },
  { titulo: "O seu trabalho", secoes: [8, 9, 10, 11] },
  { titulo: "Pra levar com você", secoes: [12, 13, 14] }
];
function agruparEmBlocos(secoes) {
  const porN = new Map((secoes || []).map((s) => [s.n, s]));
  return BLOCOS_LEITURA.map((b, i) => {
    const lista = b.secoes.map((n) => porN.get(n)).filter(Boolean);
    return { i, titulo: b.titulo, total: b.secoes.length, secoes: lista, pronto: lista.length === b.secoes.length };
  });
}

/* ---------------------------------------------------------------------------
   17/12, pedido da Patrícia: a leitura não muda de texto, muda a DIAGRAMAÇÃO.
   O texto já vem com marcas (tabela Luz|Sombra, "Cuidado com:", "Na prática...:", listas com
   rótulo em negrito, "Versão para a bio"...). Aqui cada marca ganha um visual próprio, pra
   leitura ter pontos de respiro: caixas, cartões, tabela, citação. Nenhuma palavra é trocada.
   --------------------------------------------------------------------------- */
function escMd(t) {
  return String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function inlineMd(t) {
  return escMd(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");
}
const RE_ITEM = /^\s*(?:[-•]|\d+\.)\s+/;
const RE_ROTULO = /^\s*(?:\*\*([^*]+?)\*\*|\*([^*]+?)\*)\s*$/;            // linha só com **x** ou *x*
const RE_ROTULO_INICIO = /^\s*(?:\*\*([^*]+?:)\*\*|\*([^*]+?:)\*)\s*/;       // começa com **x:** ou *x:*

function htmlTabela(linhas) {
  const celulas = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const cab = celulas(linhas[0]);
  const corpo = linhas.slice(1).filter((l) => !/^\s*\|?\s*:?-{2,}/.test(l)).map(celulas);
  const luzSombra = cab.length === 2 && /luz/i.test(cab[0]) && /sombra/i.test(cab[1]);
  return '<div class="tabela-leitura' + (luzSombra ? " luz-sombra" : "") + '"><table><thead><tr>' +
    cab.map((c) => "<th>" + inlineMd(c) + "</th>").join("") + "</tr></thead><tbody>" +
    corpo.map((r) => "<tr>" + r.map((c) => "<td>" + inlineMd(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
}

function htmlLista(itens, rotulo) {
  const limpos = itens.map((l) => l.replace(RE_ITEM, ""));
  // Todos começam com **Rótulo:** ou **Rótulo.** -> cartões
  const comTitulo = limpos.map((l) => /^\*\*(.+?)\*\*\s*(.*)$/.exec(l));
  if (limpos.length >= 2 && comTitulo.every(Boolean)) {
    return '<div class="cartoes-leitura">' + comTitulo.map((m) =>
      '<div class="cartao-item"><p class="titulo-item">' + inlineMd(m[1].replace(/[:.]\s*$/, "")) + "</p>" +
      (m[2] ? "<p>" + inlineMd(m[2]) + "</p>" : "") + "</div>").join("") + "</div>";
  }
  const checks = rotulo && /funciona|quando tem|funcionam/i.test(rotulo);
  return '<ul class="marcadores' + (checks ? " checks" : "") + '">' + limpos.map((l) => "<li>" + inlineMd(l) + "</li>").join("") + "</ul>";
}

function caixa(tipo, rotulo, corpoHtml) {
  return '<aside class="caixa-leitura ' + tipo + '"><span class="rotulo-caixa">' + escMd(rotulo) + "</span>" + corpoHtml + "</aside>";
}

function markdownRico(texto, opcoes) {
  const op = opcoes || {};
  const blocos = String(texto || "").replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const out = [];
  let anteriorVersao = false;
  blocos.forEach((bloco, idx) => {
    const linhas = bloco.split("\n");
    // Frase de destaque ("> ..."): a única que muda de letra, grande, na serifada
    if (linhas.every((l) => /^\s*>\s?/.test(l))) {
      out.push('<blockquote class="destaque-frase">' + linhas.map((l) => inlineMd(l.replace(/^\s*>\s?/, ""))).join("<br>") + "</blockquote>");
      return;
    }
    // Tabela
    if (linhas.length >= 2 && linhas.every((l) => /^\s*\|/.test(l))) { out.push(htmlTabela(linhas)); anteriorVersao = false; return; }
    // Linha só com rótulo em negrito: subtítulo. Se for "Versão..."/"Para a bio"/"Abertura...", o bloco seguinte vira citação.
    const soRotulo = linhas.length === 1 && RE_ROTULO.exec(linhas[0]);
    if (soRotulo && /^\*\*/.test(linhas[0].trim())) {
      const t = soRotulo[1];
      if (/^\d+\.\s/.test(t)) { out.push('<p class="destaque-numerado"><span>' + escMd(t.match(/^\d+/)[0]) + "</span>" + inlineMd(t.replace(/^\d+\.\s*/, "")) + "</p>"); anteriorVersao = false; return; }
      out.push('<h4 class="subtitulo-leitura">' + inlineMd(t.replace(/:\s*$/, "")) + "</h4>");
      anteriorVersao = /vers[aã]o|bio|abertura|abrir|post/i.test(t);
      return;
    }
    if (anteriorVersao) { out.push('<blockquote class="frase-pronta">' + linhas.map(inlineMd).join("<br>") + "</blockquote>"); anteriorVersao = false; return; }
    // "**1. Título.**" numa linha + texto embaixo: destaque numerado
    const num = /^\s*\*\*(\d+)\.\s*([^*]+?)\*\*\s*$/.exec(linhas[0]);
    if (num && linhas.length > 1) {
      out.push('<div class="destaque-numerado"><span>' + escMd(num[1]) + '</span><div><p class="titulo-item">' + inlineMd(num[2]) + "</p><p>" + linhas.slice(1).map(inlineMd).join("<br>") + "</p></div></div>");
      return;
    }
    // Rótulo numa linha + lista embaixo
    const rot = RE_ROTULO.exec(linhas[0]);
    if (rot && linhas.length > 1 && linhas.slice(1).every((l) => RE_ITEM.test(l))) {
      const r = (rot[1] || rot[2]).replace(/:\s*$/, "");
      out.push('<div class="lista-rotulada"><p class="rotulo-lista">' + inlineMd(r) + "</p>" + htmlLista(linhas.slice(1), r) + "</div>");
      return;
    }
    // Só lista
    if (linhas.every((l) => RE_ITEM.test(l))) { out.push(htmlLista(linhas)); return; }
    // Parágrafo com rótulo no começo: "Cuidado com:", "Diferença pra...:", "No seu conteúdo:" -> caixa
    const ri = RE_ROTULO_INICIO.exec(bloco);
    if (ri) {
      const r = (ri[1] || ri[2]).replace(/:\s*$/, "");
      const resto = bloco.slice(ri[0].length);
      const tipo = /cuidado/i.test(r) ? "cuidado" : /diferen/i.test(r) ? "diferenca" : "nota";
      out.push(caixa(tipo, r, "<p>" + inlineMd(resto).replace(/\n/g, "<br>") + "</p>"));
      return;
    }
    // Exemplo: parágrafo que abre com "Na prática", "Por exemplo" ou "Imagine"
    if (/^(na prática|por exemplo|imagine)\b/i.test(bloco)) {
      out.push(caixa("exemplo", "Na prática", "<p>" + inlineMd(bloco).replace(/\n/g, "<br>") + "</p>"));
      return;
    }
    // Parágrafo que abre com o nome em negrito ("**Centro que conduz.** ..."): parágrafo com título
    const nomeInicio = /^\*\*([^*]{2,60}?[.:])\*\*\s+([\s\S]+)$/.exec(bloco);
    if (nomeInicio) {
      out.push('<div class="paragrafo-titulo"><p class="titulo-item">' + inlineMd(nomeInicio[1].replace(/[.:]$/, "")) + "</p><p>" + inlineMd(nomeInicio[2]) + "</p></div>");
      return;
    }
    // Parágrafo comum (o primeiro da seção sai maior, como abertura)
    const cls = op.abertura !== false && idx === 0 ? ' class="abertura-secao"' : "";
    out.push("<p" + cls + ">" + inlineMd(bloco).replace(/\n/g, "<br>") + "</p>");
  });
  return out.join("");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { markdownRico, BLOCOS_LEITURA, agruparEmBlocos, TITULOS_SECOES, ABERTURA_TEXTOS, aberturaImediata, NOMES_DERIVADOS, nomeDerivado, tituloDoNucleo, dividirResultado, podeRefazer, serializarProgresso, restaurarProgresso, validarCorrecaoDados, extrasValidos, avisoLeituraIndisponivel, validarNovaSenha, aguardandoResultado, ESPERA_RESULTADO, ESCREVENDO_PROXIMA, ESPERA_LONGA, BLOCO_COM_A_PATRICIA, mensagemDeEspera, INTERVALO_ATUALIZAR_MS, LIMITE_TENTATIVAS, JANELA_DIAS };
}
