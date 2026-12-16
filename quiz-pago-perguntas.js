/* =========================================================================
   PERGUNTAS DA ASSINATURA MAGNÉTICA (Quiz pago)
   Mesmo gabarito do MPM, com perguntas voltadas ao trabalho. A ordem das
   respostas aqui É o gabarito (e o índice salvo no banco). Na tela a ordem
   é embaralhada. O MPM oficial continua com as perguntas dele.
   ========================================================================= */

const PERGUNTAS_FUNCIONA = [
  { q:"Quando você começa um projeto novo no seu trabalho, você…", options:[
    {t:"Sonha com tudo o que ele pode ser e já quer começar", a:"Donzela"},
    {t:"Visualiza o desejo que ele vai despertar", a:"Amante"},
    {t:"Pensa em quem vai ser ajudada e como acompanhar", a:"Mãe"},
    {t:"Organiza etapas, prazos e assume o comando", a:"Rainha"},
    {t:"Enxerga a virada que aquilo pode provocar", a:"Feiticeira"},
    {t:"Pensa no que vai ficar dele daqui a anos", a:"Anciã"},
    {t:"Silencia para sentir se é pra você", a:"Sacerdotisa"},
    {t:"Vai direto pra ação, com foco", a:"Guerreira"},
    {t:"Pensa em como entregar sem adoecer ninguém, nem você", a:"Curadora"},
    {t:"Só começa se puder fazer do seu jeito", a:"Selvagem"}
  ]},
  { q:"Depois de uma semana de muita entrega, o que mais te nutre?", options:[
    {t:"Brincar com uma ideia nova, sem compromisso", a:"Donzela"},
    {t:"Cuidar do corpo, me arrumar, ter prazer", a:"Amante"},
    {t:"Estar com quem eu amo", a:"Mãe"},
    {t:"Colocar a casa em ordem e planejar o próximo passo", a:"Rainha"},
    {t:"Sumir um pouco no meu mundo", a:"Feiticeira"},
    {t:"Silêncio e tempo sem pressa", a:"Anciã"},
    {t:"Meditar, orar ou fazer um ritual", a:"Sacerdotisa"},
    {t:"Me mexer, fazer algo com começo e fim", a:"Guerreira"},
    {t:"Cuidar de mim e esvaziar o que absorvi", a:"Curadora"},
    {t:"Natureza, bicho, ficar sozinha sem dar satisfação", a:"Selvagem"}
  ]},
  { q:"No seu trabalho, sua maior força está em…", options:[
    {t:"Fazer a cliente acreditar que dá pra começar", a:"Donzela"},
    {t:"Criar uma experiência que atrai e envolve", a:"Amante"},
    {t:"Acompanhar de perto, com paciência", a:"Mãe"},
    {t:"Liderar e dar estrutura", a:"Rainha"},
    {t:"Perceber o que está escondido e transformar", a:"Feiticeira"},
    {t:"Orientar com a experiência que você juntou", a:"Anciã"},
    {t:"Conduzir com intuição e sentido", a:"Sacerdotisa"},
    {t:"Ter coragem de agir e fazer agir", a:"Guerreira"},
    {t:"Escutar e ajudar a pessoa a se equilibrar", a:"Curadora"},
    {t:"Fazer sem seguir molde", a:"Selvagem"}
  ]},
  { q:"Se uma cliente fosse te indicar por uma qualidade, ela diria que você é…", options:[
    {t:"Criativa e cheia de ideia", a:"Donzela"},
    {t:"Magnética", a:"Amante"},
    {t:"Cuidadosa e presente", a:"Mãe"},
    {t:"Firme e elegante", a:"Rainha"},
    {t:"Profunda, enxerga além", a:"Feiticeira"},
    {t:"Sábia", a:"Anciã"},
    {t:"Espiritualizada, conectada", a:"Sacerdotisa"},
    {t:"Focada, de atitude", a:"Guerreira"},
    {t:"Boa de escuta", a:"Curadora"},
    {t:"Livre e verdadeira", a:"Selvagem"}
  ]},
  { q:"Quando o trabalho desanda, o que te ajuda a voltar pro eixo?", options:[
    {t:"Lembrar de tudo que ainda posso criar", a:"Donzela"},
    {t:"Voltar pro meu corpo e pro que me dá prazer", a:"Amante"},
    {t:"Cuidar de alguém e me sentir útil", a:"Mãe"},
    {t:"Retomar o controle e refazer o plano", a:"Rainha"},
    {t:"Recolher, escrever e transformar o que aconteceu", a:"Feiticeira"},
    {t:"Esperar assentar antes de decidir", a:"Anciã"},
    {t:"Me conectar com algo maior", a:"Sacerdotisa"},
    {t:"Agir, mesmo com medo", a:"Guerreira"},
    {t:"Pedir ajuda e me tratar com cuidado", a:"Curadora"},
    {t:"Me afastar e respirar no meu espaço", a:"Selvagem"}
  ]},
  { q:"O que mais te esgota no jeito de trabalhar?", options:[
    {t:"Repetir a mesma coisa, sem espaço pra imaginar", a:"Donzela"},
    {t:"Entregar sem troca verdadeira", a:"Amante"},
    {t:"Distância e falta de cuidado entre as pessoas", a:"Mãe"},
    {t:"Desorganização e falta de limite", a:"Rainha"},
    {t:"Superficialidade", a:"Feiticeira"},
    {t:"Pressa e resposta pra ontem", a:"Anciã"},
    {t:"Fazer sem sentido e sem silêncio", a:"Sacerdotisa"},
    {t:"Gente que não anda nem assume", a:"Guerreira"},
    {t:"Excesso de gente e de demanda sem pausa", a:"Curadora"},
    {t:"Regra, grade fixa e jeito certo de fazer", a:"Selvagem"}
  ]},
  { q:"Quando a emoção bate no meio de uma entrega, você…", options:[
    {t:"Tenta entender o que está sentindo e busca alguém", a:"Donzela"},
    {t:"Sente tudo e coloca no que está fazendo", a:"Amante"},
    {t:"Segue cuidando da outra e deixa você pra depois", a:"Mãe"},
    {t:"Se organiza pra não perder o controle", a:"Rainha"},
    {t:"Mergulha e transforma aquilo em material", a:"Feiticeira"},
    {t:"Observa com distância e acolhe em silêncio", a:"Anciã"},
    {t:"Pausa e entrega ao divino", a:"Sacerdotisa"},
    {t:"Transforma em movimento e segue", a:"Guerreira"},
    {t:"Para e se cuida antes de continuar", a:"Curadora"},
    {t:"Mostra o que sente, sem filtro", a:"Selvagem"}
  ]},
  { q:"Trabalhando com outras mulheres, você costuma ser vista como…", options:[
    {t:"A entusiasmada que anima o começo", a:"Donzela"},
    {t:"A charmosa que cria o clima", a:"Amante"},
    {t:"A que acolhe e segura as outras", a:"Mãe"},
    {t:"A que decide e coordena", a:"Rainha"},
    {t:"A que enxerga o que ninguém falou", a:"Feiticeira"},
    {t:"A que ouve mais e fala o essencial", a:"Anciã"},
    {t:"A centrada, que traz o propósito", a:"Sacerdotisa"},
    {t:"A objetiva, que faz acontecer", a:"Guerreira"},
    {t:"A que percebe quem não está bem", a:"Curadora"},
    {t:"A que faz do próprio jeito", a:"Selvagem"}
  ]},
  { q:"Quando alguém é atendida por você, o que você quer que ela sinta?", options:[
    {t:"Leveza, curiosidade, vontade de começar", a:"Donzela"},
    {t:"Encanto e desejo de voltar", a:"Amante"},
    {t:"Acolhimento e segurança", a:"Mãe"},
    {t:"Confiança e respeito", a:"Rainha"},
    {t:"Que algo mudou lá no fundo", a:"Feiticeira"},
    {t:"Calma e a sensação de estar bem orientada", a:"Anciã"},
    {t:"Conexão e sentido", a:"Sacerdotisa"},
    {t:"Força e direção", a:"Guerreira"},
    {t:"Equilíbrio e alívio", a:"Curadora"},
    {t:"Liberdade pra ser quem é", a:"Selvagem"}
  ]},
  { q:"Qual frase resume o jeito que você quer trabalhar?", options:[
    {t:"“Quero sempre ter algo novo nascendo.”", a:"Donzela"},
    {t:"“Quero ter prazer no que faço e que isso apareça.”", a:"Amante"},
    {t:"“Quero acompanhar de perto sem me esquecer de mim.”", a:"Mãe"},
    {t:"“Quero comandar a minha agenda e o meu valor.”", a:"Rainha"},
    {t:"“Quero entregar viradas e me recolher depois.”", a:"Feiticeira"},
    {t:"“Quero fazer menos, com peso e no meu tempo.”", a:"Anciã"},
    {t:"“Quero trabalhar com propósito e silêncio.”", a:"Sacerdotisa"},
    {t:"“Quero metas claras e descanso de verdade.”", a:"Guerreira"},
    {t:"“Quero cuidar de poucas, com profundidade.”", a:"Curadora"},
    {t:"“Quero liberdade pra mudar quando precisar.”", a:"Selvagem"}
  ]}
];

