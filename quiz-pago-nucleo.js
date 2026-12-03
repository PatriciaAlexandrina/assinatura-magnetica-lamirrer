/* =========================================================================
   RESTRIÇÃO DO NÚCLEO DE ALMA — só usado no Quiz pago (Assinatura
   Magnética), quando a cliente já tem uma força travada pelo Mini
   Espelho de Presença. O MPM oficial (quiz-mpm-engine.js) NUNCA usa
   essa restrição — lá o núcleo de Alma é sempre livre.

   Mapeamento de grupos conforme "MPM.md" no vault (seção "As 3 forças
   femininas" / "Essência de Alma — Grupo 1/2/3").
   ========================================================================= */

const GRUPOS_ALMA = {
  N: ["Mãe", "Curadora", "Sacerdotisa"],
  A: ["Anciã", "Feiticeira", "Rainha", "Selvagem"],
  C: ["Donzela", "Guerreira", "Amante"]
};

function nucleoAlmaRestrito(scores, letra) {
  const grupo = GRUPOS_ALMA[letra];
  if (!grupo) throw new Error(`Força do Mini Espelho desconhecida: ${letra}`);

  const rank = grupo
    .map((arquetipo) => [arquetipo, scores[arquetipo] || 0])
    .sort((a, b) => b[1] - a[1]);

  const nucleo = rank[0][0];
  const complementares = rank.slice(1, 3).map(([arquetipo]) => arquetipo);
  return { nucleo, complementares };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { GRUPOS_ALMA, nucleoAlmaRestrito };
}
