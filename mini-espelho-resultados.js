/* =========================================================================
   RESULTADOS DO MINI ESPELHO DE PRESENÇA (texto aprovado pela Patrícia)
   Fonte única: a página (mini-espelho.html) e o e-mail (função mini-espelho-email)
   leem daqui. Não alterar o texto sem aprovação da Patrícia.
   Trechos {mulher|homem|agênero} mudam conforme a pessoa se declara no cadastro (generoTexto).
   ========================================================================= */

const MINI_ESPELHO_RESULTADOS = {
  N: {
    titulo: "Você é d{as|os|as pessoas} que acolhem e criam pertencimento.",
    corpo: "Deixa eu te falar uma coisa: você é d{aquelas|aqueles|aquelas pessoas} que o cliente escreve meses depois só pra agradecer de novo. Porque a sua marca se constrói no vínculo, não no barulho. Você olha pra cada cliente e enxerga uma pessoa inteira. E isso, num mercado onde todo mundo quer vender rápido e seguir pro próximo, é raríssimo, tá?",
    luz: "O que você faz melhor que ninguém é criar lugar. Um lugar onde quem chega inseguro vai, de perto de você, ganhando coragem no próprio ritmo. Você cuida de verdade, lembra dos detalhes, cria laço — e laço é o que faz a pessoa ficar por anos, te indicar, virar comunidade. Enquanto muita gente corre atrás do lançamento da semana, você constrói a base que segura uma marca a vida inteira. Esse calor é o seu maior ativo.",
    frase: "“Comigo, quem chega encontra um lugar seguro pra crescer no próprio ritmo.”",
    porque: "O seu cuidado é real, mas na hora de se apresentar ele sai sempre do mesmo jeito — “{sou acolhedora, sou humana|sou acolhedor, sou humano|acolho, trato com humanidade}, cuido de cada cliente como gente”. E aí mora o problema: o seu nicho inteiro fala exatamente isso. Pra não parecer arrogante, pra não incomodar, você suaviza as bordas, tira o seu tempero, se encolhe um tiquinho — e o que só você tem acaba sumindo no meio de um monte de gente que também jura que acolhe. Repara: não falta valor em você, falta o seu valor aparecer. O que te diferencia existe, forte. Ele só ainda não está na sua comunicação do jeito que já está na sua entrega."
  },
  A: {
    titulo: "Você é d{as|os|as pessoas} que transformam com profundidade.",
    corpo: "Você já reparou que não precisa levantar a voz pra {ser levada a sério|ser levado a sério|que te levem a sério}? Quando você entra {inteira|inteiro|por inteiro} numa sala, numa call, num texto bem pensado, a sua presença fala antes de você abrir a boca. Você é d{aquelas|aqueles|aquelas pessoas} que fazem quem passa por {elas|eles|elas} sair diferente de dentro pra fora, sentindo isso no corpo, mesmo sem saber explicar direito o que mudou. Isso é raro, e é seu.",
    luz: "O seu diferencial é a profundidade. Você enxerga as camadas que os outros passam batido, conduz com uma firmeza serena, e transforma de verdade, no fundo e não no verniz. Quem passa por você quer mais que resultado, quer você, porque sente que ali tem maturidade, lastro, alguém que já viveu o que fala. Essa autoridade silenciosa é o tipo de coisa que dinheiro nenhum compra e tempo nenhum apressa.",
    frase: "“Eu transformo de dentro pra fora, e isso leva o tempo que precisa levar.”",
    porque: "De tão exigente {com você mesma|com você mesmo|consigo}, você segura o que é seu esperando estar impecável. Enquanto não está {“pronta”|“pronto”|“no ponto”}, você mostra só a versão polida, prudente, cuidadosa — justamente a mesma versão que {toda “especialista séria”|todo “especialista sério”|todo mundo “sério”} do seu nicho mostra. Aí dá o nó: a sua potência é a profundidade, mas é exatamente ela que você guarda, com medo de parecer demais ou de errar na frente dos outros. Resultado: a transformação que você entrega não chega em quem precisava dela, porque não aparece antes da venda. O que te diferencia existe. Ele só está esperando uma hora perfeita que, sozinha, nunca chega."
  },
  C: {
    titulo: "Você é d{as|os|as pessoas} que criam movimento e abrem portas.",
    corpo: "Você é d{aquelas|aqueles|aquelas pessoas} que não {espera|espera|esperam} convite pra nada. Onde ainda não tem caminho, você abre na marra, e nem percebe que já tem gente andando atrás de você. A sua cabeça não para: nasce ideia enquanto você toma banho, no meio da conversa, três da manhã. Essa energia é contagiante — perto de você, as pessoas se sentem capazes de ousar o que não ousavam sozinhas. Isso é poder, viu?",
    luz: "O que você faz como ninguém é gerar movimento. Você tem coragem de fazer o que os outros acham cedo demais, você provoca, inventa, reposiciona, puxa a fila. Marca que tem você na frente não fica parada, não envelhece, não some. E esse magnetismo não é sorte, é a sua natureza: você acende as coisas e as pessoas ao redor.",
    frase: "“Eu abro caminho onde ainda não tem, e levo gente comigo.”",
    porque: "A sua cabeça ferve e você muda de assunto, de oferta, de direção o tempo todo — hoje é uma coisa, semana que vem é outra. De fora, toda essa riqueza vira barulho: muita energia, muita empolgação, igualzinho a todo mundo que vive animado na internet. Falta o fio que amarra tudo e mostra pelo que você existe de verdade. Aí o que só você tem, que é muita coisa, se perde no excesso antes de virar marca na cabeça das pessoas. O que te diferencia existe, e é potente. Ele só precisa de um eixo pra parar de escorrer pelos dedos."
  }
};

/* Gênero de quem responde: o texto traz {mulher|homem|agênero} e isto escolhe a forma.
   genero "m" = homem, "n" = agênero (texto neutro, sem neologismo), qualquer outro = mulher (a persona principal). */
function generoTexto(texto, genero) {
  return String(texto || "").replace(/\{([^{}|]*)\|([^{}|]*)\|([^{}|]*)\}/g, function (_, fem, masc, neutro) { return genero === "m" ? masc : genero === "n" ? neutro : fem; });
}

/* Divide um texto em parágrafos curtos (até 2 frases ou ~230 letras), sem mudar nenhuma palavra. */
function paragrafosDoResultado(texto) {
  const frases = String(texto || "").match(/[^.!?]+[.!?]+[”"]?(?:\s+|$)|[^.!?]+$/g) || [String(texto || "")];
  const saida = []; let atual = ""; let conta = 0;
  frases.forEach(function (f) {
    if (atual && (conta >= 2 || (atual + f).length > 230)) { saida.push(atual.trim()); atual = ""; conta = 0; }
    atual += f; conta++;
  });
  if (atual.trim()) saida.push(atual.trim());
  return saida;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { MINI_ESPELHO_RESULTADOS, paragrafosDoResultado, generoTexto };
}
