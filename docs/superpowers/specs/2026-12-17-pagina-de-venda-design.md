# Página de venda da Assinatura Magnética — desenho

Data: 17/12/2026 · Aprovado na conversa com a Patrícia

## Objetivo

Uma página que vende a Assinatura Magnética (R$47) para quem chega do Instagram e de anúncio pago, ou seja, também para quem nunca ouviu falar da Patrícia. Ela precisa apresentar a Patrícia em poucos segundos, provar a profundidade do produto antes de pedir o dinheiro e levar ao checkout da Kiwify.

## Decisões fechadas

- **Endereço:** a página de venda passa a ser o endereço principal, `assinaturamagnetica.lamirrer.com.br`. O quiz e a Minha área vão para `assinaturamagnetica.lamirrer.com.br/minha-area/`, um endereço limpo, sem ".html" na barra.
- **Construção:** página feita sob medida no mesmo repositório (GitHub Pages), em HTML e CSS próprios, sem construtor de páginas.
- **Botão de compra:** leva ao checkout da Kiwify, `https://pay.kiwify.com.br/fJD50tB` (cartão e Pix).
- **Visual "bem bonito":** é uma página de vitrine, com cuidado editorial, não um formulário. A identidade é a da @paty.lamirrer, a mesma do quiz:
  - cores: `--papel #FBF6EE`, `--creme #F5EBDC`, `--bege #D9C4AC`, `--terracota #A9552F`, `--marrom #572417`, `--ink #3A2A20`, `--rose #D8A39B`, `--rose-claro #F4DDD7`;
  - tipografia: Arsenal (serifada, inclusive em itálico) só em títulos e frases de destaque; Montserrat em todos os parágrafos, com fonte, tamanho e peso iguais; Mrs Saint Delafield só como assinatura manuscrita;
  - sem degradê, sem abas e sem lista lateral;
  - nenhuma preposição ou artigo sozinho no fim de linha (usar `&nbsp;`);
  - texto nunca sobre o rosto nas fotos.
- **Fotos:** a foto 1 (`patricia-foto-web.jpg`, de lado, com o cabelo inteiro) na abertura; a foto 2 (`patricia-foto-bio.jpg`, com a mão na têmpora) em "Quem está por trás". As duas são copiadas de `projetos/mpm-quiz-lamirrer/` para `imagens/`, otimizadas para web.
- **Mockup:** as telas reais da plataforma (quiz, Minha área e construtor), geradas com a prévia (`scripts/previa`) e com dados de exemplo, dentro de molduras de celular e de notebook feitas em CSS. Os prints viram imagens estáticas em `imagens/`.
- **Depoimentos (com nome, autorizados pela Patrícia):**
  1. **Gabi (Gabriela Brito)**, com o print do WhatsApp "Eu vendi uma imersão de 1870…" (`Desktop/Lamirrer/Feed backs alunas/1- VENDA GABI.jpg`).
  2. **Jaque Moraes**, num cartão só com duas falas: o print "Com apenas o primeiro vídeo consegui fechar 3 clientes…" (`WhatsApp Image 2024-02-09 at 22.18.07.jpg`) e a fala do Instagram "O medo de se mostrar para o mundo vem sumindo…".
  3. **Juliana Ribeiro:** "Nenhuma estratégia apresentada é fora da realidade que vivo. […] São poucos profissionais que têm esse olhar neste ramo." (só o texto, sem o print inteiro).
  4. **Eli Santos**, no podcast A Jogada Delas: "A Pat entregava do início ao fim. Ela entregava o alto valor o tempo inteiro."
- **Público:** a página centra e prioriza a vivência das mulheres negras sem fechar a porta às outras ("prioridade a elas, aberto às outras"). Ela não pode ter cara de produto só para mulheres negras.
- **Método fora da vitrine:** nenhum nome de arquétipo, força, MPM, PIFO, 5 Inteligências ou Theta Healing na página. Ela fala da dor e do que só a cliente tem.

## Estrutura (de cima para baixo)

