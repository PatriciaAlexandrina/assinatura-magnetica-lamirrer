/* =========================================================================
   DESEMPATE DO QUIZ PAGO (Assinatura Magnética)
   Regra decidida em 10/12 e 13/12/2026:
   - Núcleo = 1 de dentro + 1 de fora. Complementares = 2º e 3º de cada camada,
     sem restrição de grupo, pontuação zero nunca entra.
   - Empate no topo e empate no corte do 3º lugar (fronteira) geram uma pergunta
     extra ("qual destas descrições se parece mais com você no trabalho?").
   - Uma pergunta já resolve o empate. Máximo de 3 perguntas, nesta prioridade:
     topo de dentro, topo de fora, fronteira de dentro, fronteira de fora.
   - Empate que sobrar é resolvido por sorteio FIXO pelo id da conta (mesma
     conta, mesmo resultado).
   Sem trava do Mini Espelho (decisão de 13/12).
   ========================================================================= */

const MAX_PERGUNTAS_DESEMPATE = 3;

function ordenar(scores) {
  return Object.entries(scores)
    .map(([nome, pontos]) => [nome, pontos || 0])
    .sort((a, b) => b[1] - a[1]);
}

function empatesDaCamada(camada, scores) {
  const rank = ordenar(scores);
  const saida = { topo: null, fronteira: null };
  if (rank.length === 0) return saida;

  const topoPontos = rank[0][1];
  if (topoPontos > 0) {
    const empatadas = rank.filter(([, p]) => p === topoPontos).map(([n]) => n);
    if (empatadas.length > 1) saida.topo = { camada, tipo: "topo", candidatas: empatadas };
  }

  if (rank.length > 3 && rank[2][1] > 0 && rank[2][1] === rank[3][1]) {
    const corte = rank[2][1];
    const candidatas = rank
      .filter(([, p], i) => p === corte && i > 0)
      .map(([n]) => n);
    if (candidatas.length > 1) saida.fronteira = { camada, tipo: "fronteira", candidatas };
  }
  return saida;
}

function analisarEmpates(scoresDentro, scoresFora) {
  const d = empatesDaCamada("dentro", scoresDentro);
  const f = empatesDaCamada("fora", scoresFora);
  return [d.topo, f.topo, d.fronteira, f.fronteira]
    .filter(Boolean)
    .slice(0, MAX_PERGUNTAS_DESEMPATE);
}

function hashFixo(texto) {
  let h = 5381;
  for (let i = 0; i < texto.length; i++) h = ((h << 5) + h + texto.charCodeAt(i)) >>> 0;
  return h;
}

function resolverCamada(camada, scores, respostas, userId) {
  const originais = Object.fromEntries(ordenar(scores));
  const ajustados = { ...originais };
  respostas
    .filter((r) => r.camada === camada && r.escolhida in ajustados)
    .forEach((r) => {
      // A escolha do topo pesa mais que a da fronteira: uma nunca cancela a outra.
      ajustados[r.escolhida] += r.tipo === "topo" ? 1 : 0.5;
    });

  const ordem = Object.keys(ajustados).sort((a, b) =>
    ajustados[b] - ajustados[a] ||
    hashFixo(`${userId}|${camada}|${a}`) - hashFixo(`${userId}|${camada}|${b}`)
  );

  const nucleo = ordem.length && originais[ordem[0]] > 0 ? ordem[0] : null;
  const complementares = ordem.slice(1, 3).filter((n) => originais[n] > 0);
  return { nucleo, complementares };
}

function resolverNucleo(scoresDentro, scoresFora, respostasDesempate, userId) {
  const respostas = respostasDesempate || [];
  return {
    dentro: resolverCamada("dentro", scoresDentro, respostas, userId),
    fora: resolverCamada("fora", scoresFora, respostas, userId)
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { MAX_PERGUNTAS_DESEMPATE, analisarEmpates, resolverNucleo };
}
