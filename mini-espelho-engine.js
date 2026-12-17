/* =========================================================================
   MOTOR DO MINI ESPELHO DE PRESENÇA — 10 perguntas, 3 forças
   N = nutrir e cuidar · A = amadurecer e integrar · C = criar e expandir
   Copia literal de "Mini Espelho de Presença — Qual é a sua Força
   (conteúdo).md" — não alterar o texto sem aprovação da Patrícia.
   ========================================================================= */

const MINI_ESPELHO_QUESTIONS = [
  { q: "Você se sente mais você quando vende de qual jeito?", options: [
    { t: "Quando é quase um papo de amiga: eu acolho, cuido, e a pessoa sente que pode confiar em mim.", a: "N" },
    { t: "Quando eu chego inteira e firme: não preciso convencer de nada, a minha presença já diz o valor.", a: "A" },
    { t: "Quando eu movimento: lanço, provoco, mostro o novo e puxo a pessoa pra ação.", a: "C" }
  ]},
  { q: "Depois de um trabalho com você, como você quer ser lembrada?", options: [
    { t: `"Ela me transformou por dentro — eu saí outra pessoa."`, a: "A" },
    { t: `"Ela me tirou da inércia, me fez criar e ousar o que eu não ousava."`, a: "C" },
    { t: `"Ela me acolheu, me senti cuidada e segura do começo ao fim."`, a: "N" }
  ]},
  { q: "O que mais te trava hoje?", options: [
    { t: "Começo muito e não fecho: mil ideias ao mesmo tempo, e aí me disperso.", a: "C" },
    { t: "Me doo demais, cuido de todo mundo e me esqueço — e aí me sobrecarrego.", a: "N" },
    { t: "A autoexigência: medo de errar, de não estar pronta, e aí eu seguro as coisas.", a: "A" }
  ]},
  { q: "Como é a sua relação com quem você atende?", options: [
    { t: "Vira quase família: eu construo comunidade, relação longa e próxima.", a: "N" },
    { t: "É relação de energia e movimento: eu inspiro, contagio, abro caminho.", a: "C" },
    { t: "É relação de profundidade: poucos clientes, bem fundos, que me veem como referência.", a: "A" }
  ]},
  { q: "No fundo, o que te move a empreender?", options: [
    { t: "Criar o que ainda não existe, expandir, abrir as portas sem esperar permissão.", a: "C" },
    { t: "Transformar de verdade, com profundidade, e ocupar o meu lugar com maturidade.", a: "A" },
    { t: "Cuidar de gente, criar um lugar seguro, deixar as pessoas melhores do que chegaram.", a: "N" }
  ]},
  { q: "De que jeito você se sente mais à vontade pra aparecer e falar do seu negócio?", options: [
    { t: "Em conteúdo com profundidade: um texto, uma fala pensada, quando eu tenho algo de verdade pra dizer.", a: "A" },
    { t: "No improviso e no movimento: story ao vivo, vídeo, no calor da hora, sem muito roteiro.", a: "C" },
    { t: "Na conversa próxima: DM, grupo pequeno, de perto, construindo confiança aos pouquinhos.", a: "N" }
  ]},
  // Perguntas 7 a 10: acrescentadas em 17/12/2026, a pedido da Patrícia (o teste foi de 6 pra 10).
  { q: "Quando uma cliente te procura de novo, o que ela mais elogia em você?", options: [
    { t: "O cuidado: ela diz que se sentiu acolhida e que eu lembro de cada detalhe dela.", a: "N" },
    { t: "A energia: ela diz que saiu cheia de ideias e com vontade de fazer acontecer.", a: "C" },
    { t: "A clareza: ela diz que eu enxerguei o que ninguém tinha enxergado e que isso mudou a forma dela pensar.", a: "A" }
  ]},
  { q: "Como nasce uma oferta nova no seu negócio?", options: [
    { t: "De um estalo: a ideia vem do nada e eu já quero lançar na mesma semana.", a: "C" },
    { t: "De muito estudo: eu penso, testo por dentro e só lanço quando sei que está redonda.", a: "A" },
    { t: "De ouvir as clientes: eu percebo o que elas estão precisando e crio a partir disso.", a: "N" }
  ]},
  { q: "Quando você imagina o seu negócio daqui a alguns anos, o que te deixa mais feliz?", options: [
    { t: "Uma comunidade de clientes que viraram quase família e continuam comigo.", a: "N" },
    { t: "Ser reconhecida como referência no que eu faço, com um trabalho maduro e respeitado.", a: "A" },
    { t: "Ter criado coisas novas, aberto caminhos e inspirado outras mulheres a ousar.", a: "C" }
  ]},
  { q: "Numa conversa de venda, em que momento você se sente mais segura?", options: [
    { t: "Quando eu explico o meu processo com calma e a pessoa entende a profundidade do trabalho.", a: "A" },
    { t: "Quando eu escuto a história dela e mostro que entendi de verdade o que ela vive.", a: "N" },
    { t: "Quando eu mostro o que é possível e a pessoa se empolga junto comigo.", a: "C" }
  ]}
];

const FORCA_LABELS = { N: "nutrir e cuidar", A: "amadurecer e integrar", C: "criar e expandir" };

function scoreMiniEspelho(answers) {
  const scores = { N: 0, A: 0, C: 0 };
  answers.forEach((choice, i) => {
    if (choice === null || choice === undefined) return;
    const a = MINI_ESPELHO_QUESTIONS[i].options[choice].a;
    scores[a] = (scores[a] || 0) + 1;
  });
  return scores;
}

function forcaDominante(scores) {
  const ordem = ["N", "A", "C"];
  let melhor = ordem[0];
  ordem.forEach((k) => { if (scores[k] > scores[melhor]) melhor = k; });
  return melhor;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { MINI_ESPELHO_QUESTIONS, FORCA_LABELS, scoreMiniEspelho, forcaDominante };
}