1. **Abertura:** título com a dor e a promessa, uma linha de apoio, o botão "Quero a minha Assinatura, R$47" e a foto 1.
2. **Espelho da dor:** 3 ou 4 frases em que ela se reconhece. Por exemplo: tentou se posicionar e o resultado não tinha a cara dela; fica no cantinho; trava na hora de cobrar; acumula ideias e não sabe por onde começar.
3. **O que você recebe:** o mockup (notebook + celular) e uma lista curta: a leitura só dela (o que brilha, o que pesa e como ajustar o jeito de fazer), 2 formatos de produto com nome para escolher, a direção da comunicação com exemplos de bio e de abertura de post, e o construtor "Monte o seu produto" com a ficha em PDF.
4. **Um pedaço da leitura:** um trecho de uma leitura de exemplo (caso de teste, com dados fictícios), com destaque visual de "papel", para mostrar a profundidade.
5. **Como funciona, em 3 passos:** você compra (cartão ou Pix); responde com calma, no seu tempo; recebe a leitura e monta o seu produto.
6. **Depoimentos:** os 4 cartões descritos acima, com os prints da Gabi e da Jaque como imagem.
7. **Quem está por trás:** a foto 2, a assinatura manuscrita e a história curta: mais de 10 anos em marketing, 8 de consultoria própria, pós em Branding e Comunicação Estratégica, terapeuta holística, professora na ETEC. Sobre a especialização: ela **estuda e se especializa em marketing afrocentrado** e explica **por quê** (o que viveu, quem o mercado deixa de fora). Deixar claro que a **atuação é ampla**: atende empreendedoras de todos os perfis, e esse olhar especializado é o que deixa o trabalho mais preciso para todas.
8. **Oferta final:** R$47, cartão ou Pix, acesso imediato depois da compra, a garantia de 7 dias da Kiwify e o botão.
9. **Perguntas frequentes, em sanfona:** cada pergunta numa linha com uma seta; ao clicar, a resposta abre com animação suave e a seta gira. Usa `<details>`/`<summary>` (funciona sem JavaScript e com teclado). As perguntas: quanto tempo leva; se serve para quem está começando; se precisa saber de tecnologia; como recebo o acesso; e se eu não gostar.
10. **Rodapé:** "Já comprou? Entrar na Minha área" (link para `/minha-area/`), o WhatsApp de suporte (5511991801930) e "Patrícia Lamirrer".

Botões de compra aparecem na abertura, depois de "O que você recebe", depois dos depoimentos e na oferta final. Um link discreto "Já comprei, entrar" fica no topo.

## Mudança de endereço do quiz

- `minha-area/index.html` passa a ser o quiz (hoje é o `index.html` da raiz). Os caminhos de scripts, imagens e motor ficam ajustados para a subpasta.
- O `index.html` da raiz vira a página de venda.
- **Links antigos:**
  - `quiz-pago.html` passa a redirecionar para `/minha-area/`, mantendo `?whatsapp` e o hash do link de nova senha;
  - quem chega na raiz com um hash de login do Supabase (`#access_token`, `type=recovery` ou `type=signup`) é mandado para `/minha-area/` com o mesmo hash, para nenhum link de e-mail antigo quebrar.
- `emailRedirectTo` do cadastro e o `redirectTo` do "esqueci minha senha" apontam para `https://assinaturamagnetica.lamirrer.com.br/minha-area/`.
- **Feito pela Patrícia, com passo a passo:**
  - no Supabase, em Auth > URL Configuration, adicionar `https://assinaturamagnetica.lamirrer.com.br/minha-area/` às Redirect URLs (o Site URL continua o do gerenciador);
  - na Kiwify, trocar a página de obrigado para `https://assinaturamagnetica.lamirrer.com.br/minha-area/`.

## Fora do escopo

- E-mails do login em português (dependem de SMTP próprio pelo Resend, numa sessão separada).
- Pixel do Meta e eventos de conversão (fica para quando a campanha for montada, com a Fortuna).
- Conteúdo de anúncio.

## Como saber que deu certo

- A página abre com o cadeado em `assinaturamagnetica.lamirrer.com.br`, bonita no celular (prioridade) e no computador, e todos os botões levam ao checkout da Kiwify.
- `/minha-area/` abre o quiz com login, e o caminho completo funciona: login, quiz, leitura e construtor.
- `quiz-pago.html`, `?whatsapp=` e os links de nova senha antigos continuam funcionando.
- A sanfona abre e fecha com clique e com teclado.
- Os testes atuais (`node --test tests/*.test.js`) seguem passando.
- Conferência visual em print (celular e computador): nenhuma palavra órfã no fim de linha, nenhum texto sobre rosto e nenhum termo do método.
- A Patrícia aprova o texto antes da montagem e o visual antes de publicar.