const PERGUNTAS_MENSAGEM = [
  { q:"Aparece um formato novo pra divulgar o seu trabalho. O que vem primeiro?", options:[
    {t:"Planejar pra fazer com excelência", a:"Governante"},
    {t:"Inventar um jeito só meu", a:"Criadora"},
    {t:"Pensar em quem aquilo pode ajudar", a:"Cuidadora"},
    {t:"Perguntar se faz sentido ou é só moda", a:"Rebelde"},
    {t:"Levar na brincadeira e testar", a:"Boba da Corte"},
    {t:"Entender o efeito que aquilo pode causar", a:"Maga"},
    {t:"Confiar que vai dar certo e ir", a:"Inocente"},
    {t:"Encarar como desafio a vencer", a:"Heroína"},
    {t:"Pesquisar antes de fazer", a:"Sábia"},
    {t:"Experimentar pra aprender", a:"Exploradora"},
    {t:"Fazer do jeito mais simples", a:"Mulher Comum"},
    {t:"Ver se vai ser gostoso de fazer", a:"Amante Externa"}
  ]},
  { q:"Quando elogiam um conteúdo ou uma entrega sua, você…", options:[
    {t:"Agradece e mantém a postura", a:"Governante"},
    {t:"Se sente reconhecida pela criação", a:"Criadora"},
    {t:"Fica feliz porque ajudou", a:"Cuidadora"},
    {t:"Pensa: “quebrei um padrão”", a:"Rebelde"},
    {t:"Responde com graça", a:"Boba da Corte"},
    {t:"Quer saber o que aquilo mexeu na pessoa", a:"Maga"},
    {t:"Recebe com alegria pura", a:"Inocente"},
    {t:"Já quer entregar mais", a:"Heroína"},
    {t:"Pergunta o que exatamente funcionou", a:"Sábia"},
    {t:"Fica curiosa pra ver onde isso leva", a:"Exploradora"},
    {t:"Fica sem graça e ri", a:"Mulher Comum"},
    {t:"Ama quando falam do seu jeito e da sua energia", a:"Amante Externa"}
  ]},
  { q:"Qual frase representa melhor a sua relação com o trabalho?", options:[
    {t:"“Responsabilidade me dá liberdade.”", a:"Governante"},
    {t:"“Tudo pode ser recriado.”", a:"Criadora"},
    {t:"“Cuidar é o meu maior poder.”", a:"Cuidadora"},
    {t:"“Não nasci pra seguir regra.”", a:"Rebelde"},
    {t:"“Leveza é a minha estratégia.”", a:"Boba da Corte"},
    {t:"“Transformar é o meu dom.”", a:"Maga"},
    {t:"“Dá pra fazer o bem de um jeito simples.”", a:"Inocente"},
    {t:"“Superar é o que me move.”", a:"Heroína"},
    {t:"“Antes de falar, eu estudo.”", a:"Sábia"},
    {t:"“Trabalho bom é o que me leva a lugares novos.”", a:"Exploradora"},
    {t:"“Ser real vale mais que parecer.”", a:"Mulher Comum"},
    {t:"“Tudo fica melhor com sentimento.”", a:"Amante Externa"}
  ]},
  { q:"Quando você aparece pra falar do seu trabalho, o que mais te importa?", options:[
    {t:"Ser reconhecida como autoridade", a:"Governante"},
    {t:"Ter a minha assinatura", a:"Criadora"},
    {t:"Passar acolhimento e confiança", a:"Cuidadora"},
    {t:"Romper com o que todo mundo repete", a:"Rebelde"},
    {t:"Criar conexão leve e divertida", a:"Boba da Corte"},
    {t:"Provocar uma transformação", a:"Maga"},
    {t:"Inspirar esperança", a:"Inocente"},
    {t:"Mostrar resultado", a:"Heroína"},
    {t:"Ensinar e trazer consciência", a:"Sábia"},
    {t:"Levar a mensagem a lugares novos", a:"Exploradora"},
    {t:"Ser próxima e acessível", a:"Mulher Comum"},
    {t:"Criar vínculo emocional", a:"Amante Externa"}
  ]},
  { q:"No dia a dia, você trabalha melhor quando…", options:[
    {t:"Lidera e planeja", a:"Governante"},
    {t:"Pode colocar o seu toque", a:"Criadora"},
    {t:"Tem tempo pra ouvir cada pessoa", a:"Cuidadora"},
    {t:"Pode desmontar o que não faz sentido", a:"Rebelde"},
    {t:"O clima está leve", a:"Boba da Corte"},
    {t:"Segue a intuição sobre o momento", a:"Maga"},
    {t:"Está com o coração tranquilo", a:"Inocente"},
    {t:"Tem um desafio na frente", a:"Heroína"},
    {t:"Está aprendendo e ensinando", a:"Sábia"},
    {t:"Tem liberdade e variedade", a:"Exploradora"},
    {t:"Faz parte de um grupo, sem precisar se destacar", a:"Mulher Comum"},
    {t:"Tem relação de verdade com quem atende", a:"Amante Externa"}
  ]},
  { q:"Quando uma cliente chega com um problema, sua primeira reação é…", options:[
    {t:"Assumir a condução e organizar", a:"Governante"},
    {t:"Criar uma solução diferente", a:"Criadora"},
    {t:"Ouvir e apoiar", a:"Cuidadora"},
    {t:"Questionar se o problema é esse mesmo", a:"Rebelde"},
    {t:"Aliviar a tensão com humor", a:"Boba da Corte"},
    {t:"Perceber o que está por trás", a:"Maga"},
    {t:"Acolher e tranquilizar", a:"Inocente"},
    {t:"Ir pra solução prática", a:"Heroína"},
    {t:"Analisar com calma e lógica", a:"Sábia"},
    {t:"Propor um caminho que ela nunca tentou", a:"Exploradora"},
    {t:"Ajudar sem complicar", a:"Mulher Comum"},
    {t:"Fortalecer o vínculo antes de tudo", a:"Amante Externa"}
  ]},
  { q:"Na sua comunicação, o que você faz com mais naturalidade?", options:[
    {t:"Apresentar com roteiro e gerar respeito", a:"Governante"},
    {t:"Criar peças originais", a:"Criadora"},
    {t:"Conversar e responder dúvidas", a:"Cuidadora"},
    {t:"Dar opinião e provocar", a:"Rebelde"},
    {t:"Fazer rir e aproximar", a:"Boba da Corte"},
    {t:"Contar histórias de virada", a:"Maga"},
    {t:"Mandar mensagens simples e positivas", a:"Inocente"},
    {t:"Mostrar bastidor de desafio e conquista", a:"Heroína"},
    {t:"Explicar a fundo, em texto ou aula", a:"Sábia"},
    {t:"Mostrar o que descobriu por aí", a:"Exploradora"},
    {t:"Mostrar a rotina sem produção", a:"Mulher Comum"},
    {t:"Criar clima com imagem, voz e detalhe", a:"Amante Externa"}
  ]},
  { q:"O que te motiva a seguir com o seu trabalho por muitos anos?", options:[
    {t:"Construir um legado de liderança", a:"Governante"},
    {t:"Criar uma obra que expresse quem sou", a:"Criadora"},
    {t:"Melhorar a vida das pessoas", a:"Cuidadora"},
    {t:"Mudar o jeito que o meu mercado faz", a:"Rebelde"},
    {t:"Viver do meu jeito, sem peso", a:"Boba da Corte"},
    {t:"Expandir consciência", a:"Maga"},
    {t:"Levar esperança a outras mulheres", a:"Inocente"},
    {t:"Realizar coisas grandes", a:"Heroína"},
    {t:"Compartilhar o que sei", a:"Sábia"},
    {t:"Ter sempre formatos e caminhos novos", a:"Exploradora"},
    {t:"Ter dinheiro sem me afastar das minhas raízes", a:"Mulher Comum"},
    {t:"Criar experiências que tocam", a:"Amante Externa"}
  ]},
  { q:"Em relação à sua entrega, o que é mais importante pra você?", options:[
    {t:"Ter padrão de referência", a:"Governante"},
    {t:"Ser única", a:"Criadora"},
    {t:"Fazer diferença real na pessoa", a:"Cuidadora"},
    {t:"Abrir caminho pra outras", a:"Rebelde"},
    {t:"Me divertir fazendo", a:"Boba da Corte"},
    {t:"Gerar mudança profunda", a:"Maga"},
    {t:"Ser luz em tempo difícil", a:"Inocente"},
    {t:"Entregar resultado consistente", a:"Heroína"},
    {t:"Ensinar o que aprendi", a:"Sábia"},
    {t:"Estar sempre em movimento", a:"Exploradora"},
    {t:"Ser lembrada pela verdade simples", a:"Mulher Comum"},
    {t:"Ser memorável", a:"Amante Externa"}
  ]},
  { q:"Na hora de se comunicar, o que você mais quer desenvolver agora?", options:[
    {t:"Organização e firmeza", a:"Governante"},
    {t:"Expressão do que é meu", a:"Criadora"},
    {t:"Paciência sem me esgotar", a:"Cuidadora"},
    {t:"Coragem pra falar o que penso", a:"Rebelde"},
    {t:"Soltura e prazer", a:"Boba da Corte"},
    {t:"Profundidade sem travar", a:"Maga"},
    {t:"Confiança", a:"Inocente"},
    {t:"Foco e continuidade", a:"Heroína"},
    {t:"Clareza e simplicidade", a:"Sábia"},
    {t:"Liberdade pra testar", a:"Exploradora"},
    {t:"Constância sem pressão", a:"Mulher Comum"},
    {t:"Presença sem depender de resposta", a:"Amante Externa"}
  ]}
];

// Não pontuam: dizem o que mais pesa na rotina dela hoje (nunca uma lista de recusas).
const NENHUMA = "Nenhuma dessas";
const NENHUM_AINDA = "Nenhum ainda";
const PERGUNTAS_LIMITES = [
  { chave:"divulgacao", multipla:true,
    q:"O que na sua rotina de divulgação mais pesa ou te sobrecarrega hoje?",
    options:["Aparecer em vídeo","Ao vivo","Stories todo dia","Escrever textos longos","Editar vídeo ou fazer arte","Puxar conversa e vender no direct",NENHUMA] },
  { chave:"entrega", multipla:true,
    q:"O que na sua rotina de entrega mais pesa ou te sobrecarrega hoje?",
    options:["Atendimento um a um em volume","Grupo grande","Disponibilidade no WhatsApp o tempo todo","Encontro ao vivo toda semana","Produção que depende só de mim",NENHUMA] },
  { chave:"tempo", multipla:false,
    q:"Quanto tempo por semana você tem de verdade para a sua comunicação?",
    options:["Menos de 2 horas","De 2 a 4 horas","De 5 a 8 horas","Mais de 8 horas"] },
  // Contexto (não pontua e não é lista de recusas): o que ela já tem pode voltar como remodelagem.
  { chave:"ja_tem", multipla:true, etapa:"O que você já construiu",
    q:"Qual destes você já tem ou já vendeu?",
    options:["App ou plataforma própria","Curso gravado","Material escrito (cartilha, e-book)","Sessão estratégica individual pontual","Comunidade ou clube de assinatura","Mentoria de longa duração","Diagnóstico ou análise em documento","Formação em turma","Imersão ou aula ao vivo pontual","Serviço feito para a cliente (execução)","Produto digital de baixo ticket","Produto físico ou kit",NENHUM_AINDA] }
];

// Campo livre, OBRIGATÓRIO (decisão de 14/12: todo campo aberto é obrigatório), com redação positiva (nunca "o que você não faz").
const TEXTO_LIVRE_LIMITES = {
  q:"Com as suas palavras: o que mais pesa na sua rotina de trabalho hoje?",
  opcional:false
};

// As perguntas de Autoral, Ancestral e Afetiva guardam a letra; o banco passa a guardar o nome do tipo
// (decisão de 10/12), para o resultado e o agente lerem sem tabela de tradução.
const TIPOS_INTELIGENCIA = {
  autoral:   { a:"metodo",   b:"combinacao",  c:"formato",     d:"olhar" },
  ancestral: { a:"vivencia", b:"trajetoria",  c:"heranca",     d:"travessia" },
  afetiva:   { a:"acolhimento", b:"intensidade", c:"vibracao", d:"serenidade" }
};
function nomeDoTipo(inteligencia, letra){
  const nome = TIPOS_INTELIGENCIA[inteligencia] && TIPOS_INTELIGENCIA[inteligencia][letra];
  if(!nome) throw new Error(`Tipo desconhecido: ${inteligencia}/${letra}`);
  return nome;
}

function embaralhar(n){
  const ordem = [...Array(n).keys()];
  for(let i = n - 1; i > 0; i--){
    const k = Math.floor(Math.random() * (i + 1));
    [ordem[i], ordem[k]] = [ordem[k], ordem[i]];
  }
  return ordem;
}

function alternarMarcacao(marcadas, opcao){
  if(marcadas.includes(opcao)) return marcadas.filter((m) => m !== opcao);
  if(opcao === NENHUMA || opcao === NENHUM_AINDA) return [opcao];
  return [...marcadas.filter((m) => m !== NENHUMA && m !== NENHUM_AINDA), opcao];
}

// Todo campo aberto é obrigatório (14/12): pede pelo menos 3 palavras de verdade, para o resultado ter o que citar.
const MINIMO_PALAVRAS_TEXTO = 3;
function textoAbertoValido(t){
  const palavras = String(t || "").trim().split(/\s+/).filter((p) => /\p{L}{2,}/u.test(p));
  return palavras.length >= MINIMO_PALAVRAS_TEXTO;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PERGUNTAS_FUNCIONA, PERGUNTAS_MENSAGEM, PERGUNTAS_LIMITES, TEXTO_LIVRE_LIMITES, nomeDoTipo, embaralhar, alternarMarcacao, textoAbertoValido };
}
