/* =====================================================================
   NEUROMIND ACADEMY — data.js
   Todo o conteúdo pedagógico da plataforma em um único objeto:
   12 módulos, lições completas e banco de questões (120+ no total).
   Os helpers abaixo apenas encurtam a escrita; o objeto final segue
   exatamente a estrutura documentada no projeto.
   ===================================================================== */

/* ---------- Helpers de construção (fábricas de blocos) ---------- */
const T = (content) => ({ type: "text", content });
const H = (variant, content, title) => ({ type: "highlight", variant, content, title: title || "" });
const CODE = (language, code) => ({ type: "code", language, code });
const MQ = (question, options, correct, explanation) => ({ type: "mini-quiz", question, options, correct, explanation });
const INTER = (component, title, data) => ({ type: "interactive", component, title: title || "", data: data || {} });
const L = (id, title, duration, sections) => ({ id, title, duration, xp: 10, content: { sections } });
const Q = (question, options, correct, explanation) => ({ type: "choice", question, options, correct, explanation });
const TF = (question, correct, explanation) => ({ type: "tf", question, options: ["Verdadeiro", "Falso"], correct: correct ? 0 : 1, explanation });
const ORD = (question, items, explanation) => ({ type: "order", question, items, explanation });
const FILL = (question, answer, explanation) => ({ type: "fill", question, answer, explanation });
const MATCH = (question, pairs, explanation) => ({ type: "match", question, pairs, explanation });

/* ---------- Sistema de níveis (XP acumulado) ---------- */
/* Limiares calibrados para a economia real de XP da plataforma:
   completar 100% da trilha com quizzes perfeitos rende ~2.485 XP (Nível 10);
   o Nível 11 exige dedicação extra (retentar quizzes, novos experimentos). */
const LEVELS = [
  { level: 1, xp: 0, title: "Curioso Digital" },
  { level: 2, xp: 100, title: "Aprendiz de Dados" },
  { level: 3, xp: 250, title: "Explorador de Padrões" },
  { level: 4, xp: 450, title: "Domador de Algoritmos" },
  { level: 5, xp: 650, title: "Treinador de Modelos" },
  { level: 6, xp: 900, title: "Engenheiro Neural" },
  { level: 7, xp: 1200, title: "Arquiteto Neural" },
  { level: 8, xp: 1550, title: "Mestre de Redes" },
  { level: 9, xp: 1950, title: "Sábio do Deep Learning" },
  { level: 10, xp: 2400, title: "Lenda da IA" },
  { level: 11, xp: 3000, title: "Mestre Supremo da IA" }
];

/* ---------- Conquistas ---------- */
const ACHIEVEMENTS = [
  { id: "first-step", icon: "🏅", title: "Primeiro Passo", desc: "Complete sua primeira lição" },
  { id: "neuron-on", icon: "🧠", title: "Neurônio Ativado", desc: "Complete o módulo 6 — Redes Neurais" },
  { id: "on-fire", icon: "🔥", title: "Em Chamas", desc: "Alcance um streak de 7 dias" },
  { id: "perfectionist", icon: "💯", title: "Perfeccionista", desc: "Tire 100% em um quiz" },
  { id: "graduated", icon: "🎓", title: "Graduado", desc: "Complete todos os 12 módulos" },
  { id: "mad-scientist", icon: "🧪", title: "Cientista Maluco", desc: "Use o playground 10 vezes" },
  { id: "speed-runner", icon: "⚡", title: "Speed Runner", desc: "Complete um quiz em menos de 2 minutos" },
  { id: "night-owl", icon: "🌙", title: "Coruja", desc: "Estude depois da meia-noite" },
  { id: "early-bird", icon: "☀️", title: "Madrugador", desc: "Estude antes das 7h da manhã" },
  { id: "supreme-master", icon: "🏆", title: "Mestre Supremo", desc: "Atinga o nível máximo (11)" },
  { id: "easter-hunter", icon: "🥚", title: "Caçador de Easter Eggs", desc: "Descubra o código secreto Konami" },
  { id: "marathonist", icon: "🏃", title: "Maratonista", desc: "Acumule 5 horas de estudo" }
];

/* =====================================================================
   MÓDULOS
   ===================================================================== */
const MODULES = [

  /* ---------------- MÓDULO 1 — Fundamentos Absolutos ---------------- */
  {
    id: 1, title: "Fundamentos Absolutos", icon: "🧠",
    description: "O que é IA de verdade (sem hype), sua história e onde ela aparece na sua vida.",
    lessons: [
      L("1.1", "O que é Inteligência Artificial?", "15 min", [
        T("Inteligência Artificial é o campo da ciência da computação que cria sistemas capazes de realizar tarefas que, até recentemente, exigiam inteligência humana: reconhecer rostos, entender linguagem, dirigir, diagnosticar doenças. A definição operacional mais honesta é esta: <strong>IA é software que aprende padrões a partir de dados para tomar decisões ou gerar previsões</strong>."),
        T("Repare que a palavra-chave é <em>aprende</em>. Um programa antigo de xadrez tinha regras escritas à mão por humanos. Um sistema de IA moderno, como o AlphaZero, aprendeu a jogar milhões de partidas contra si mesmo e descobriu estratégias que nenhum humano havia ensinado. A diferença entre \"programação tradicional\" e \"aprendizado de máquina\" é exatamente essa: em vez de escrevermos as regras, escrevemos um algoritmo que <strong>descobre</strong> as regras a partir de exemplos."),
        H("analogy", "Pense assim: programar do jeito tradicional é ensinar uma criança a amarrar o cadarço descrevendo cada movimento dos dedos. Machine Learning é mostrar mil cadarços sendo amarrados e deixar a criança descobrir o padrão sozinha. Nos dois casos ela aprende — mas só o segundo método escala para tarefas que nós nem sabemos descrever, como reconhecer um tumor em uma tomografia.", "Analogia: ensinar a amarrar o cadarço"),
        MQ("Qual é a diferença central entre programação tradicional e aprendizado de máquina?",
          ["Na programação tradicional, um humano escreve regras explícitas; no aprendizado de máquina, o sistema descobre padrões a partir de dados", "Aprendizado de máquina não usa computador", "Programação tradicional é sempre mais rápida", "IA é apenas outra palavra para programação"],
          0, "Exato: no ML, o programador escreve o algoritmo de aprendizagem; as \"regras\" (os parâmetros do modelo) emergem dos dados."),
        T("Um teste clássico de inteligência artificial é o <strong>Teste de Turing</strong> (1950): se um juiz humano conversa com uma máquina por texto e não consegue dizer se está falando com um humano ou com um computador, a máquina \"passou\". Hoje, chatbots modernos passam em versões curtas desse teste com frequência — o que reacende o debate: passar no teste significa que a máquina <em>entende</em>, ou apenas que ela imita muito bem? Essa pergunta filosófica continua aberta, e é ótimo que você a faça desde já."),
        H("tip", "Sempre que ouvir \"a IA fez X sozinha\", pergunte: quais dados ela viu, qual objetivo foi programado e quem definiu esse objetivo? Por trás de toda IA há humanos, dados e escolhas — entender isso separa quem usa IA de quem apenas consome hype.", "Pergunte sempre: quem treinou, com o quê?"),
        H("curiosity", "O termo \"inteligência artificial\" foi cunhado em 1956, na conferência de Dartmouth, por John McCarthy. Na época, os pesquisadores otimistas previam que em 20 anos as máquinas falariam qualquer idioma e venceriam campeões de xadrez. Eles estavam certos — só erraram o prazo por umas três décadas.", "Você sabia?")
      ]),
      L("1.2", "História da IA: de Turing até hoje", "18 min", [
        T("A história da IA é uma montanha-russa de euforia e \"inverno\" — períodos em que o financiamento secava porque as promessas exageradas não se cumpriam. Conhecê-la protege você de duas armadilhas: achar que a IA atual é magia sem precedentes, e achar que ela é só moda passageira."),
        INTER("timeline", "Linha do tempo da IA", { items: [
          { year: "1950", title: "Teste de Turing", text: "Alan Turing publica \"Computing Machinery and Intelligence\" e propõe o jogo da imitação como teste de inteligência de máquinas." },
          { year: "1956", title: "Conferência de Dartmouth", text: "John McCarthy cunha o termo \"Inteligência Artificial\". Nasce oficialmente o campo." },
          { year: "1966", title: "ELIZA", text: "O primeiro chatbot famoso simula um psicoterapeuta reformulando as frases do usuário. As pessoas se apegavam a ele — um prenúncio dos vínculos emocionais com chatbots atuais." },
          { year: "1972–1980", title: "Era dos sistemas especialistas", text: "Programas como o MYCIN diagnosticavam infecções com regras escritas por médicos. Eram úteis, mas quebradiços: qualquer situação fora das regras escritas derrubava o sistema." },
          { year: "1997", title: "Deep Blue vence Kasparov", text: "O supercomputador da IBM vence o campeão mundial de xadrez explorando milhões de posições por segundo." },
          { year: "2012", title: "AlexNet revoluciona a visão", text: "Uma rede neural profunda vence o ImageNet com folga histórica e inaugura a era do deep learning." },
          { year: "2016", title: "AlphaGo vence no Go", text: "O AlphaGo da DeepMind vence Lee Sedol em um jogo considerado impossível para máquinas pela intuição necessária — e um de seus movimentos foi descrito como \"criativo\"." },
          { year: "2017", title: "\"Attention Is All You Need\"", text: "Pesquisadores do Google apresentam a arquitetura Transformer, base de praticamente todo modelo de linguagem moderno." },
          { year: "2020", title: "GPT-3", text: "Com 175 bilhões de parâmetros, o GPT-3 mostra que basta prever a próxima palavra em larga escala para emergirem habilidades surpreendentes de linguagem." },
          { year: "2022", title: "ChatGPT populariza os LLMs", text: "Em dois meses, o ChatGPT atinge 100 milhões de usuários — a adoção mais rápida da história da tecnologia. A IA entra no cotidiano de todos." }
        ]}),
        T("Note o padrão: cada salto real veio da combinação de <strong>três ingredientes</strong> — dados em escala, poder computacional e algoritmos melhores. Quando um dos três travava, vinha o inverno. Quando os três destravavam juntos (como em 2012), a história andava depressa. Guarde essa fórmula: ela explica o presente e ajuda a prever o futuro."),
        MQ("O que causou os chamados \"invernos da IA\"?",
          ["Falta de interesse por computadores", "Promessas exageradas seguidas de resultados fracos, que secaram o investimento", "Proibição legal da pesquisa", "O fim da internet"],
          1, "Correto. O ciclo hype → frustração → corte de verba se repetiu. É por isso que hoje se fala tanto em expectativas realistas."),
        H("warning", "Desconfie de prazos mirabolantes vindos de qualquer lado — tanto dos que prometem AGI ano que vem quanto dos que dizem que \"a IA é só uma bolha\". A história mostra: a tecnologia avança de verdade, mas raramente no ritmo dos press-releases.", "Olho no pêndulo do hype")
      ]),
      L("1.3", "Tipos de IA: ANI, AGI e ASI", "12 min", [
        T("Nem toda IA é igual. Pesquisadores classificam os sistemas por <em>alcance</em>: <strong>ANI</strong> (Inteligência Artificial Estreita, do inglês Narrow AI) resolve uma tarefa ou um domínio específico — é tudo o que existe hoje no mundo real. O tradutor do seu celular, o recomendador da rede social e o ChatGPT são ANI, por mais impressionantes que pareçam."),
        T("<strong>AGI</strong> (Inteligência Artificial Geral) seria uma máquina capaz de aprender <em>qualquer</em> tarefa cognitiva humana com a mesma flexibilidade que nós: aprender uma língua nova só com exemplos do dia a dia, transferir conhecimento de um domínio para outro sem reprogramação. Ninguém sabe dizer se — ou quando — teremos isso; há estimativas que vão de \"nunca\" a \"em poucos anos\"."),
        T("<strong>ASI</strong> (Superinteligência Artificial) seria uma IA muito superior à humana em praticamente tudo. É território de artigos de filosofia e ficção científica: não há consenso sequer sobre se o conceito é coerente. O que existe hoje, em produção, em bilhões de dispositivos, é exclusivamente ANI."),
        MQ("Um modelo que gera imagens a partir de texto, mas não sabe cozinhar, dirigir ou aprender matemática sozinho, é classificado como:",
          ["ASI", "AGI", "ANI (IA Estreita)", "Consciência artificial"],
          2, "Isso mesmo: ele é excelente em um domínio específico e incapaz fora dele — a assinatura da IA Estreita."),
        H("tip", "Quando um título de notícia diz \"IA aprende a…\", traduza mentalmente para \"a IA Estreita X aprendeu a fazer Y com dados Z\". Essa tradução simples elimina 90% do hype automaticamente.", "Traduza o hype")
      ]),
      L("1.4", "IA vs Machine Learning vs Deep Learning", "16 min", [
        T("As três siglas vivem misturadas, mas formam círculos concêntricos. <strong>IA</strong> é o guarda-chuva: qualquer técnica que faça um computador parecer inteligente. Dentro dela mora o <strong>Machine Learning</strong>, em que o sistema aprende padrões de dados em vez de seguir regras escritas. E dentro do ML mora o <strong>Deep Learning</strong>, que usa redes neurais com muitas camadas para aprender representações complexas automaticamente."),
        INTER("diagram", "Os três círculos", { items: [
          { title: "Inteligência Artificial", text: "O campo inteiro: sistemas que percebem, raciocinam ou agem de forma que parece inteligente. Inclui abordagens antigas baseadas em regras escritas à mão." },
          { title: "Machine Learning", text: "Um subconjunto da IA: algoritmos que melhoram com a experiência (dados). Ex.: regressão, árvores de decisão, SVM, KNN — você vai estudá-los no Módulo 5." },
          { title: "Deep Learning", text: "Um subconjunto do ML: redes neurais profundas que aprendem suas próprias representações (de pixels a conceitos). É a base de visão computacional, NLP moderno e IA generativa." }
        ]}),
        T("Um exemplo para fixar: um <strong>filtro de spam</strong> de 2005 era ML clássico (contava palavras suspeitas). Um <strong>robô aspirador</strong> dos anos 90 era IA baseada em regras, sem aprender nada. O <strong>ChatGPT</strong> é deep learning dentro de ML dentro de IA. Pergunte sempre \"em qual camada está?\" e a conversa fica 10x mais clara."),
        MQ("Uma árvore de decisão que aprende a aprovar empréstimos a partir de dados históricos é:",
          ["Deep Learning", "IA baseada apenas em regras manuais", "Nenhuma das alternativas", "Machine Learning (sem ser deep learning)"],
          3, "Perfeito: árvore de decisão é ML clássico — aprende dos dados, mas não é uma rede neural profunda."),
        CODE("python", "# O espectro completo, em código:\n# IA (regras manuais)\nimportant = horario_comercial() and not sabado()\n\n# Machine Learning (aprende dos dados)\nmodelo = ArvoreDeDecisao().fit(dados_clientes, aprovou)\n\n# Deep Learning (rede neural profunda)\nmodelo = RedeNeural(camadas=[512, 256, 128]).fit(imagens, rotulos)")
      ]),
      L("1.5", "Onde a IA está no seu dia a dia", "10 min", [
        T("Você provavelmente já usou IA dezenas de vezes hoje antes do café da manhã. O desbloqueio facial do celular é visão computacional. A ordem das fotos na galeria é classificação. O corretor do teclado prevê sua próxima palavra. A música que o streaming sugeriu foi escolhida por um sistema de recomendação treinado no seu histórico."),
        T("No trânsito, os semáforos inteligentes ajustam o tempo conforme o fluxo detectado por câmeras. No banco, o sistema de IA decide em milissegundos se uma compra no cartão é fraude. Na saúde, algoritmos leem exames com precisão comparável à de especialistas em tarefas específicas. Na agricultura, drones contam plantas e detectam pragas por imagem."),
        H("curiosity", "Estudos do setor estimam que um usuário típico de smartphone interage com sistemas de IA mais de 100 vezes por dia — a maioria sem perceber. A IA mais bem-sucedida é a invisível: aquela que simplesmente funciona.", "IA invisível"),
        MQ("Qual destas é uma aplicação de IA que funciona de forma invisível no dia a dia?",
          ["O ChatGPT respondendo perguntas", "O sistema antifraude bloqueando uma compra no cartão", "Um curso de IA", "Um livro sobre robôs"],
          1, "Isso: o antifraude decide em milissegundos, sem você perceber — IA clássica embarcada em bilhões de transações.")
      ]),
      L("1.6", "Mitos e verdades sobre IA", "14 min", [
        T("Vamos separar fato de ficção, porque decisões de carreira exigem clareza. <strong>MITO:</strong> \"A IA vai ficar desempregada daqui a 5 anos para sempre.\" A verdade é mais sutil: tarefas serão automatizadas, profissões serão transformadas e novas surgirão (como aconteceu com a eletricidade e os computadores). O risco real é de <em>despreparo</em>, não de extinção humana do trabalho."),
        T("<strong>MITO:</strong> \"A IA entende o mundo como a gente.\" Os modelos atuais manipulam padrões estatísticos de símbolos — são extraordinariamente úteis, mas não têm corpo, experiência vivida nem compreensão no sentido humano. <strong>MITO:</strong> \"IA é só matemática, não preciso de Python.\" Na prática, Python é a língua franca do campo, e você vai dominar o essencial no Módulo 3."),
        H("warning", "<strong>VERDADE:</strong> viés nos dados vira viés no sistema. Se os dados históricos refletem discriminação, o modelo aprende a discriminar — e a reproduzir isso em escala. Entender dados é entender ética aplicada. Voltaremos a isso no Módulo 12.", "O mito mais perigoso"),
        MQ("\"Os modelos de IA atuais entendem o mundo exatamente como humanos.\" Essa afirmação é:",
          ["Verdadeira", "Falsa — eles manipulam padrões estatísticos, sem experiência vivida nem compreensão humana", "Verdadeira apenas em inglês", "Impossível de saber"],
          1, "Correto. São ferramentas poderosíssimas de padrão estatístico — e é justamente por isso que funcionam tão bem no que fazem.")
      ])
    ],
    quiz: [
      Q("O que melhor define Inteligência Artificial?", ["Programas que imitam voz humana com efeitos sonoros", "Sistemas que aprendem padrões a partir de dados para classificar, prever ou gerar", "Computadores mais rápidos que os atuais", "Robôs com corpo humanoide"], 1, "A essência da IA moderna é aprender padrões de dados — o resto é consequência."),
      TF("O Teste de Turing avalia se uma máquina pode convencer um juiz humano de que está conversando com um humano.", true, "Exato: foi proposto por Alan Turing em 1950 como critério operacional de inteligência."),
      Q("Qual combinação melhor explica os grandes saltos recentes da IA?", ["Mais publicidade e marketing", "Dados em escala + poder computacional + algoritmos melhores", "Computadores menores", "Menos regulamentação"], 1, "Os três ingredientes juntos destravaram 2012 e 2022."),
      ORD("Ordene os marcos da história da IA do mais antigo ao mais recente:", ["Teste de Turing (1950)", "Conferência de Dartmouth (1956)", "Deep Blue vence Kasparov (1997)", "AlexNet revoluciona o deep learning (2012)", "ChatGPT atinge 100 milhões de usuários (2022)"], "A ordem histórica correta é essa — repare que o campo nasceu em 1956 e só explodiu décadas depois."),
      FILL("O teste proposto por Alan Turing em 1950, também chamado de \"jogo da imitação\", mede se uma máquina consegue enganar um juiz humano na conversa. Complete: Teste de ______", "Turing", "Alan Turing publicou o artigo em 1950 na revista Mind."),
      Q("Um sistema que apenas traduz textos, sem qualquer outra habilidade, é classificado como:", ["ASI", "AGI", "ANI (IA Estreita)", "Consciência sintética"], 2, "Excelente em um domínio e incapaz fora dele: a assinatura da IA Estreita."),
      Q("Qual item está dentro de Machine Learning, mas NÃO é Deep Learning?", ["Rede neural convolucional", "Árvore de decisão", "Transformer", "Rede generativa adversarial"], 1, "Árvore de decisão é ML clássico; as demais são redes neurais profundas."),
      MATCH("Associe cada termo à sua definição:", [["ANI", "IA especializada em uma tarefa/domínio"], ["AGI", "IA com flexibilidade cognitiva comparável à humana"], ["ASI", "Superinteligência hipotética além da humana"], ["Deep Learning", "ML com redes neurais de muitas camadas"]], "É a taxonomia padrão usada no campo."),
      TF("A AGI (Inteligência Artificial Geral) já está em produção em larga escala.", false, "Falso: tudo o que existe hoje em produção é IA Estreita (ANI)."),
      Q("O maior risco prático do viés em IA é:", ["O computador ficar lento", "Dados enviesados gerarem decisões discriminatórias em escala", "Falta de energia elétrica", "Erros de ortografia nos chatbots"], 1, "Viés nos dados vira viés no sistema — decisões injustas automatizadas.")
    ]
  },

  /* ---------------- MÓDULO 2 — Matemática Essencial ---------------- */
  {
    id: 2, title: "Matemática Essencial para IA", icon: "📐",
    description: "Vetores, gradientes e probabilidade — o mínimo necessário, com intuição visual.",
    lessons: [
      L("2.1", "Vetores e matrizes: os tijolos da IA", "16 min", [
        T("Tudo em IA vira número. Uma foto é uma matriz de pixels. Uma frase é um vetor de embeddings. Os pesos de uma rede neural são matrizes gigantes sendo multiplicadas sem parar. Por isso começamos pelo básico: um <strong>vetor</strong> é uma lista ordenada de números — pense nele como uma flecha que aponta para um lugar em um espaço de dimensões."),
        T("Uma imagem em escala de cinza de 100×100 pixels é uma matriz 100×100. A regra de ouro das matrizes: para multiplicar A (m×n) por B (n×p), o número de colunas de A precisa igualar o de linhas de B, e o resultado é m×p. Cada elemento do resultado é o <em>produto escalar</em>: soma dos produtos elemento a elemento entre uma linha de A e uma coluna de B."),
        INTER("matrix", "Multiplicação de matrizes, passo a passo", { a: [[1,2],[3,4]], b: [[5,6],[7,8]] }),
        H("tip", "Não decore fórmulas: visualize. Um vetor [3, 4] é uma flecha que anda 3 para a direita e 4 para cima — seu comprimento é 5 (Pitágoras!). Em IA, frases viram flechas em espaços de 768 dimensões, e palavras parecidas viram flechas apontando para direções parecidas. É assim que a máquina \"sabe\" que <em>rei</em> está perto de <em>rainha</em>.", "Enxergue a flecha"),
        MQ("Uma matriz A tem dimensões 3×4 e B tem dimensões 4×2. O resultado de A×B tem dimensões:",
          ["4×3", "3×2", "3×4", "6×6"], 1, "Linhas de A × colunas de B = 3×2. A dimensão interna (4) some no produto.")
      ]),
      L("2.2", "Derivadas e gradientes: qual direção descer?", "18 min", [
        T("Treinar um modelo é encontrar os valores de pesos que minimizam o erro. Para isso, precisamos saber: \"se eu aumentar um pouquinho este peso, o erro sobe ou desce — e quanto?\" A resposta é a <strong>derivada</strong>: a inclinação da curva naquele ponto. Em várias dimensões, o conjunto de derivadas forma o <strong>gradiente</strong>, um vetor que aponta para a direção de <em>maior crescimento</em> do erro."),
        T("O truque do aprendizado é simples: para diminuir o erro, ande na direção <strong>oposta</strong> ao gradiente, em passinhos. É o <em>gradient descent</em> (descida do gradiente), que você vai ver animado no playground. A analogia clássica: imagine-se no topo de uma montanha, com neblina total, apenas sentindo a inclinação sob os pés. Você desce tateando, passo a passo, até o vale."),
        H("analogy", "Descida do gradiente = descer montanha de olhos vendados: você só sente a inclinação local. Não precisa enxergar o vale inteiro — basta repetir muitas vezes: sentir a inclinação, dar um passo na direção da descida. Com milhares de passos, você chega lá.", "Analogia da montanha"),
        CODE("python", "import numpy as np\n\n# Função de custo simples: erro = (w - 3)^2\n# Derivada em relação a w: 2*(w - 3)\nw = 0.0\ntaxa = 0.1\nfor passo in range(20):\n    gradiente = 2 * (w - 3)   # inclinação atual\n    w = w - taxa * gradiente  # anda na direção OPOSTA ao gradiente\n    print(passo, round(w, 3), round((w-3)**2, 4))"),
        MQ("Se o gradiente em um ponto aponta para a esquerda e para cima, para diminuir a função devemos andar:",
          ["Para a esquerda e para cima", "Para a direita e para baixo", "Parados", "Para onde o vento soprar"], 1, "O gradiente aponta para o maior crescimento; descemos na direção oposta a ele.")
      ]),
      L("2.3", "Probabilidade: a língua da incerteza", "14 min", [
        T("Modelos de IA raramente têm certeza — eles trabalham com <strong>probabilidades</strong>: \"87% de chance de ser spam\", \"próxima palavra mais provável: 'o' com 42%\". A probabilidade condicional é a estrela: P(A|B) é a chance de A acontecer sabendo que B aconteceu. É o coração dos classificadores bayesianos e dos modelos de linguagem."),
        T("O <strong>Teorema de Bayes</strong> permite inverter a informação: P(classe|evidência) = P(evidência|classe) × P(classe) / P(evidência). Na prática: se um exame tem 99% de precisão, mas a doença é raríssima, um resultado positivo ainda pode ser mais provavelmente um falso alarme. Esse raciocínio salvou diagnósticos médicos inteiros — e aparece em filtros de spam, buscadores e LLMs."),
        H("warning", "A falácia da taxa-base: ignorar quão raro um evento é na população. Um teste \u201csuper preciso\u201d para uma doença de 1 em 100.000 gera mais falsos positivos que verdadeiros. Em IA, sempre pergunte: qual é a proporção real das classes nos dados?", "Cuidado com a taxa-base"),
        MQ("Um filtro de spam diz \u201c91% de probabilidade de spam\u201d. Isso significa que:",
          ["A mensagem certamente é spam", "De todas as mensagens com esse perfil, cerca de 91% são spam", "A mensagem tem 91 palavras", "O remetente é 91% confiável"], 1, "Probabilidades de modelos são frequências estimadas sobre casos parecidos — não certezas individuais.")
      ]),
      L("2.4", "Funções de perda: medir o erro para corrigi-lo", "13 min", [
        T("A <strong>função de perda</strong> (loss) transforma \u201cerro\u201d em um único número que o modelo pode tentar diminuir. Para regressão, a mais comum é o <strong>erro quadrático médio</strong>: eleva cada erro ao quadrado (punindo erros grandes com mais força) e tira a média. Para classificação, usa-se a <strong>entropia cruzada</strong>, que pune com mais força quem erra \u201cconfiante\u201d."),
        INTER("loss-curves", "Formas de funções de custo", { curves: ["erro quadrático (parábola)", "cruzada (classificação)", "absoluta (em V)"] }),
        H("tip", "A escolha da função de perda é uma decisão de design: ela diz ao modelo \u201co que conta como erro grave\u201d. Se você pune mais erros em uma classe rara, o modelo aprende a respeitá-la. Perda não é só matemática — é política traduzida em números.", "Perda = valores"),
        MQ("Por que o erro quadrático eleva os erros ao quadrado?", ["Para gastar mais memória", "Para punir erros grandes desproporcionalmente e permitir derivadas suaves", "Por tradição sem motivo", "Para deixar o número negativo"], 1, "O quadrado amplifica erros grandes e rende uma curva diferenciável em toda parte.")
      ]),
      L("2.5", "Intuição, não decoreba: como usar a matemática", "10 min", [
        T("Você não precisa de um doutorado para construir IA — precisa de <strong>intuição visual</strong> dos quatro conceitos: vetores como flechas, gradiente como bússola da descida, probabilidade como frequência de longo prazo e perda como termômetro do erro. Com isso, cada algoritmo novo vira \u201coh, então é só isso\u201d."),
        H("tip", "Regra prática de estudo: para cada conceito, saiba (1) desenhar, (2) explicar para uma criança de 10 anos e (3) ver um exemplo em Python. Se você consegue os três, domina o conceito para usá-lo em IA.", "O teste dos três"),
        MQ("Qual é a melhor forma de aprender a matemática da IA para uso prático?", ["Decorar demonstrações formais", "Construir intuição visual + exemplos em código", "Ignorar matemática completamente", "Aprender apenas cálculo integral"], 1, "Desenhar, explicar e codificar: esse trio fixa o conceito para a prática.")
      ])
    ],
    quiz: [
      Q("Uma frase representada como vetor de 768 números em um modelo de linguagem é um exemplo de:", ["Escalar", "Matriz identidade", "Embedding (vetor de representação)", "Tensor esparso binário"], 2, "Embeddings são vetores densos que posicionam significado no espaço."),
      Q("O gradiente de uma função aponta para:", ["A direção de maior crescimento da função", "O mínimo global", "O ponto mais distante da origem", "A média dos dados"], 0, "Gradiente = direção de subida mais íngreme; descemos no sentido oposto."),
      ORD("Ordene os passos do gradient descent:", ["Estar em um ponto inicial", "Calcular o gradiente naquele ponto", "Dar um passo na direção oposta ao gradiente", "Repetir até atingir o vale"], "É o algoritmo que treina praticamente toda rede neural."),
      FILL("A função que mede o erro do modelo e que o treinamento tenta minimizar chama-se função de ______", "perda", "Loss/perda: MSE para regressão, entropia cruzada para classificação."),
      TF("A probabilidade condicional P(A|B) lê-se: chance de A dado que B ocorreu.", true, "Correto — é a base do raciocínio bayesiano."),
      Q("O Teorema de Bayes é útil em IA porque permite:", ["Evitar usar dados", "Calcular P(classe|evidência) a partir de P(evidência|classe)", "Aumentar a velocidade do disco", "Treinar sem exemplos"], 1, "Ele inverte a condicional — coração dos classificadores."),
      Q("Uma matriz 2×3 multiplicada por uma matriz 3×5 resulta em uma matriz:", ["3×3", "2×5", "5×2", "Impossível multiplicar"], 1, "Linhas da primeira × colunas da segunda = 2×5."),
      MATCH("Associe conceito à ideia intuitiva:", [["Vetor", "Uma flecha em um espaço de dimensões"], ["Gradiente", "Bússola da direção de maior subida"], ["Função de perda", "Termômetro do erro do modelo"], ["Probabilidade condicional", "Chance de A sabendo de B"]], "Quatro intuições que sustentam toda a IA."),
      TF("Na descida do gradiente, uma taxa de aprendizado grande demais pode fazer o modelo divergir.", true, "Passos gigantes ultrapassam o vale e explodem o erro — você verá no playground."),
      Q("Por que modelos de linguagem falam em probabilidades?", ["Por formalismo", "Porque preveem a próxima palavra distribuindo chances entre candidatos", "Para confundir o usuário", "Porque a internet é probabilística"], 1, "Cada token é sorteado de uma distribuição — temperatura controla a criatividade.")
    ]
  },

  /* ---------------- MÓDULO 3 — Python para IA ---------------- */
  {
    id: 3, title: "Python para IA — Crash Course", icon: "🐍",
    description: "A sintaxe essencial e as bibliotecas que todo profissional de IA usa diariamente.",
    lessons: [
      L("3.1", "Python essencial em 20 minutos", "20 min", [
        T("Python virou a língua franca da IA por um motivo simples: ele lê como inglês e tem uma biblioteca para cada problema. Você só precisa de quatro pilares: <strong>variáveis e tipos</strong> (sem declarar tipos), <strong>listas e dicionários</strong>, <strong>laços</strong> (for/while) e <strong>funções</strong> (def). Com isso, você já lê 80% do código de IA por aí."),
        CODE("python", "# Variáveis não precisam de tipo declarado\nidade = 25\nnome = \"Ada\"\nesta_aprovado = True\n\n# Listas (ordenadas) e dicionários (chave -> valor)\nscores = [0.91, 0.87, 0.95]\naluno = {\"nome\": nome, \"idade\": idade}\n\n# Laço e função\ndef media(valores):\n    return sum(valores) / len(valores)\n\nfor s in scores:\n    print(s)\nprint(\"Média:\", media(scores))"),
        H("tip", "A indentação faz parte da língua: o bloco de um <code>for</code> ou <code>def</code> é definido pelos espaços à frente. Quatro espaços por nível é a convenção universal. Se o Python reclamar de indentação, ele está certo — releia com calma.", "Indentação é sintaxe"),
        MQ("Em Python, o que define o bloco de código dentro de um <code>for</code>?", ["Chaves { }", "Parênteses ( )", "A indentação (espaços à frente da linha)", "Ponto e vírgula"], 2, "Python usa indentação como sintaxe — é o que o torna tão legível.")
      ]),
      L("3.2", "NumPy: matemática vetorizada rápida", "16 min", [
        T("Um laço Python sobre 10 milhões de números é lento. O <strong>NumPy</strong> resolve operando em <em>arrays</em> inteiros de uma vez (vetorização), usando código compilado em C por baixo dos panos. É por isso que praticamente todo framework de IA — TensorFlow, PyTorch — fala a língua do NumPy por dentro."),
        CODE("python", "import numpy as np\n\nvetor = np.array([1, 2, 3, 4])\nmatriz = np.array([[1, 2], [3, 4]])\n\nprint(vetor * 2)        # [2 4 6 8] — sem laço!\nprint(matriz @ vetor[:2])  # multiplicação de matrizes\nprint(vetor.mean())     # média\nprint(vetor.shape)      # (4,) — o formato do array"),
        H("warning", "O símbolo <code>@</code> é a multiplicação de matrizes em Python moderno. Erro clássico de iniciante: multiplicar arrays com <code>*</code> esperando produto matricial — <code>*</code> é elemento a elemento!", "* vs @"),
        MQ("Por que o NumPy é muito mais rápido que laços Python puros?", ["Porque usa menos memória apenas", "Porque processa arrays inteiros em código compilado (vetorização)", "Porque roda na nuvem", "Porque oculta os erros"], 1, "Vetorização: uma operação C sobre o array todo, em vez de milhões de passos Python.")
      ]),
      L("3.3", "Pandas: tabelas que contam histórias", "16 min", [
        T("Dados reais vêm em tabelas — CSVs, planilhas, bancos de dados. O <strong>Pandas</strong> transforma tabelas em <em>DataFrames</em>: planilhas com poder de programação. Filtrar linhas, agrupar por categoria, detectar valores faltantes — tudo em uma linha. No mundo real, você passa mais tempo no Pandas do que no modelo."),
        CODE("python", "import pandas as pd\n\ndf = pd.read_csv(\"clientes.csv\")\n\nprint(df.head())                 # primeiras 5 linhas\nprint(df.shape)                  # (linhas, colunas)\nprint(df.isna().sum())           # valores faltantes por coluna\n\nativos = df[df[\"status\"] == \"ativo\"]          # filtro booleano\nmedia_por_cidade = ativos.groupby(\"cidade\")[\"compras\"].mean()\nprint(media_por_cidade)"),
        H("tip", "Antes de qualquer modelo: <code>head()</code>, <code>shape</code>, <code>isna().sum()</code>, <code>describe()</code>. Esse quarteto revela 90% dos problemas de um dataset (faltantes, tipos errados, outliers absurdos) em 30 segundos.", "O quarteto sagrado"),
        MQ("Para descobrir quantos valores faltantes há em cada coluna de um DataFrame, o caminho é:", ["df.cabeca()", "df.isna().sum()", "df.apagar()", "np.sort(df)"], 1, "isna() marca os faltantes; sum() conta True por coluna.")
      ]),
      L("3.4", "Visualizando dados com Matplotlib", "14 min", [
        T("Um gráfico certo revela o que mil linhas de tabela escondem: distribuições bimodais, outliers, tendências. O <strong>Matplotlib</strong> cria histogramas, dispersões e linhas. A regra de ouro da visualização exploratória: <strong>plote antes de modelar</strong>. Quase todo vazamento de dados e toda classe desbalanceada aparecem primeiro no olhar."),
        CODE("python", "import matplotlib.pyplot as plt\n\nplt.hist(precos, bins=30)         # distribuição dos preços\nplt.xlabel(\"Preço (R$)\")\nplt.ylabel(\"Frequência\")\nplt.title(\"Distribuição de preços\")\nplt.show()\n\nplt.scatter(idade, compras)       # relação entre variáveis\nplt.show()"),
        H("warning", "Eixo truncado e bins mal escolhidos mentem bonito. Sempre comece os eixos a partir do zero em barras e olhe a distribuição com mais de uma granularidade de bins antes de concluir qualquer coisa.", "Gráficos também mentem"),
        MQ("Qual é o primeiro passo recomendado ao receber um dataset novo?", ["Treinar um modelo gigante", "Explorar e visualizar os dados (distribuições, faltantes, outliers)", "Publicar os resultados", "Normalizar tudo cegamente"], 1, "Exploração visual pega problemas que nenhum modelo conserta depois.")
      ]),
      L("3.5", "Jupyter Notebooks e mini-projeto", "15 min", [
        T("O <strong>Jupyter Notebook</strong> intercala texto, código e gráficos em um documento executável — o formato-padrão de experimentação em IA. Você roda células uma a uma, inspeciona resultados intermediários e conta a história da análise no caminho. É onde cientistas de dados vivem."),
        H("tip", "Bons notebooks têm estrutura de narrativa: pergunta → exploração → hipótese → modelo → conclusão. Um notebook sem texto é um código sem mapa: ninguém (nem você, daqui a três meses) vai entender.", "Notebook é narrativa"),
        CODE("python", "# Mini-projeto guiado: prever vendas pela temperatura\nimport numpy as np\n\ntemp = np.array([10, 15, 20, 25, 30])      # °C\nvendas = np.array([50, 65, 80, 95, 110])   # sorvetes/dia\n\n# Ajuste manual inspirado em regressão linear:\n# vendas ≈ 5 * temperatura  (olhe os dados e veja!)\nprevisao = 5 * 22\nprint(\"Em 22°C, esperamos ~\", previsao, \"sorvetes.\")"),
        MQ("Qual é a grande vantagem do Jupyter em relação a um script .py puro na exploração?", ["Roda mais rápido sempre", "Permite executar células incrementalmente e misturar texto, código e gráficos", "Dispensa instalar Python", "Escreve o modelo sozinho"], 1, "Interatividade e narrativa visual — por isso dominou a ciência de dados.")
      ])
    ],
    quiz: [
      Q("O que é um DataFrame do Pandas?", ["Uma estrutura de custos de rede neural", "Uma tabela com linhas e colunas manipulável por código", "Um tipo de loss function", "Um formato de imagem"], 1, "É a planilha programável do cientista de dados."),
      FILL("Complete: em Python, import numpy as ___ é o apelido universal para o módulo.", "np", "import numpy as np — você verá isso em 100% dos códigos de IA."),
      TF("Em Python, índices de listas começam em 0.", true, "Sim: lista[0] é o primeiro elemento — pegadinha clássica de quem vem de outras linguagens."),
      Q("Qual operação do NumPy multiplica matrizes de verdade?", ["*", "@", "x", "**"], 1, "O @ é o operador de multiplicação matricial; * é elemento a elemento."),
      ORD("Ordene o fluxo típico de um notebook de análise:", ["Carregar os dados", "Inspecionar (head, shape, faltantes)", "Explorar com gráficos", "Modelar e concluir"], "Explorar antes de modelar — sempre."),
      MATCH("Associe biblioteca à função:", [["NumPy", "Arrays numéricos vetorizados"], ["Pandas", "DataFrames e tabelas"], ["Matplotlib", "Gráficos e visualizações"], ["Jupyter", "Notebooks interativos"]], "O quarteto essencial do ecossistema Python de dados."),
      Q("df.isna().sum() serve para:", ["Apagar linhas", "Contar valores faltantes por coluna", "Somar o DataFrame inteiro", "Ordenar o índice"], 1, "Diagnóstico número 1 de qualquer dataset."),
      FILL("Para traçar um histograma com Matplotlib, usamos plt.____(dados, bins=30)", "hist", "plt.hist() plota a distribuição em barras."),
      TF("Um laço Python puro sobre milhões de elementos costuma ser mais lento que a versão vetorizada do NumPy.", true, "Vetorização em C vence laços interpretados com folga."),
      Q("Por que identificações visuais (gráficos) importam antes do modelo?", ["Para deixar o relatório bonito", "Porque revelam vazamentos, outliers e desbalanceamento invisíveis em tabelas", "Para economizar Python", "Não importam"], 1, "O olhar pega problemas que o modelo apenas perpetua.")
    ]
  },

  /* ---------------- MÓDULO 4 — Machine Learning Fundamentos ---------------- */
  {
    id: 4, title: "Machine Learning — Fundamentos", icon: "🤖",
    description: "Os conceitos que sustentam tudo: supervisão, dados, overfitting e métricas.",
    lessons: [
      L("4.1", "O que é aprendizado de máquina?", "15 min", [
        T("Machine Learning é a disciplina que formaliza a frase \"aprender com exemplos\". Formalmente: dado um conjunto de exemplos (dados), um algoritmo constrói um <strong>modelo</strong> — uma função que mapeia entradas para saídas — sem que ninguém tenha escrito essa função à mão. A qualidade do aprendizado depende dos dados, da representação e do algoritmo."),
        T("Pense no filtro de spam: em vez de escrevermos uma lista infinita de palavras suspeitas, mostramos milhares de e-mails rotulados (spam/não spam) e o algoritmo descobre sozinho que \"ganhe dinheiro rápido\" pesa mais para spam. Se amanhã os spams mudarem de estilo, basta re-treinar com dados novos. Essa adaptabilidade é a assinatura do ML."),
        H("analogy", "Treinar um modelo é como ensinar um estagiário com um manual de exemplos resolvidos: você não descreve cada decisão, mostra centenas de casos com o gabarito e confere o desempenho em casos novos. Se ele acerta nos casos novos, aprendeu de verdade.", "O estagiário e o gabarito"),
        MQ("A essência do ML é:", ["Escrever regras cada vez mais longas", "Construir uma função a partir de exemplos, sem escrevê-la à mão", "Comprar mais computadores", "Evitar dados rotulados"], 1, "O programa escreve o algoritmo; os dados escrevem a função.")
      ]),
      L("4.2", "Supervisionado, não-supervisionado e por reforço", "17 min", [
        T("Há três grandes famílias. No <strong>supervisionado</strong>, os dados vêm com rótulos (a resposta certa) e aprendemos a prevê-los: classificação (spam ou não) e regressão (preço). No <strong>não-supervisionado</strong>, não há gabarito: buscamos estrutura escondida, como agrupar clientes ou reduzir dimensões. No <strong>aprendizado por reforço</strong>, um agente age no ambiente e recebe recompensas — foi assim que o AlphaZero aprendeu Go jogando contra si mesmo."),
        INTER("diagram", "As três famílias do aprendizado", { items: [
          { title: "Supervisionado", text: "Dados COM gabarito. Classificação (categorias) e regressão (números). Ex.: spam/não-spam, preço de imóvel. É a maioria das aplicações comerciais." },
          { title: "Não-supervisionado", text: "Dados SEM gabarito. Procurar agrupamentos e padrões: segmentar clientes, detectar anomalias, comprimir dimensões (PCA)." },
          { title: "Por reforço", text: "Aprender agindo: agente + ambiente + recompensa. Ex.: AlphaZero, robôs, recomendadores que exploram e exploram (explore/exploit)." }
        ]}),
        H("tip", "Heurística rápida: tem coluna-resposta nos dados? Supervisionado. Não tem, mas quer grupos ou padrões? Não-supervisionado. As decisões afetam o ambiente que responde? Reforço.", "Qual família é a sua?"),
        MQ("Agrupar clientes por comportamento de compra, sem nenhuma etiqueta prévia, é tarefa de aprendizado:", ["Supervisionado", "Não-supervisionado", "Por reforço", "Profundo obrigatório"], 1, "Sem gabarito e com busca de estrutura: não-supervisionado clássico.")
      ]),
      L("4.3", "Features, labels e datasets", "14 min", [
        T("Em ML supervisionado, cada linha do dataset tem <strong>features</strong> (as entradas: idade, renda, número de cliques) e um <strong>label</strong> (a resposta: comprou/não comprou). O modelo aprende uma função features → label. Features ruins derrubam modelos bons: lixo entra, lixo sai — e modelo sofisticado só decora o lixo com mais elegância."),
        CODE("python", "# Anatomy de um dataset de churn (cancelamento)\n# features: idade, meses_de_cliente, gasto_mensal, reclamacoes\n# label:    cancelou (0 ou 1)\n\nimport pandas as pd\ndf = pd.read_csv(\"clientes.csv\")\n\nX = df.drop(columns=[\"cancelou\"])   # features (a matriz X)\ny = df[\"cancelou\"]                  # labels (o vetor y)\nprint(X.shape, y.shape)              # ex: (10000, 4) (10000,)"),
        H("warning", "Cuidado com <strong>vazamento de dados</strong> (data leakage): usar uma feature que só existe <em>depois</em> do evento que você quer prever (ex.: incluir \u201cdata do cancelamento\u201d para prever cancelamento) gera acurácia falsa de 99% e modelo inútil na vida real.", "Data leakage"),
        MQ("Chamamos de \u201cfeatures\u201d:", ["Os rótulos corretos", "As variáveis de entrada das quais o modelo aprende a prever o label", "O código do modelo", "As métricas finais"], 1, "Features = entrada; label = gabarito que queremos prever.")
      ]),
      L("4.4", "Overfitting vs underfitting: o equilíbrio central", "18 min", [
        T("Um modelo pode errar por dois motivos opostos. <strong>Overfitting</strong> (superajuste): o modelo decora os dados de treino — incluindo o ruído — e vai mal em dados novos. É o aluno que decorou as respostas da prova passada e trava na prova nova. <strong>Underfitting</strong> (subajuste): o modelo é simples demais para capturar o padrão — erra até no treino."),
        INTER("overfit", "Overfitting × underfitting com sliders", { note: "Aumente o grau do polinômio e observe: grau 1 subajusta; grau 20 decora cada ponto (overfitting)." }),
        T("A cura passa por mais dados, modelos mais simples, regularização e — principalmente — <strong>validar sempre em dados que o modelo nunca viu</strong>. Se a performance é ótima no treino e péssima no teste, diagnóstico fechado: overfitting."),
        H("tip", "Sinais práticos: treino 99% / teste 72% = overfitting. Treino 68% / teste 67% com padrão visível nos dados = underfitting. A curva ideal vive no meio — e é aí que vivem os bons modelos.", "Diagnóstico pelos números"),
        MQ("Um modelo acerta 99% no treino e 70% em dados novos. O diagnóstico mais provável é:", ["Underfitting", "Overfitting (decorou o treino)", "Dados perfeitos demais", "Problema de hardware"], 1, "Decorar o treino e falhar no novo é a assinatura do overfitting.")
      ]),
      L("4.5", "Treino, validação e teste", "13 min", [
        T("Dividir os dados é o que separa ciência de autoilusão. O conjunto de <strong>treino</strong> alimenta o modelo; o de <strong>validação</strong> serve para ajustar hiperparâmetros e comparar versões; o de <strong>teste</strong> é o exame final, intocado até o fim. Testar no treino é colar na própria prova — o número mente."),
        H("warning", "Mexer no teste repetidamente até gostar do resultado também vaza informação: você passa a otimizar para o teste. Teste é para a <strong>última</strong> avaliação. Validação cruzada (k-fold) repete o processo em fatias diferentes para estimativas estáveis.", "Teste intocado"),
        MQ("Para que serve o conjunto de validação?", ["Treinar o modelo final", "Ajustar hiperparâmetros e comparar modelos sem tocar no teste", "Ser o exame final", "Substituir os dados"], 1, "Validação guia as escolhas; teste julga o resultado final.")
      ]),
      L("4.6", "Métricas: acurácia não conta a história inteira", "17 min", [
        T("Se 97% dos seus clientes não cancelam, prever \u201cnão cancela\u201d para todos dá 97% de \u201cacurácia\u201d — e um modelo 100% inútil. Por isso existem métricas por classe: <strong>precisão</strong> (dos que eu apontei como positivos, quantos eram?), <strong>recall</strong> (dos positivos reais, quantos eu peguei?) e o <strong>F1</strong>, a média harmônica dos dois."),
        CODE("python", "from sklearn.metrics import precision_score, recall_score, f1_score\n\n# y_true: a realidade | y_pred: o que o modelo disse\nprecisao = precision_score(y_true, y_pred)  # poucos falsos positivos?\nrecall   = recall_score(y_true, y_pred)     # poucos falsos negativos?\nf1       = f1_score(y_true, y_pred)         # equilíbrio entre os dois\n\n# Diagnóstico de câncer: recall manda (não perder nenhum caso)\n# Filtro de spam agressivo: precisão manda (não jogar e-mail bom fora)"),
        INTER("confusion", "Matriz de confusão interativa", { tp: 80, fp: 10, fn: 20, tn: 90 }),
        H("tip", "A pergunta certa não é \u201cqual a melhor métrica?\u201d, e sim \u201cquanto custa cada tipo de erro neste problema?\u201d Perder um câncer é caríssimo (recall); bloquear um e-mail importante também pode ser (precisão). Métrica é custo traduzido em número.", "Erro tem preço"),
        MQ("Em detecção de fraude bancária, perder uma fraude real (falso negativo) é muito caro. A métrica a priorizar é:", ["Precisão", "Recall (revogação/sensibilidade)", "Tamanho do modelo", "Tempo de treino"], 1, "Recall alto = poucos positivos perdidos. O preço do erro guia a métrica.")
      ])
    ],
    quiz: [
      Q("Qual é a definição operacional de Machine Learning?", ["Escrever regras manualmente para cada caso", "Construir modelos que aprendem padrões a partir de dados", "Usar apenas redes neurais", "Comprar servidores maiores"], 1, "Dados → algoritmo → modelo: o coração do ML."),
      TF("No aprendizado supervisionado, os dados de treino incluem os rótulos (respostas corretas).", true, "Exato — é o gabarito que o modelo aprende a prever."),
      Q("Agrupar documentos semelhantes sem nenhuma etiqueta é tarefa típica de:", ["Regressão", "Aprendizado não-supervisionado", "Reforço", "Classificação supervisionada"], 1, "Sem gabarito, buscando estrutura: não-supervisionado."),
      ORD("Ordene as etapas corretas do pipeline de ML:", ["Dividir treino/validação/teste", "Treinar o modelo", "Validar e ajustar hiperparâmetros", "Avaliar uma única vez no teste"], "Ordem sagrada: o teste só no fim, uma vez."),
      FILL("O fenômeno em que o modelo decora o treino (inclusive ruído) e falha em dados novos chama-se ______", "overfitting", "Superajuste: treino ótimo, teste péssimo."),
      Q("Um detector de spam que nunca marca e-mails bons como spam, mas deixa passar muito spam, tem:", ["Precisão baixa e recall alto", "Precisão alta e recall baixo", "Ambos perfeitos", "Nenhuma métrica"], 1, "Poucos falsos positivos (precisão alta), muitos falsos negativos (recall baixo)."),
      MATCH("Associe termo à definição:", [["Feature", "Variável de entrada do modelo"], ["Label", "Rótulo/resposta a prever"], ["Validação", "Ajuste de hiperparâmetros sem tocar o teste"], ["Data leakage", "Vazamento de informação do futuro para o treino"]], "O vocabulário mínimo de qualquer projeto de ML."),
      TF("Avaliar o modelo no próprio conjunto de treino é uma forma confiável de estimar sua performance real.", false, "Falso: treino infla a nota. Só dados nunca vistos estimam o desempenho real."),
      Q("O F1-score é a média harmônica de:", ["Acurácia e velocidade", "Precisão e recall", "Treino e teste", "Latência e memória"], 1, "F1 equilibra precisão e recall em um número só."),
      Q("No aprendizado por reforço, o agente aprende a partir de:", ["Rótulos fixos", "Recompensas e punições das suas ações no ambiente", "Gabarito de um professor", "Regras escritas à mão"], 1, "Recompensa sinaliza o caminho — assim aprendeu o AlphaZero.")
    ]
  },

  /* ---------------- MÓDULO 5 — Algoritmos Clássicos ---------------- */
  {
    id: 5, title: "Algoritmos Clássicos de ML", icon: "⚙️",
    description: "Regressão, árvores, KNN, SVM e K-Means — o canivete suíço do cientista de dados.",
    lessons: [
      L("5.1", "Regressão linear: a reta que aprende", "16 min", [
        T("A regressão linear prevê um número: preço, demanda, temperatura. O modelo é uma reta (ou hiperplano) ŷ = w·x + b ajustada minimizando o erro quadrático. Simples, rápida, interpretável — e surpreendentemente difícil de vencer em dados tabulares limpos. Muita gente começa com redes neurais onde uma reta bastava."),
        INTER("regression", "Arraste os pontos e veja a reta de mínimos quadrados se ajustar", {}),
        H("tip", "Coeficientes de regressão são <em>explicáveis</em>: \u201ccada ano extra de experiência aumenta o salário em R$ 3.400\u201d. Essa interpretabilidade vale ouro em negócios regulados (crédito, saúde, seguros).", "Interpretabilidade"),
        MQ("A regression linear minimiza tipicamente qual função de perda?", ["Entropia cruzada", "Erro quadrático (MSE)", "Precisão", "Recall"], 1, "Mínimos quadrados: o clássico desde Gauss.")
      ]),
      L("5.2", "Classificação logística e árvores de decisão", "17 min", [
        T("A <strong>regressão logística</strong> prevê probabilidades de classes usando a função sigmoide — perfeita quando a pergunta é \u201cqual a chance de cancelar?\u201d. Já a <strong>árvore de decisão</strong> faz perguntas em sequência (\u201crenda > 3000?\u201d, \u201cidade > 30?\u201d) até chegar a uma folha com a decisão. É o algoritmo mais parecido com raciocínio humano — e o mais visual de depurar."),
        H("analogy", "Árvore de decisão é o jogo \u201c20 perguntas\u201d invertido: em vez de adivinhar o pensamento, o algoritmo aprende quais perguntas separar melhor os dados. Cada nó é uma pergunta; cada folha, um veredito.", "20 perguntas"),
        MQ("Qual algoritmo produz um fluxograma de perguntas simples e diretamente interpretável?", ["K-Means", "Árvore de decisão", "Redes neurais profundas", "Regressão linear"], 1, "Árvores são algoritmos de \u201ccaixas de pergunta\u201d — explique-as em uma frase.")
      ]),
      L("5.3", "Random Forest: a sabedoria da multidão", "13 min", [
        T("Uma árvore sozinha é instável: muda um dado, muda a árvore toda. A <strong>Random Forest</strong> planta centenas de árvores em amostras diferentes dos dados e com features sorteadas, e vota. O voto coletivo reduz a variância drasticamente — é o efeito \u201cmuita gente pensando junto erra menos\u201d aplicado a algoritmos."),
        H("curiosity", "Random Forests (Breiman, 2001) continuam entre os modelos mais usados da indústria, décadas depois e mesmo na era do deep learning — em dados tabulares, elas são duras de bater e quase não exigem ajuste fino.", "Clássico que não envelhece"),
        MQ("A Random Forest reduz principalmente qual problema das árvores individuais?", ["A velocidade", "A variância/instabilidade, via voto de muitas árvores", "O tamanho dos dados", "A necessidade de dados"], 1, "Floresta > árvore: o voto estabiliza as decisões.")
      ]),
      L("5.4", "KNN, SVM e K-Means no mapa", "18 min", [
        T("O <strong>KNN</strong> classifica um ponto pelo voto dos seus vizinhos mais próximos — intuição pura de vizinhança, sem treino explícito. O <strong>SVM</strong> busca a fronteira de <em>margem máxima</em> entre classes: a separação mais \u201cconfortável\u201d possível, robusta a pontos novos. O <strong>K-Means</strong> (não-supervisionado) agrupa pontos em K clusters alternando entre atribuir pontos ao centro mais próximo e recalcular os centros."),
        INTER("playground-link", "Visualize KNN, SVM e clusters no Laboratório Neural", { buttons: ["knn", "svm", "decision"] }),
        CODE("python", "# O trio clássico com scikit-learn\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.svm import SVC\nfrom sklearn.cluster import KMeans\n\nknn = KNeighborsClassifier(n_neighbors=5).fit(X_treino, y_treino)\nsvm = SVC(kernel=\"rbf\").fit(X_treino, y_treino)\nclusters = KMeans(n_clusters=3, n_init=10).fit(X)"),
        MQ("No KNN, um novo ponto é classificado por:", ["Uma rede neural", "O voto majoritário dos seus K vizinhos mais próximos", "A reta de regressão", "O centroide global"], 1, "Vizinhança decide: o KNN é o algoritmo \u201cdiga-me com quem andas\u201d.")
      ]),
      L("5.5", "Qual algoritmo escolher? (o guia que ninguém te deu)", "14 min", [
        T("Não existe \u201cmelhor algoritmo\u201d universal — existe algoritmo <em>adequado</em>. Dados tabulares pequenos/médios: comece com Random Forest ou gradient boosting. Dados com padrão linear claro: regressão. Poucos dados em alta dimensão: SVM. Imagens e texto: redes neurais. E sempre: faça uma linha-base simples primeiro — metade das vezes ela já é boa o suficiente para o negócio."),
        H("tip", "Ordem de tentativa sensata: (1) linha-base ingênua, (2) regressão/logística, (3) Random Forest/boosting, (4) SVM/KNN, (5) rede neural. Só suba a escada se a métrica justificar. Complexidade sem ganho é só custo.", "Escada da simplicidade"),
        MQ("Para um problema tabular típico de negócio, a primeira tentativa sensata é:", ["Rede neural gigante", "Uma linha-base simples e interpretável", "K-Means", "Nenhum modelo — só intuição"], 1, "Simples primeiro: se a reta resolve, a rede neural é desperdício.")
      ])
    ],
    quiz: [
      Q("A regressão linear prevê:", ["Classes discretas", "Valores numéricos contínuos", "Agrupamentos", "Sequências de ações"], 1, "Saída numérica: preço, demanda, receita."),
      TF("Árvores de decisão são uma boa escolha quando interpretabilidade importa.", true, "O fluxograma de perguntas é auditável por humanos."),
      Q("No KNN, o K representa:", ["O número de clusters", "Quantos vizinhos votam na classificação", "O número de camadas", "A taxa de aprendizado"], 1, "K vizinhos mais próximos decidem por maioria."),
      ORD("Ordene as etapas do K-Means:", ["Escolher centros iniciais", "Atribuir cada ponto ao centro mais próximo", "Recalcular os centros (médias)", "Repetir até estabilizar"], "Alternância clássica: atribuir → recalcular → repetir."),
      FILL("O SVM busca a fronteira de separação com maior ______ entre as classes.", "margem", "Margem máxima = separação mais robusta."),
      MATCH("Associe algoritmo à especialidade:", [["Regressão logística", "Probabilidade de classe (sim/não)"], ["Random Forest", "Voto de centenas de árvores"], ["K-Means", "Agrupamento não-supervisionado"], ["KNN", "Classificação por vizinhos próximos"]], "O quarteto que resolve 80% dos problemas tabulares."),
      TF("Regressões lineares são interpretáveis: cada coeficiente tem significado direto.", true, "\u201cCada unidade a mais em X aumenta Y em w\u201d — texto de negócio, não de matemático."),
      Q("Um dataset apresenta relação aproximadamente linear entre X e Y, com poucos dados. Boa primeira escolha:", ["Rede neural profunda", "Regressão linear", "K-Means", "GAN"], 1, "Simples, eficiente em poucos dados e interpretável."),
      Q("O kernel RBF do SVM permite:", ["Treinar mais rápido sempre", "Fronteiras de decisão curvas/não-lineares", "Reduzir features automaticamente", "Ver clusters"], 1, "O truque do kernel projeta para um espaço onde a separação linear funciona."),
      Q("Random Forest melhora árvores individuais principalmente reduzindo:", ["O viés", "A variância", "O dataset", "A latência para zero"], 1, "O voto da floresta estabiliza decisões instáveis.")
    ]
  },

  /* ---------------- MÓDULO 6 — Redes Neurais ---------------- */
  {
    id: 6, title: "Redes Neurais — O Coração do Deep Learning", icon: "🕸️",
    description: "Do neurônio artificial ao backpropagation — o motor de toda a IA moderna.",
    lessons: [
      L("6.1", "O neurônio artificial", "16 min", [
        T("Um neurônio artificial faz duas coisas: calcula a <strong>soma ponderada</strong> das entradas (cada entrada xᵢ multiplicada por um peso wᵢ, mais um viés b) e aplica uma <strong>função de ativação</strong> ao resultado. Só isso. Toda a inteligência das redes modernas nasce de bilhões desses \u201ctijolinhos\u201d conectados e ajustados por treino."),
        INTER("neuron", "Brinque com os pesos e veja a saída mudar", { inputs: [0.8, -0.4], weights: [1.2, 0.7], bias: 0.1 }),
        T("O viés b é o \u201climiar de entusiasmo\u201d do neurônio: com b alto, ele dispara fácil; com b baixo, exige evidências fortes. Os pesos são o \u201cgrau de confiança\u201d em cada entrada: peso positivo significa \u201cisso me anima\u201d, negativo significa \u201cisso me desanima\u201d, zero significa \u201ctanto faz\u201d."),
        MQ("O cálculo central de um neurônio é:", ["x₁ × x₂", "Soma ponderada das entradas + viés, seguida de ativação", "A média das entradas apenas", "A divisão pelo número de neurônios"], 1, "z = Σ wᵢxᵢ + b, depois a = ativação(z).")
      ]),
      L("6.2", "Perceptron e MLP: de uma camada a muitas", "15 min", [
        T("O <strong>perceptron</strong> (1958, Frank Rosenblatt) é um único neurônio — capaz de separar classes linearmente separáveis. Seu limite histórico, o problema XOR, quase matou o campo nos anos 70. A solução: empilhar neurônios em <strong>camadas escondidas</strong> — nasce o <strong>MLP</strong> (perceptron multicamadas)."),
        T("Cada camada transforma a representação: a primeira detecta combinações simples das entradas, a segunda combina essas combinações, e assim por diante. É a \u201cescada de abstração\u201d: em visão, pixels → bordas → formas → rostos. Profundidade = hierarquia de conceitos aprendida."),
        H("curiosity", "Marvin Minsky e Seymour Papert mostraram em 1969 que perceptrons de uma camada não resolvem o XOR — o que secou o financiamento da área por uma década (um dos \u201cinvernos da IA\u201d). A virada veio quando o backpropagation popularizou o treino de redes multicamadas, nos anos 80.", "O inverno do XOR"),
        MQ("Por que camadas escondidas resolvem problemas que um perceptron único não resolve?", ["Porque usam mais memória", "Porque combinações intermediárias permitem fronteiras não-lineares (como o XOR)", "Porque são mais lentas", "Porque escondem os dados"], 1, "Camadas compõem representações — XOR exige composição.")
      ]),
      L("6.3", "Funções de ativação: ReLU, Sigmoide e Tanh", "16 min", [
        T("Sem ativação não-linear, empilhar camadas seria inútil: composição de funções lineares continua linear. A <strong>ReLU</strong> (max(0, x)) virou o padrão: rápida, simples, e resolve em grande parte o problema do gradiente que some. A <strong>sigmoide</strong> espreme tudo entre 0 e 1 — útil na saída para probabilidades, problemática no meio (gradientes minúsculos). A <strong>tanh</strong> é parecida, mas centrada em zero (-1 a 1)."),
        INTER("activations", "Compare ReLU, Sigmoide e Tanh", { functions: ["relu", "sigmoid", "tanh"] }),
        H("warning", "O <strong>desvanecimento do gradiente</strong> (vanishing gradient): em redes profundas com sigmoide/tanh, derivadas pequenas multiplicadas camada após camada viram ~0 — as primeiras camadas param de aprender. A ReLU existe justamente para mitigar isso.", "Quando o sinal some"),
        MQ("Qual a principal vantagem prática da ReLU nas camadas escondidas?", ["Saída sempre entre 0 e 1", "Computação simples e gradiente que não some para entradas positivas", "É uma função linear", "Não precisa de treino"], 1, "ReLU: max(0,x). Para x>0, o gradiente é 1 — o sinal atravessa a rede.")
      ]),
      L("6.4", "Forward propagation: o dado atravessa a rede", "14 min", [
        T("Na <strong>propagação direta</strong> (forward), um exemplo entra pela camada de entrada, cada neurônio calcula sua soma ponderada + ativação, e o sinal avança camada a camada até a saída produzir uma previsão. É pura álgebra de matrizes: a = ativação(Wx + b), repetido. Inferência em produção é só isso — bilhões dessas operações por segundo."),
        CODE("python", "import numpy as np\n\ndef relu(z):\n    return np.maximum(0, z)\n\n# Uma rede minúscula: 2 entradas -> 3 escondidos -> 1 saída\nW1 = np.array([[0.5, -0.3], [0.8, 0.2], [-0.1, 0.6]])  # 3 x 2\nb1 = np.array([0.1, 0.0, -0.2])\nW2 = np.array([[0.9, -0.4, 0.3]])                          # 1 x 3\nb2 = np.array([0.05])\n\nx = np.array([1.0, 0.5])          # entrada\ncamada1 = relu(W1 @ x + b1)       # [0.45, 0.9, 0.0]\nsaida = W2 @ camada1 + b2         # ~0.095\nprint(camada1, saida)"),
        MQ("Durante a inferência (uso do modelo pronto), o que acontece camada a camada?", ["Atualizam-se os pesos", "Calcula-se ativação(Wx + b) propagando o sinal até a saída", "Recalcula-se o gradiente", "Embaralham-se os dados"], 1, "Forward = só a matemática de ativação(Wx+b), camada após camada.")
      ]),
      L("6.5", "Backpropagation: o erro volta corrigindo cada peso", "20 min", [
        T("Treinar é ajustar milhões de pesos para reduzir a perda. O <strong>backpropagation</strong> aplica a <strong>regra da cadeia</strong> do cálculo: a perda depende da saída, que depende dos pesos da última camada, que dependem... camada após camada para trás. Para cada peso, calculamos exatamente \u201cquanto a perda mudaria se este peso mudasse um tiquinho\u201d — esse número é o gradiente daquele peso."),
        H("analogy", "Imagine uma linha de produção onde cada estação passa o produto adiante com uma \u201ctaxa de câmbio\u201d própria. Se o produto final sai com defeito, voltamos estação por estação multiplicando as taxas: cada estação descobre quanto da sua culpa cabe no defeito final — e ajusta o próprio parafuso.", "Culpa distribuída com matemática"),
        T("Note a elegância: o backprop calcula <em>todos</em> os gradientes em uma única passada reversa, reutilizando resultados intermediários. Sem isso, treinar redes profundas seria inviável. Com o gradiente em mãos, um otimizador (SGD, Adam...) dá o passo de descida. Forward, perda, backward, atualização — o ciclo de cada batida de treino."),
        MQ("O backpropagation é, essencialmente, a aplicação eficiente de qual regra do cálculo?", ["Pitágoras", "A regra da cadeia sobre o grafo de computação", "Radiciação", "Derivada da soma apenas"], 1, "Regra da cadeia em grafo: culpa do erro propagada de trás para frente.")
      ]),
      L("6.6", "Gradient descent e seu playground", "16 min", [
        T("Com gradientes calculados, falta dar um passo: <strong>w ← w − taxa × gradiente</strong>. A <strong>taxa de aprendizado</strong> é o tamanho do passo — e é a decisão mais consequente do treino. Pequena demais: aprendizado glacial. Grande demais: o modelo pula o vale, o erro explode, diverge. No meio: progresso suave."),
        INTER("playground-link", "Sinta a taxa de aprendizado no Laboratório", { buttons: ["gradient", "builder"] }),
        T("Otimizadores modernos como <strong>Adam</strong> adaptam o passo por peso ao longo do treino (pesos que oscilam ganham passos menores; pesos com sinal consistente, maiores). Kits como PyTorch e TensorFlow cuidam disso para você — você escolhe a taxa inicial e o otimizador, o framework executa forward + backward."),
        H("tip", "Diagnóstico rápido de treino: loss explodindo/divergindo → reduza a taxa. Loss descendo devagar demais → aumente. Loss zerada no treino mas alta na validação: overfitting (Módulo 4!). Esses três sintomas cobrem 90% dos problemas de treino de iniciantes.", "Os três sintomas"),
        MQ("Loss explodindo (ficando NaN) durante o treino geralmente indica:", ["Taxa de aprendizado grande demais", "Dados perfeitos", "Modelo pequeno demais", "Muitos exemplos"], 0, "Passos gigantes divergem — diminua a taxa de aprendizado.")
      ])
    ],
    quiz: [
      Q("O cálculo de um neurônio artificial é:", ["Multiplicar entradas entre si", "Soma ponderada das entradas + viés, seguida da ativação", "Contar os neurônios da camada", "Ordenar os pesos"], 1, "z = Σwᵢxᵢ + b; a = ativação(z)."),
      FILL("Para uma entrada positiva, a função _____ mantém o gradiente igual a 1, evitando o desvanecimento.", "ReLU", "ReLU(x) = max(0, x): derivada 1 para x>0."),
      ORD("Ordene o ciclo de treino de uma rede neural:", ["Forward propagation (previsão)", "Calcular a perda", "Backpropagation (gradientes)", "Atualizar os pesos (descida)"], "O batimento básico de todo treino de DL."),
      TF("Sem funções de ativação não-lineares, uma rede de mil camadas equivaleria a uma única transformação linear.", true, "Composição de lineares é linear — a não-linearidade é o que dá o poder."),
      Q("O problema XOR exigiu camadas escondidas porque:", ["XOR é grande demais", "Exige fronteira não-linear, impossível com um único perceptron", "Falta memória", "XOR não tem solução"], 1, "Minsky & Papert (1969): um inverno inteiro por causa disso."),
      MATCH("Associe ativação à característica:", [["ReLU", "max(0,x); gradiente 1 para x>0"], ["Sigmoide", "Saída entre 0 e 1; boa para probabilidades"], ["Tanh", "Saída entre -1 e 1, centrada em zero"], ["Linear", "Sem não-linearidade"]], "Cada uma com seu papel na rede."),
      Q("O papel do viés (bias) no neurônio é:", ["Multiplicar as entradas", "Deslocar o limiar de disparo do neurônio", "Ordenar as camadas", "Calcular a perda"], 1, "O viés ajusta o \u201centusiasmo\u201d — onde a ativação começa a responder."),
      TF("O backpropagation calcula os gradientes de todos os pesos em uma única passada reverso eficiente.", true, "Regra da cadeia em grafo, reutilizando intermediários."),
      Q("Taxa de aprendizado pequena demais resulta em:", ["Divergência", "Aprendizado lento/demorado", "Overfitting garantido", "Erro NaN imediato"], 1, "Passinhos de formiga: chega lá, mas demora e pode parar cedo."),
      Q("O desvanecimento do gradiente é agravado por:", ["Função ReLU", "Sigmoide/tanh em redes muito profundas", "Muitos dados", "Batch size grande"], 1, "Derivadas <1 multiplicadas muitas vezes → ~0 nas primeiras camadas.")
    ]
  },

  /* ---------------- MÓDULO 7 — Deep Learning Avançado ---------------- */
  {
    id: 7, title: "Deep Learning Avançado", icon: "🔬",
    description: "CNNs, sequências, GANs e os truques que fazem modelos profundos funcionarem.",
    lessons: [
      L("7.1", "CNNs: redes que enxergam como nós", "18 min", [
        T("Uma <strong>rede neural convolucional</strong> processa imagens com <em>filtros</em> que deslizam sobre os pixels detectando padrões locais: bordas primeiro, depois texturas, formas, objetos. A convolução compartilha o mesmo filtro por toda a imagem — por isso uma CNN reconhece um gato no canto esquerdo ou no direito com o mesmo circuito, usando muito menos parâmetros que uma rede comum."),
        T("As camadas de <strong>pooling</strong> resumem regiões (ex.: maior valor em cada bloco 2×2), reduzindo custo e adicionando tolerância a pequenos deslocamentos. No topo, camadas densas classificam a partir das características extraídas. É a arquitetura por trás de todo reconhecimento de imagem moderno desde a AlexNet (2012)."),
        INTER("playground-link", "Veja filtros convolucionais atuando no Laboratório", { buttons: ["cnn"] }),
        MQ("A grande vantagem da convolução em imagens é:", ["Esquecer a posição dos objetos", "Compartilhar filtros por toda a imagem, capturando padrões locais com poucos parâmetros", "Transformar imagens em texto", "Eliminar o treino"], 1, "Compartilhamento de pesos: o mesmo detector de bordas em toda parte.")
      ]),
      L("7.2", "RNNs e LSTMs: memória para sequências", "16 min", [
        T("Textos, áudio e séries temporais têm <em>ordem</em> — e uma rede comum joga a ordem fora. As <strong>RNNs</strong> processam a sequência um passo por vez mantendo um <strong>estado oculto</strong> (uma memória volátil do passado). As <strong>LSTMs</strong> adicionam \u201cportões\u201d que decidem o que guardar, esquecer e revelar — memória seletiva de longo prazo."),
        H("analogy", "A RNN é como ler um livro com um caderno de anotações de uma página só: a cada frase você atualiza as anotações. A LSTM é o leitor experiente: sublinha o importante, risca o irrelevante e guarda o essencial para o capítulo final.", "Memória seletiva"),
        MQ("O estado oculto de uma RNN representa:", ["O peso final", "Um resumo (memória) do que foi visto até aqui na sequência", "A classe da sequência", "O erro total"], 1, "É a \u201cmemória de trabalho\u201d que carrega o passado.")
      ]),
      L("7.3", "Autoencoders e GANs: criar e competir", "17 min", [
        T("Um <strong>autoencoder</strong> aprende a comprimir e reconstruir dados passando por um gargalo: força o modelo a descobrir a essência (as features latentes) do que importa. Útil para redução de dimensionalidade, remoção de ruído e detecção de anomalias (o que não reconstrói bem é estranho)."),
        T("Nas <strong>GANs</strong>, dois adversários treinam juntos: o <strong>gerador</strong> cria dados falsos; o <strong>discriminador</strong> tenta distingui-los dos reais. O gerador melhora até enganar o discriminador; o discriminador melhora para não cair no truque. Dessa \u201cbatalha\u201d nasceram imagens fotorrealistas sintéticas e o vocabulário inteiro da IA generativa pré-transformers."),
        MQ("Na GAN, o equilíbrio ideal é atingido quando:", ["O gerador vence sempre", "O discriminador vence sempre", "O gerador produz dados tão bons que o discriminador fica ~50% (confuso)", "Os dois param de treinar"], 2, "O ponto de Nash: falsificações indistinguíveis das reais.")
      ]),
      L("7.4", "Transfer learning e regularização", "15 min", [
        T("Treinar do zero exige milhões de exemplos. <strong>Transfer learning</strong> reaproveita um modelo pré-treinado em tarefas enormes (ex.: milhões de imagens públicas) e ajusta só o topo para o seu problema — como um especialista que muda de esporte mantendo o condicionamento físico. Com centenas de imagens, você obtém qualidade de indústria com pouquíssimos exemplos."),
        T("Contra o overfitting em redes profundas, três armas clássicas: <strong>dropout</strong> (desliga neurônios aleatoriamente no treino, forçando redundância), <strong>batch normalization</strong> (padroniza as ativações de cada lote, estabilizando o treino) e <strong>data augmentation</strong> (multiplica seus dados com rotações, cortes e ruídos plausíveis)."),
        H("tip", "Em visão computacional, comece <strong>sempre</strong> de um modelo pré-treinado (ResNet, EfficientNet, ViT): congele as camadas iniciais, treine só a cabeça nova, e só então faça fine-tuning completo com taxa pequena. É o caminho de horas, não de semanas.", "Transferência primeiro"),
        MQ("O dropout combate o overfitting porque:", ["Apaga os dados de validação", "Força a rede a não depender de neurônios específicos, criando redundância", "Reduz o número de parâmetros finais", "Substitui o backpropagation"], 1, "Sem o neurônio favorito, a rede aprende rotas alternativas.")
      ]),
      L("7.5", "Autoencoders na prática", "12 min", [
        T("Aplicação clássica: <strong>detecção de anomalias</strong>. Treine um autoencoder só com transações normais de cartão. Transações fraudulentas, por serem diferentes de tudo que o modelo aprendeu a reconstruir, voltam com erro alto — um sinal automático de alerta. O mesmo truque serve para falhas de equipamentos, defeitos de fábrica e spam atípico."),
        CODE("python", "# Esqueleto conceitual (PyTorch)\nimport torch.nn as nn\n\nclass Autoencoder(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.encoder = nn.Sequential(nn.Linear(784, 64), nn.ReLU(), nn.Linear(64, 16))\n        self.decoder = nn.Sequential(nn.Linear(16, 64), nn.ReLU(), nn.Linear(64, 784))\n    def forward(self, x):\n        return self.decoder(self.encoder(x))  # comprime e reconstrói\n\n# erro_de_reconstrucao alto => anomalia (fraude, defeito, ...)"),
        MQ("Se um autoencoder foi treinado só com dados \u201cnormais\u201d, erros de reconstrução altos em dados novos indicam:", ["Que o modelo está perfeito", "Provável anomalia fora do padrão aprendido", "Que é preciso mais épocas de uma vez", "Que os dados são pequenos demais"], 1, "O que não se sabe reconstruir, não se parece com o normal.")
      ])
    ],
    quiz: [
      Q("Em uma CNN, os filtros convolucionais detectam inicialmente:", ["Objetos completos", "Padrões locais simples, como bordas e texturas", "O label da imagem", "O tamanho do dataset"], 1, "Hierarquia visual: bordas → texturas → formas → objetos."),
      TF("O pooling ajuda a CNN a tolerar pequenos deslocamentos do objeto na imagem.", true, "Resumir regiões vizinhas cria robustez a translações pequenas."),
      Q("A memória de longo prazo das LSTMs (o que guardar/esquecer) é controlada por:", ["Endereços IP", "Portões (gates) aprendíveis", "Labels", "A função de perda apenas"], 1, "Gates de entrada, esquecimento e saída: memória seletiva."),
      MATCH("Associe arquitetura à tarefa típica:", [["CNN", "Reconhecimento de imagens"], ["LSTM", "Sequências com dependências longas"], ["GAN", "Geração de dados sintéticos realistas"], ["Autoencoder", "Compressão/reconstrução e anomalias"]], "Cada família com sua praia."),
      FILL("No ______, neurônios são desligados aleatoriamente durante o treino para combater overfitting.", "dropout", "Dropout: redundância forçada, menos decoreba."),
      Q("Transfer learning funciona porque:", ["Elimina a necessidade de dados", "Reaproveita representações aprendidas em tarefas grandes para problemas menores", "Troca a arquitetura por uma reta", "Dispensa validação"], 1, "O condicionamento vem de graça; você treina só o específico."),
      TF("Uma GAN perfeitamente treinada deixa o discriminador incapaz de distinguir real de falso (acerta ~50%).", true, "O equilíbrio adversarial é o objetivo do jogo."),
      Q("A batch normalization ajuda o treino principalmente por:", ["Apagar camadas", "Padronizar ativações por lote, estabilizando a distribuição interna", "Aumentar os dados", "Trocar a perda"], 1, "Ativações estáveis → gradientes saudáveis → treino mais rápido."),
      Q("Autoencoders treinados só com exemplos normais detectam anomalias via:", ["Precisão alta", "Erro de reconstrução alto em casos estranhos", "Tamanho do modelo", "KNN"], 1, "O que não reconstrói bem não é \u201cnormal\u201d."),
      ORD("Ordene a hierarquia de características de uma CNN, da mais simples à mais complexa:", ["Bordas e cores", "Texturas (combos de bordas)", "Partes de objetos (olhos, rodas)", "Objetos completos (rosto, carro)"], "Do pixel ao conceito: é assim que a CNN \u201cenxerga\u201d.")
    ]
  },

  /* ---------------- MÓDULO 8 — NLP ---------------- */
  {
    id: 8, title: "Processamento de Linguagem Natural", icon: "💬",
    description: "Como máquinas leem: tokens, embeddings, atenção e Transformers.",
    lessons: [
      L("8.1", "Tokenização: cortando o texto em pedaços", "14 min", [
        T("Nenhum modelo lê caracteres soltos nem frases inteiras: ele lê <strong>tokens</strong> — pedaços de palavra cortados por um algoritmo (tipicamente BPE, <em>byte pair encoding</em>). Palavras comuns viram um token só; raras são picadas em subpedaços reutilizáveis. É por isso que LLMs \u201ctropeçam\u201d em soletração: para eles, \u201cbanana\u201d não é uma sequência de letras óbvia."),
        INTER("playground-link", "Corte textos em tokens no Laboratório Neural", { buttons: ["tokenizer"] }),
        H("curiosity", "A regra prática em inglês: 100 tokens ≈ 75 palavras. Em português, costuma render um pouco mais de tokens por palavra (nossa morfologia rica). Custo e limite de contexto de uma API de LLM são medidos em tokens — literalmente, seu dinheiro cortado em pedaços.", "Tokens custam dinheiro"),
        MQ("Por que os LLMs cortam palavras raras em subpedaços?", ["Para economizar tela", "Para reaproveitar fragmentos conhecidos e lidar com palavras nunca vistas", "Por acidente histórico", "Para traduzir automaticamente"], 1, "Subpalavras reutilizáveis generalizam para qualquer texto.")
      ]),
      L("8.2", "Bag of Words e TF-IDF: a era pré-embeddings", "15 min", [
        T("A abordagem clássica transforma texto em contagens: <strong>Bag of Words</strong> conta quantas vezes cada palavra aparece, ignorando ordem. O <strong>TF-IDF</strong> pondera: palavras frequentes no documento mas raras no corpus inteiro (TF alto, IDF alto) são o sinal; \u201cde\u201d e \u201coe\u201d pesam ~zero. Deu para montar buscadores inteiros só com isso — e ainda dá."),
        CODE("python", "from sklearn.feature_extraction.text import TfidfVectorizer\n\ntextos = [\"o gato comeu o peixe\", \"o cão comeu a ração e o peixe\"]\nvetorizador = TfidfVectorizer()\nmatriz = vetorizador.fit_transform(textos)\n\n# \u201cpeixe\u201d, presente nos dois mas incomum no corpus,\npesa mais que \u201co\u201d, presente em absolutamente tudo."),
        MQ("No TF-IDF, a palavra \u201cde\u201d tem peso próximo de zero porque:", ["É curta demais", "Aparece em quase todos os documentos (IDF baixo) — não discrimina nada", "Não está no dicionário", "É proibida"], 1, "IDF pune o óbvio: quem aparece em tudo não distingue nada.")
      ]),
      L("8.3", "Embeddings: significado como geometria", "16 min", [
        T("Word2Vec (2013) mudou tudo: palavras viram <strong>vetores</strong> aprendidos de modo que palavras semanticamente parecidas fiquem próximas no espaço — e relações viram aritmética: <code>rei − homem + mulher ≈ rainha</code>. O significado vira geometria. Todo o NLP moderno mora nessa ideia, generalizada para frases inteiras."),
        H("tip", "A intuição que fica: \u201cpalavras que aparecem em contextos parecidos são parecidas\u201d (hipótese distribucional, de Firth, 1957!). O algoritmo só operacionaliza essa frase de 1957 em bilhões de exemplos.", "Firth estava certo"),
        MQ("A relação clássica rei − homem + mulher ≈ rainha mostra que:", ["Aritmética em textos é proibida", "Embeddings capturam relações semânticas como direções no espaço vetorial", "Computadores sabem monarquia", "Palavras são números aleatórios"], 1, "Geometria do significado: direções codificam relações.")
      ]),
      L("8.4", "Atenção e Transformers", "19 min", [
        T("2017, \u201cAttention Is All You Need\u201d: em vez de ler sequencialmente com memória limitada (RNNs), o <strong>Transformer</strong> permite que cada palavra \u201colhe\u201d todas as outras e decida de quais copiar contexto — o mecanismo de <strong>atenção</strong>. Na frase \u201co banco sentou na margem do rio\u201d, a atenção liga \u201cbanco\u201d a \u201crio\u201d, desambiguando o sentido."),
        T("O coração é o <strong>self-attention</strong>: cada token gera uma consulta (query), uma chave (key) e um valor (value). Tokens compatíveis (query·key alto) trocam mais informação. Empilhe isso em dezenas de camadas, com paralelismo total na GPU (nada de passo a passo sequencial), e você tem a arquitetura de BERT, GPT e de praticamente todo LLM atual."),
        INTER("diagram", "O fluxo de um Transformer", { items: [
          { title: "1. Tokenização + embeddings", text: "O texto vira tokens, cada um vira um vetor. Soma-se um vetor de posição, pois atenção por si só não sabe ordem." },
          { title: "2. Self-attention", text: "Cada token consulta todos os outros (Q·K) e mistura valores (V) proporcionalmente à relevância." },
          { title: "3. MLPs por posição", text: "Cada token, já contextualizado, passa por uma rede pequena que refina sua representação." },
          { title: "4. Empilhar e prever", text: "Dezenas de camadas; no fim, ou classifica (BERT) ou prevê o próximo token (GPT)." }
        ]}),
        MQ("A vantagem estrutural do Transformer sobre as RNNs é:", ["Ler palavra por palavra em sequência", "Processar a sequência inteira em paralelo com atenção a todas as posições", "Não usar vetores", "Dispensar treino"], 1, "Paralelismo + contexto global: por isso escalou nas GPUs.")
      ]),
      L("8.5", "BERT, GPT e a família", "15 min", [
        T("Duas linhagens. <strong>BERT</strong> (encoder) lê o texto todo nos dois sentidos mascarando palavras e prevendo-as — campeão de tarefas de compreensão (classificar, extrair, responder). <strong>GPT</strong> (decoder) lê só da esquerda para a direita prevendo o próximo token — campeão de geração. Mesma arquitetura-mãe, especializações opostas."),
        H("tip", "Pergunta de entrevista clássica: \u201cBERT entende o contexto inteiro; GPT gera texto.\u201d Se a tarefa é gerar, decoder. Se é analisar/classificar, encoder (ou um LLM moderno bem instruído). Ferramenta certa para a tarefa certa.", "Encoder analisa, decoder gera"),
        MQ("Para gerar uma continuação de história coerente, a arquitetura natural é a do:", ["BERT (encoder)", "GPT (decoder, próxima palavra)", "TF-IDF", "K-Means"], 1, "Gerar = prever token a token à esquerda→direita: domínio do GPT.")
      ]),
      L("8.6", "Mini-projeto: classificador de sentimentos", "16 min", [
        T("Juntando tudo: classificar frases como positivas ou negativas com TF-IDF + regressão logística resolve o problema surpreendentemente bem — e serve de linha-base antes de qualquer modelo profundo. Você aprende o pipeline completo: texto → vetor → modelo → métrica."),
        CODE("python", "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import cross_val_score\n\nfrases = [\"amei o filme!\", \"horrível, perdi meu tempo\",\n          \"que experiência maravilhosa\", \"não recomendo de jeito nenhum\"]\nrotulos = [1, 0, 1, 0]  # 1 = positivo, 0 = negativo\n\npipe = Pipeline([\n    (\"tfidf\", TfidfVectorizer()),\n    (\"clf\", LogisticRegression())\n])\nprint(pipe.fit(frases, rotulos).predict([\"adorei cada minuto\"]))  # [1]"),
        H("warning", "Linha-base primeiro, rede depois: se um TF-IDF+logística já acerta 90%, o modelo profundo precisa justificar o custo dos 3% restantes. Ciência de dados madura é orçamento de complexidade.", "Justifique a complexidade"),
        MQ("No pipeline acima, quem transforma texto em números?", ["A regressão logística", "O TfidfVectorizer", "O Pipeline", "O cross_val_score"], 1, "Vetorização primeiro; o classificador só vê números.")
      ])
    ],
    quiz: [
      FILL("LLMs leem texto cortado em pedaços chamados ______", "tokens", "Tokenização (BPE): subpalavras reutilizáveis."),
      Q("No TF-IDF, uma palavra com TF alto e IDF alto é:", ["Irrelevante", "Muito informativa para aquele documento", "Um erro de digitação", "Uma stopword"], 1, "Frequente aqui, rara no corpus: sinal forte."),
      TF("Embeddings próximos no espaço tendem a representar palavras semanticamente parecidas.", true, "Geometria do significado: rei≈rainha, rio≈margem."),
      ORD("Ordene o fluxo de um Transformer:", ["Tokens viram embeddings (+posição)", "Self-attention mistura contexto", "MLPs refinam cada posição", "Camada final classifica ou gera"], "Tokenizar → atender → refinar → repetir."),
      MATCH("Associe modelo à especialidade:", [["BERT", "Compreensão/classificação bidirecional"], ["GPT", "Geração do próximo token"], ["Word2Vec", "Embeddings clássicos de palavras"], ["TF-IDF", "Peso estatístico de termos"]], "A árvore genealógica do NLP."),
      Q("O mecanismo de atenção permite que cada token:", ["Leia a sequência inteira de uma vez só no passado", "Pondere a relevância de todos os outros tokens para o próprio significado", "Apague palavras difíceis", "Traduza automaticamente"], 1, "Q·K decide quem influencia quem, por contexto."),
      Q("A hipótese distribucional (Firth) diz que:", ["Palavras começam com a mesma letra são parecidas", "Palavras em contextos parecidos tendem a ter significados parecidos", "Frequência é irrelevante", "Ordem nunca importa"], 1, "\u201cConhece-se uma palavra pela companhia que ela mantém\u201d."),
      TF("RNNs processam sequências estritamente em ordem, passo a passo; Transformers processam em paralelo.", true, "Eis uma das razões do salto de escala dos Transformers."),
      Q("Bag of Words perde qual informação do texto?", ["As palavras", "A ordem em que elas aparecem", "O idioma", "O tamanho do texto"], 1, "Conta ocorrências, ignora sintaxe — daí \u201csaco de palavras\u201d."),
      Q("Para um classificador de sentimentos simples e eficaz, um bom primeiro modelo é:", ["Uma GAN", "TF-IDF + regressão logística", "K-Means", "Um autoencoder"], 1, "Linha-base textual clássica: rápida, barata, forte.")
    ]
  },

  /* ---------------- MÓDULO 9 — Visão Computacional ---------------- */
  {
    id: 9, title: "Visão Computacional", icon: "👁️",
    description: "Como máquinas enxergam pixels, detectam objetos e traduzem imagem em decisão.",
    lessons: [
      L("9.1", "Pixels e canais RGB: a realidade da máquina", "13 min", [
        T("Para nós, uma foto é uma cena. Para a máquina, é uma <strong>matriz de números</strong>: cada pixel tem três valores (R, G, B) de 0 a 255. Uma foto 1920×1080 é uma matriz de mais de 6 milhões de números. \u201cEnxergar\u201d, para um algoritmo, é encontrar padrões nesses números — primeiro bordas e cores, depois formas e objetos."),
        INTER("playground-link", "Explore canais e filtros de imagem no Laboratório", { buttons: ["cnn"] }),
        MQ("Uma imagem colorida digital é, sob o capô, uma matriz de:", ["Letras", "Valores numéricos de intensidade por canal (R, G, B)", "Vetores de decisão", "Áudio comprimido"], 1, "Píxel = três números. Visão computacional é álgebra sobre eles.")
      ]),
      L("9.2", "Filtros e convolução em tempo real", "15 min", [
        T("Um <strong>filtro</strong> é uma matrizzinha (kernel) que desliza sobre a imagem multiplicando vizinhanças: detectores de borda destacam fronteiras, desfoques suavizam, realces de nitidez amplificam detalhes. As CNNs <em>aprendem</em> esses filtros nos dados — é por isso que você verá animações de feature maps no playground."),
        CODE("python", "# Convolução manual mínima em NumPy (detector de borda vertical)\nimport numpy as np\n\nimagem = np.random.rand(8, 8)          # 8x8 em escala de cinza\nkernel = np.array([[-1, 0, 1],\n                   [-1, 0, 1],\n                   [-1, 0, 1]])       # borda vertical\n\nbordas = np.zeros((6, 6))\nfor i in range(6):\n    for j in range(6):\n        regiao = imagem[i:i+3, j:j+3]\n        bordas[i, j] = np.sum(regiao * kernel)\nprint(bordas)"),
        H("tip", "Stride (passo do filtro) e padding (bordas de zeros) controlam tamanho da saída e custo. Na prática, frameworks cuidam disso — sua intuição visual é o que importa.", "Stride e padding"),
        MQ("O que acontece com a saída quando aumentamos o stride de uma convolução?", ["Nada muda", "A saída fica menor (o filtro pula mais pixels)", "A imagem fica colorida", "O treino é dispensado"], 1, "Passo maior = menos posições visitadas = mapa menor.")
      ]),
      L("9.3", "Detecção de objetos: o YOLO explicado", "16 min", [
        T("<strong>Detectar</strong> é responder duas perguntas por objeto: <em>o que</em> é e <em>onde</em> está (caixa delimitadora). O <strong>YOLO</strong> (\u201cYou Only Look Once\u201d) faz tudo num passe só: divide a imagem numa grade, cada célula prevê caixas e probabilidades de classe, e um pós-processamento remove duplicatas. Daí o tempo real em vídeo."),
        H("analogy", "YOLO é como um goleiro que não \u201cprocura\u201d a bola: ele olha o campo inteiro de uma vez e já aponta onde cada jogador está. As abordagens antigas (propor regiões, classificar uma a uma) eram o goleiro correndo jogador por jogador.", "Uma olhada só"),
        MQ("A principal inovação do YOLO frente a detectores em duas etapas é:", ["Não usar redes neurais", "Detectar todos os objetos em uma única passada pela imagem (tempo real)", "Detectar só um objeto por vez", "Funcionar sem câmera"], 1, "Um olhar só, grade inteira — velocidade de vídeo ao vivo.")
      ]),
      L("9.4", "Segmentação e reconhecimento facial (com ética)", "15 min", [
        T("<strong>Segmentação</strong> é detecção pixel a pixel: não só \u201chá um cachorro aqui\u201d, mas exatamente quais pixels são cachorro. Essencial em medicina (tumores), direção autônoma (fronteiras precisas) e edição de fotos. O <strong>reconhecimento facial</strong> identifica pessoas por embeddings faciais — tecnologia poderosa e controversa, com vieses documentados por tom de pele e riscos de vigilância em massa."),
        H("warning", "Viés em reconhecimento facial já foi medido: sistemas comerciais erram ordens de magnitude mais em rostos femininos e de pele escura. Antes de implantar qualquer sistema de visão sobre pessoas, audite por subgrupo — o agregado esconde a injustiça.", "Audite por subgrupo"),
        MQ("A diferença entre detecção e segmentação é:", ["Nenhuma", "Detecção dá uma caixa ao redor; segmentação classifica pixel a pixel", "Segmentação é mais antiga", "Detecção usa menos matemática"], 1, "Caixa vs. máscara: precisão espacial é a diferença.")
      ]),
      L("9.5", "Exercício: classificador de imagens interativo", "14 min", [
        T("Reúna tudo: treine (ou use um modelo pré-treinado) para classificar imagens em categorias — gato/cachorro, tumor/benigno, defeito/ok na linha de produção. O ciclo é o mesmo do Módulo 4: dados rotulados, divisão treino/teste, métricas por classe, e atenção a custo dos erros (um falso negativo médico não é igual a um gato confundido com cachorro)."),
        INTER("playground-link", "Amplie a intuição de filtros e regiões de decisão no Laboratório", { buttons: ["cnn", "classifier"] }),
        MQ("Numa triagem médica por imagem, qual erro deve ser mais evitado?", ["Falso positivo leve", "Falso negativo: deixar passar um caso grave", "Demorar 1 segundo a mais", "Usar modelo pequeno"], 1, "Perder um caso grave custa vidas — recall manda.")
      ])
    ],
    quiz: [
      Q("Uma imagem RGB é representada internamente como:", ["Um texto descritivo", "Uma matriz de valores por canal (R, G, B)", "Um arquivo de áudio", "Um grafo de decisões"], 1, "Três matrizes de intensidades: a \u201cvisão\u201d da máquina."),
      FILL("O nome da operação em que um pequeno kernel desliza sobre a imagem é ______", "convolução", "Convolução: o coração das CNNs e dos filtros clássicos."),
      TF("O YOLO detecta objetos em uma única passada pela imagem, permitindo tempo real.", true, "\u201cYou Only Look Once\u201d — uma olhada, todas as caixas e classes."),
      Q("Segmentação semântica diferencia-se da detecção de objetos porque:", ["Usa caixas maiores", "Classifica cada pixel em uma categoria", "Dispensa redes neurais", "Só funciona em vídeo"], 1, "Máscara pixel a pixel, não só a caixa."),
      MATCH("Associe tarefa a descrição:", [["Classificação", "\u201cO que tem nesta imagem?\u201d"], ["Detecção", "\u201cO que é e onde está (caixa)?\u201d"], ["Segmentação", "\u201cQuais pixels são de cada coisa?\u201d"], ["Reconhecimento facial", "\u201cDe quem é este rosto?\u201d"]], "Quatro perguntas, quatro tarefas de visão."),
      Q("Aumentar o stride de uma convolução:", ["Aumenta a saída", "Diminui o tamanho do mapa de saída", "Aumenta o número de kernels", "Elimina o padding"], 1, "Passos maiores visitam menos posições."),
      TF("Viés demográfico em reconhecimento facial pode ser mascarado por métricas agregadas altas.", true, "Auditar só pela média esconde disparidades entre grupos."),
      Q("As primeiras camadas de uma CNN aprendem tipicamente a detectar:", ["Rostos completos", "Bordas, cores e texturas simples", "O label da classe", "Metadados da foto"], 1, "Simples → complexo: a hierarquia visual clássica."),
      Q("Em triagem de câncer por imagem, a métrica crítica é o:", ["Tamanho do modelo", "Recall (não perder casos positivos)", "Tempo de inferência", "Precisão apenas"], 1, "Falso negativo em medicina pode custar uma vida."),
      ORD("Ordene o pipeline de um sistema de detecção ao vivo:", ["Capturar o quadro", "CNN gera caixas + classes", "Remover duplicatas (NMS)", "Desenhar na tela e agir"], "Capturar → prever → limpar → agir: loop de vídeo.")
    ]
  },

  /* ---------------- MÓDULO 10 — IA Generativa e LLMs ---------------- */
  {
    id: 10, title: "IA Generativa e LLMs", icon: "✨",
    description: "Como os LLMs preveem tokens, como imagens nascem do ruído e como estender o modelo com RAG e agentes.",
    lessons: [
      L("10.1", "Como um LLM \u201cpensa\u201d: prever o próximo token", "17 min", [
        T("Um LLM é, tecnicamente, uma máquina de prever o próximo token — treinada em trilhões de tokens de texto. A mágica (e o mistério filosófico) está no que emerge dessa tarefa simples em escala: tradução, resumo, código, raciocínio passo a passo. Cada resposta é construída token a token, com o modelo religiosamente \u201cadivinhando\u201d o que vem a seguir, guiado pelas probabilidades aprendidas."),
        INTER("playground-link", "Veja probabilidades e temperatura criando (ou não) as frases no Laboratório", { buttons: ["generator"] }),
        H("warning", "<strong>Alucinação</strong>: como o modelo prevê texto \u201cplausível\u201d, não \u201cverdadeiro\u201d, ele pode inventar citações, números e fatos com a mesma confiança de quem está certo. Regra de ouro: o que você não consegue verificar, você não publica sem checar.", "Plausível ≠ verdadeiro"),
        MQ("A tarefa treinada de um LLM como o GPT é, no fundo:", ["Compreender o mundo como um humano", "Prever a distribuição do próximo token dado o contexto", "Guardar a internet inteira na memória", "Traduzir automaticamente"], 1, "Próximo token, bilhões de vezes — o resto emerge da escala.")
      ]),
      L("10.2", "Tokenização e temperatura: o dial da criatividade", "15 min", [
        T("A <strong>tokenização</strong> quebra o texto em pedaços (você viu no Módulo 8). Depois, a <strong>temperatura</strong> regula o sorteio entre alternativas: perto de 0, o modelo escolhe quase sempre a opção mais provável (determinística, confiável); alta, distribui chances entre opções improváveis (criativa, mas errática). Temperatura 2 em um contrato jurídico é coragem demais."),
        H("tip", "Guia prático: extração de dados e código → temperatura 0–0.3 (consistência). Brainstorm e poesia → 0.9–1.3 (variedade). E lembre-se: temperatura alta não torna o modelo \u201cmais inteligente\u201d — torna-o mais aleatório.", "O dial certo para cada tarefa"),
        MQ("Para gerar um relatório financeiro consistente e repetível, a temperatura ideal é:", ["Alta (1.5+)", "Baixa (próxima de 0)", "Irrelevante", "Máxima possível"], 1, "Consistência pede sorteio mínimo: temperatura baixa.")
      ]),
      L("10.3", "Treinamento, fine-tuning e RLHF", "18 min", [
        T("O ciclo de vida de um LLM tem três atos. <strong>Pré-treinamento</strong>: bilhões de parâmetros aprendem linguagem prevendo tokens em texto bruto — aqui mora o custo (milhões de dólares e meses de GPU). <strong>Fine-tuning</strong> (ajuste fino): continua o treino em dados específicos (juridiquês, medicina, seu estilo) ajustando os pesos. <strong>RLHF</strong> (aprendizado por reforço com feedback humano): humanos ranqueiam respostas e o modelo é recompensado por agradar — é o que transformou um previsor de texto em um \u201cassistente\u201d."),
        INTER("diagram", "Os três atos de um LLM", { items: [
          { title: "Pré-treino", text: "Prevendo tokens em escala planetária. Caro, lento, único por modelo-base. É onde conhecimento e linguagem emergem." },
          { title: "Fine-tuning / instruções", text: "Ajuste em dados de tarefa e de diálogo (pergunta→resposta útil). Ensina formato e comportamento, não \u201cmundo novo\u201d." },
          { title: "RLHF", text: "Humanos ranqueiam respostas; o modelo aprende a preferir as melhores. Alinha utilidade, tom e segurança." }
        ]}),
        MQ("O que o RLHF ensina, na prática?", ["Gramática básica", "Preferir respostas que humanos avaliam como mais úteis e seguras", "Multiplicar matrizes", "Esquecer o pré-treinamento"], 1, "Alinhamento: do previsor de texto ao assistente.")
      ]),
      L("10.4", "Prompt engineering: falar a língua do modelo", "16 min", [
        T("Prompt é instrução + contexto. Técnicas que funcionam: <strong>dê papel e formato</strong> (\u201caja como revisor; responda em tabela\u201d), <strong>dê exemplos</strong> (few-shot: 2–3 pares entrada/saída valem mais que um parágrafo de explicação) e <strong>peça o raciocínio</strong> (\u201cpasso a passo\u201d costuma melhorar tarefas lógicas). O modelo não advinha sua intenção — ele a infere do texto; seja o texto que você queria ter escrito."),
        CODE("python", "# Prompt bem especificado (exemplo didático)\nprompt = '''\nVocê é um tutor de matemática paciente.\nExplique derivadas para um aluno de 14 anos usando:\n1) uma analogia do dia a dia, 2) um exemplo numérico curto,\n3) uma pergunta final para o aluno responder.\nTexto: '''\n\n# Temperatura baixa: explicação consistente e factual\nresposta = llm(prompt + \"o que é a derivada de x^2?\", temperatura=0.2)"),
        H("warning", "Prompt não é código: não há \u201csintaxe secreta\u201d que destrave o modelo. É comunicação clara. Se um humano entenderia a instrução, o modelo geralmente também — e se não entenderia, reescreva.", "Clareza > truque"),
        MQ("Enviar 3 exemplos de entrada/saída desejadas antes da pergunta é a técnica chamada:", ["Zero-shot", "Fine-tuning", "Few-shot prompting", "Tokenização"], 2, "Few-shot: demonstrar > explicar.")
      ]),
      L("10.5", "RAG: dar memória e fontes ao modelo", "16 min", [
        T("<strong>RAG</strong> (Retrieval-Augmented Generation): em vez de torcer para o modelo saber algo, você busca trechos relevantes nos <em>seus</em> documentos e os injeta no prompt antes de gerar. Resultado: respostas sobre dados privados e recentes, com citações verificáveis — e uma redução drástica das alucinações. É a arquitetura padrão de chatbots corporativos sérios."),
        H("tip", "A ordem do RAG importa: indexar (fatiar documentos em pedaços + embeddings) → buscar top-k por similaridade à pergunta → montar o prompt com contexto e fontes → gerar pedindo citações. Avalie o buscador separadamente do gerador: metade dos problemas de RAG nascem na busca.", "Busca boa, resposta boa"),
        MQ("A principal vantagem do RAG sobre re-treinar o modelo com seus documentos é:", ["Ser mais lento", "Atualizar a base sem re-treino caro e citar fontes verificáveis", "Não precisar de documentos", "Aumentar a temperatura"], 1, "Memória externa atualizável + rastreabilidade.")
      ]),
      L("10.6", "Agentes e geração de imagens", "17 min", [
        T("Um <strong>agente</strong> de IA fecha o loop: percebe, planeja, age com ferramentas (busca, calculadoras, APIs, código), observa o resultado e repete. A diferença para um chatbot comum é a <em>autonomia com o ambiente</em> — o agente executa tarefas de vários passos, não só conversa. Arquiteturas típicas: ReAct (raciocinar+agir), planejador/executor, memória."),
        T("Na geração de imagens (Stable Diffusion, DALL-E), o processo clássico é <strong>difusão</strong>: o modelo aprende a remover ruído passo a passo; na geração, parte-se de ruído puro e remove-se guiado pelo seu texto (condicionamento). Pense: esculpir uma estátua tirando pedacinhos de um bloco de ruído, com suas palavras como instruções."),
        H("warning", "Agentes autônomos sem grades de proteção fazem besteira em escala: apagam dados, gastam orçamento de API, executam comandos errados. Autonomia sempre com limites explícitos: aprovações, tetos de gasto, registros e botão de parada.", "Autonomia com rédea"),
        MQ("O que diferencia um agente de um chatbot comum?", ["A cor da interface", "Ele planeja e executa ações com ferramentas no ambiente, observando resultados", "Ele só responde mais rápido", "Ele nunca erra"], 1, "Agente = laço perceber→agir→observar, não só conversa.")
      ])
    ],
    quiz: [
      Q("A tarefa fundamental de um LLM como o GPT é:", ["Traduzir idiomas", "Prever o próximo token dado o contexto", "Armazenar toda a internet", "Desenhar imagens"], 1, "Próximo token em escala — daí emerge o resto."),
      FILL("O parâmetro que controla a aleatoriedade do sorteio de tokens chama-se ______", "temperatura", "Temperatura baixa = previsível; alta = criativo/errático."),
      TF("Fine-tuning ajusta os pesos do modelo em dados específicos, a partir do pré-treinamento.", true, "É o segundo ato: especializar o modelo-base."),
      Q("O RLHF usa feedback humano principalmente para:", ["Aumentar o tamanho do modelo", "Alinhar o modelo a respostas úteis e seguras", "Reduzir o custo de inferência", "Traduzir prompts"], 1, "Humanos ranqueiam; o modelo aprende a preferência."),
      Q("O RAG combina:", ["Mais parâmetros ao modelo", "Busca em documentos + geração condicionada ao contexto recuperado", "Dois LLMs competindo", "Treino em vídeos"], 1, "Recupera trechos, injeta no prompt, gera com fontes."),
      ORD("Ordene o fluxo clássico de um sistema RAG:", ["Indexar documentos (pedaços + embeddings)", "Buscar trechos relevantes à pergunta", "Montar prompt com contexto", "Gerar resposta com citações"], "Indexar → buscar → contextualizar → gerar."),
      MATCH("Associe técnica a finalidade:", [["Few-shot", "Dar exemplos no prompt"], ["Temperatura 0", "Respostas determinísticas"], ["Fine-tuning", "Ajustar pesos à tarefa/domínio"], ["Agente", "Planejar e agir com ferramentas"]], "Quatro ferramentas, quatro papéis."),
      TF("Alucinações são um risco real: o modelo pode gerar texto plausível e factualmente errado.", true, "Plausibilidade ≠ verdade: verifique o crítico."),
      Q("Na difusão de imagens, gerar é:", ["Desenhar pixel a pixel à mão", "Remover ruído guiado pelo texto, passo a passo", "Copiar uma foto existente", "Imprimir a imagem"], 1, "Do ruído à imagem, removendo camadas de ruído."),
      Q("Um agente de IA diferencia-se de um chatbot porque:", ["Usa mais emojis", "Executa ações em ferramentas e observa resultados em laço", "Não usa linguagem", "Nunca precisa de supervisão"], 1, "Autonomia com ambiente — e rédeas de segurança!")
    ]
  },

  /* ---------------- MÓDULO 11 — IA na Prática ---------------- */
  {
    id: 11, title: "IA na Prática — Projetos e Ferramentas", icon: "🛠️",
    description: "TensorFlow vs PyTorch, nuvem, APIs e o caminho do notebook à produção.",
    lessons: [
      L("11.1", "TensorFlow vs PyTorch", "14 min", [
        T("Os dois gigantes do deep learning. O <strong>PyTorch</strong> (Meta) aposta em grafo dinâmico: código Python imperativo, depuração amigável — favorito da pesquisa e de quem aprende. O <strong>TensorFlow</strong> (Google) nasceu com grafo estático e brilha em produção/serving em escala. Para começar, PyTorch costuma ser mais gentil; a indústria usa os dois."),
        INTER("diagram", "PyTorch × TensorFlow", { items: [
          { title: "PyTorch", text: "Dinâmico e imperativo (\u201cdefina e rode agora\u201d). Debug com print natural. Padrão em pesquisa e em cursos modernos." },
          { title: "TensorFlow / Keras", text: "Keras oferece API de alto nível amigável; ecossistema forte de deploy (TFLite, TF Serving) e mobile." },
          { title: "Veredito", text: "Conceitos são idênticos (tensores, autograd, otimizadores). Aprenda um bem; o segundo é tradução, não recomeço." }
        ]}),
        MQ("A característica definidora do PyTorch é:", ["Grafos estáticos compilados apenas", "Execução dinâmica/imperativa próxima do Python comum", "Não usar GPU", "Ser apenas para mobile"], 1, "Código Python comum, grafo construído na hora.")
      ]),
      L("11.2", "Nuvem e ferramentas: Colab, Hugging Face, LangChain", "15 min", [
        T("Sem GPU local? O <strong>Google Colab</strong> empresta GPUs gratuitas demais para começar. O <strong>Hugging Face</strong> é o GitHub dos modelos: milhares de modelos pré-treinados (BERTs, GPTs, difusões) com uma linha de código via <code>pipeline()</code>. <strong>LangChain</strong> e similares orquestram LLMs com busca, memória e ferramentas — o \u201ccimento\u201d dos sistemas baseados em linguagem."),
        CODE("python", "# Hugging Face: um modelo inteiro em 3 linhas\nfrom transformers import pipeline\n\nclassificador = pipeline(\"sentiment-analysis\", model=\"nlptown/bert-base-multilingual-uncased-sentiment\")\nprint(classificador(\"Amei este curso!\"))  # 5 estrelas, com confiança"),
        H("tip", "Regra de ouro do praticante: \u201cdose de preguiça profissional\u201d — antes de treinar do zero, procure um modelo pré-treinado no Hugging Face. Você economiza semanas e ganha qualidade de quem treinou com ordens de magnitude mais dados.", "Não reinvente o pré-treinado"),
        MQ("A biblioteca <code>transformers</code> do Hugging Face permite principalmente:", ["Editar vídeos", "Carregar e usar modelos pré-treinados com pouquíssimas linhas", "Vender GPUs", "Evitar Python"], 1, "pipeline(): modelo SOTA em três linhas.")
      ]),
      L("11.3", "APIs de IA: OpenAI, Anthropic, Google", "14 min", [
        T("Em produção, muitas equipes consomem LLMs via API: você paga por token, ganha modelos de fronteira sem operá-los, e troca de provedor com pouco atrito. As três grandes famílias atuais (OpenAI, Anthropic, Google) oferecem chat, embeddings, visão e áudio por HTTP/SDK. O trabalho de engenharia migra de \u201ctreinar modelo\u201d para \u201cprojetar sistema com modelo\u201d: prompts, RAG, avaliação, custo."),
        H("warning", "Custos de API escalam com uso: tokens de entrada pagos, tokens de saída pagos, embeddings armazenados. Instrumente desde o dia 1: logue tokens, latência e custo por requisição/minute. Um loop esquecido (agente em retry infinito) pode custar o orçamento do mês em uma noite.", "O relógio dos tokens"),
        MQ("Ao usar uma API de LLM, o custo principal escala com:", ["O tamanho da tela", "O número de tokens processados (entrada + saída)", "O número de usuários cadastrados inertes", "A cor do botão"], 1, "Token é a unidade de cobrança — monitore.")
      ]),
      L("11.4", "Do notebook à produção: chatbots, classificadores e deploy", "18 min", [
        T("Um notebook não é um produto. Para ir ao ar: <strong>empacote</strong> o modelo (FastAPI/Flask servindo inferência), <strong>contenha</strong> (Docker), <strong>monitore</strong> (drift de dados, latência, erros) e <strong>versione</strong> dados e modelo. O ciclo de vida completo (MLOps) é onde a IA vira negócio: modelo treinado → API → testes → rollout gradual → monitoramento contínuo."),
        H("tip", "O erro nº 1 de equipes novatas: treinar 3 meses num notebook e descobrir na semana do lançamento que ninguém testou latência, custo por inferência ou formato de entrada. Faça o \u201cesqueleto de produção\u201d na primeira semana; o modelo vem depois.", "Produção desde o dia 1"),
        MQ("Qual destas NÃO é uma preocupação típica de colocar um modelo em produção?", ["Monitorar drift dos dados", "Controlar latência e custo por inferência", "Versionar modelo e dados", "Escolher a fonte do slide de apresentação"], 3, "Produção é engenharia contínua, não um slide.")
      ]),
      L("11.5", "Seu portfólio de IA", "13 min", [
        T("Contratantes não leem certificados pela metade do que leem <em>projetos</em>. Monte 3 peças: (1) um projeto de ML clássico com análise exploratória impecável, (2) um projeto de deep learning/NLP com demo funcional, (3) um projeto integrando LLM/RAG com avaliação honesta. Cada um com README que responda: problema, dados, abordagem, métricas, limitações e como rodar."),
        H("warning", "\u201cAcurácia 99,9%\u201d sem divisão treino/teste honesta e sem discutir limitações soa como marketing — e derruba sua credibilidade com qualquer revisor técnico. Portfólio forte mostra <em>processo</em>, não só o headline.", "Processo > headline"),
        MQ("O componente mais persuasivo de um portfólio de IA para recrutadores técnicos é:", ["Logotipos bonitos", "Projetos funcionais com processo, métricas e limitações claras", "Lista de cursos concluídos", "Foto de hackathon sem código"], 1, "Código que roda + raciocínio documentado = evidência.")
      ])
    ],
    quiz: [
      Q("O diferencial mais citado do PyTorch é:", ["Só rodar em celular", "Grafo dinâmico/imperativo, próximo do Python comum", "Não precisar de GPU", "Ser pago por token"], 1, "Debug natural e flexibilidade total."),
      TF("O Google Colab oferece acesso gratuito a GPUs, útil para treinos iniciais.", true, "GPU na nuvem sem comprar hardware: porta de entrada clássica."),
      Q("O Hugging Face é melhor descrito como:", ["Um chip de IA", "Um repositório de modelos pré-treinados e código aberto", "Um provedor de e-mail", "Uma linguagem de programação"], 1, "O \u201cGitHub dos modelos\u201d."),
      FILL("Em uma API de LLM, a unidade de texto processada e cobrada é o ______", "token", "Entrada + saída em tokens: onde nasce a fatura."),
      Q("O LangChain serve principalmente para:", ["Treinar GPUs", "Orquestrar LLMs com busca, memória e ferramentas", "Editar imagens", "Gerar planilhas"], 1, "O cimento entre LLM e sistemas reais."),
      ORD("Ordene o caminho do notebook à produção:", ["Esqueleto de API de inferência", "Treinar e avaliar o modelo", "Empacotar (Docker) e testar", "Deploy gradual + monitoramento"], "Produção desde cedo; modelo no centro, não no fim."),
      MATCH("Associe ferramenta a papel:", [["PyTorch", "Framework de deep learning dinâmico"], ["Hugging Face", "Modelos pré-treinados abertos"], ["Colab", "GPU gratuita na nuvem"], ["FastAPI", "Servir o modelo como API"]], "A caixa de ferramentas do praticante."),
      TF("Monitoramento pós-deploy é opcional se o modelo acertou 99% no teste.", false, "Dados mudam (drift): sem monitoramento, qualidade desaba em silêncio."),
      Q("A maior alavanca de custo em produção com LLMs via API é controlar:", ["A resolução do monitor", "Tokens por requisição e número de chamadas", "O nome do modelo interno", "O fuso horário"], 1, "Contexto enxuto e menos loops = fatura sob controle."),
      Q("Para dados tabulares de negócio, antes de uma rede neural profunda, tente:", ["Uma GAN", "Modelos clássicos (ex.: Random Forest/boosting) como linha-base forte", "Nada — direto ao Transformer", "K-Means"], 1, "Tabular pede clássicos primeiro — sempre.")
    ]
  },

  /* ---------------- MÓDULO 12 — Futuro e Carreira ---------------- */
  {
    id: 12, title: "O Futuro da IA e Sua Carreira", icon: "🚀",
    description: "O estado da arte, as carreiras reais em IA e seu roteiro a partir daqui.",
    lessons: [
      L("12.1", "Estado da arte: onde estamos de verdade", "15 min", [
        T("Onde estamos: modelos multimodais que veem, ouvem, falam e codificam; agentes que executam tarefas de vários passos; robôs que aprendem com demonstrações. Onde <em>não</em> estamos: AGI confiável, compreensão no sentido humano, robustez garantida sob distribuição nova. A fronteira real de pesquisa hoje é <strong>confiabilidade</strong>: modelos que sabem quando não sabem."),
        H("curiosity", "O \u201cproblema da avaliação\u201d virou central: é fácil subir 2 pontos num benchmark treinando (involuntariamente) nos dados do benchmark. A ciência séria migrou para avaliações que testam transferência, robustness a paráfrases e uso real — não só memorização de testes famosos.", "Benchmarks envelhecem"),
        MQ("Qual é, hoje, a fronteira de pesquisa mais crítica dos grandes modelos?", ["Fazer modelos ainda maiores a qualquer custo", "Confiabilidade: saber quando erram, calibrar incerteza, evitar alucinações", "Eliminar a necessidade de dados", "Voltar às regras manuais"], 1, "Escala trouxe capacidade; o gargalo atual é confiança.")
      ]),
      L("12.2", "Carreiras em IA: o mapa das profissões", "16 min", [
        T("Quatro trilhas principais. <strong>Cientista de dados</strong>: pergunta certa, dados limpos, modelo que decide — o tradutor entre negócio e algoritmo. <strong>Engenheiro de ML</strong>: pipeline, treino em escala, deploy e monitoramento — o construtor de sistemas. <strong>Pesquisador</strong>: novos algoritmos e papers — o explorador da fronteira. E as emergentes: <strong>engenheiro de prompt</strong>/especialista em LLMs, arquiteto de agentes e avaliador de modelos."),
        H("tip", "A trilha se escolhe por <em>gosto de trabalho diário</em>, não por glamour: quem ama estatística difusa e comunicação vai de datascience; quem ama sistemas, latência e código robusto, de ML Engineering; quem aguenta matemática pesada sem retorno rápido, de pesquisa.", "Gosto diário > título"),
        MQ("Construir e operar pipelines de treino/deploy/monitoramento em escala é o cerne de:", ["Pesquisador acadêmico", "Engenheiro de ML", "Designer de prompts apenas", "Jornalista de tecnologia"], 1, "ML Engineering: da \u201cideia bonita\u201d ao sistema confiável.")
      ]),
      L("12.3", "Roteiro de estudos pós-plataforma", "14 min", [
        T("Você acaba de construir a base. O roteiro que recomendamos: <strong>(1)</strong> um curso de estatística inferencial prática; <strong>(2)</strong> domínio de um framework (PyTorch) lendo documentações e papers clássicos (AlexNet, Attention, BERT, GPT); <strong>(3)</strong> três projetos completos com deploy; <strong>(4)</strong> leitura contínua de resenhas (artigos da semana em blogs sérios e o arXiv de CS.LG/CS.CL)."),
        H("curiosity", "A comunidade é parte do currículo: Kaggle para prática competitiva, Hugging Face para modelos, conferências (NeurIPS, ICML) no YouTube, e newsletters de pesquisa traduzida. Em IA, estar conectado vale tanto quanto estar atualizado.", "Comunidade = currículo"),
        MQ("O melhor próximo passo após dominar fundamentos é:", ["Esperar um emprego aparecer", "Construir projetos completos com deploy e documentação", "Decorar definições de papers", "Trocar de trilha toda semana"], 1, "Portfólio vivo vence certificado parado.")
      ]),
      L("12.4", "Ética, regulação e impacto social", "16 min", [
        T("A IA já decide créditos, empregos, liberdade condicional e diagnósticos. Regulações como o <strong>GDPR</strong> (Europa) e o <strong>AI Act</strong> europeu (2024) classificam usos por risco e impõem transparência e auditoria. No Brasil, o marco de IA tramita no Congresso. Profissional de IA que ignora ética não é neutro — é apenas alguém que terceirizou a responsabilidade para o algoritmo."),
        H("warning", "Três perguntas obrigatórias em todo projeto: (1) nos dados há viés histórico? (2) quem é mais prejudicado se o modelo errar? (3) uma pessoa afetada consegue explicação e recurso? Se você não sabe responder, ainda não está pronto para produção.", "Três perguntas obrigatórias"),
        MQ("O AI Act europeu aborda a IA principalmente por:", ["Proibir toda IA", "Classificar aplicações por nível de risco, com obrigações proporcionais", "Subsidiar GPUs", "Padronizar a cor dos chatbots"], 1, "Risco alto, mais obrigações. Proporcionalidade regulatória.")
      ]),
      L("12.5", "Projeto final: sua assinatura", "18 min", [
        T("Todo mestre precisa de uma obra. Escolha <strong>um</strong> problema real que você entende (sua área, sua cidade, sua dor) e execute o ciclo completo: dados, exploração, modelo, avaliação honesta, demo pública e texto explicando decisões e limitações. Um projeto final bem contado vale mais que dez notebooks de tutorial."),
        CODE("python", "# Estrutura do seu projeto final (o esqueleto)\nPROJETO = {\n    \"problema\": \"...\",        # quem sofre com o problema, em números?\n    \"dados\": \"...\",           # fonte, tamanho, problemas conhecidos\n    \"abordagem\": \"...\",       # modelo + por que ele (e não um mais simples)\n    \"avaliacao\": \"...\",       # métricas por classe + teste intocado\n    \"limitacoes\": \"...\",      # onde quebra, vieses conhecidos, próximos passos\n    \"demo\": \"...\"             # link público rodando\n}"),
        H("tip", "Dica de ouro de carreira: publique em português. O ecossistema brasileiro de conteúdo de IA é raso — quem explica bem em português constrói audiência e reputação enquanto aprende. Ensinar é a forma mais rápida de dominar.", "Publique em português"),
        MQ("O projeto final ideal deve ser:", ["Uma cópia de tutorial famoso", "Um problema real, com ciclo completo e limitações honestas", "O maior modelo possível", "Secreto até a formatura"], 1, "Realidade + honestidade + demo: a assinatura do profissional.")
      ])
    ],
    quiz: [
      Q("Qual é a principal fronteira técnica atual dos modelos de linguagem?", ["Fazer modelos menores, sempre", "Confiabilidade e calibração (saber quando erram)", "Eliminar tokens", "Treinar sem dados"], 1, "Capacidade chegou; confiança é o gargalo."),
      MATCH("Associe carreira ao cerne do trabalho:", [["Cientista de dados", "Perguntas de negócio traduzidas em dados e modelos"], ["Engenheiro de ML", "Sistemas de treino/deploy/monitoramento"], ["Pesquisador", "Novos algoritmos na fronteira"], ["Especialista em LLMs", "Prompts, RAG e agentes em produção"]], "Quatro trilhas, quatro alegrias diárias distintas."),
      TF("O AI Act europeu regula a IA com obrigações proporcionais ao risco da aplicação.", true, "Risco inaceitável → proibido; alto → auditoria pesada."),
      FILL("Construir pipelines de treino, deploy e monitoramento é o trabalho do engenheiro de ______", "ML", "Machine Learning Engineering: ML em produção."),
      Q("A melhor estratégia pós-fundamentos é:", ["Acumular certificados sem praticar", "Publicar projetos completos com deploy e documentação", "Trocar de framework toda semana", "Ignorar estatística"], 1, "Evidência pública > lista de cursos."),
      ORD("Ordene um roteiro de estudos sólido:", ["Dominar estatística e álgebra aplicadas", "Aprofundar um framework (ex.: PyTorch) com papers clássicos", "Projetos completos com deploy público", "Contribuir/ler pesquisa atual continuamente"], "Fundação → ferramenta → obra → comunidade."),
      TF("No Brasil, o marco regulatório da IA está consolidado e em vigor pleno há anos.", false, "A discussão legislativa brasileira ainda está em curso — acompanhe."),
      Q("Uma pergunta ética obrigatória antes de colocar um modelo em produção é:", ["Qual a cor do logo?", "Quem é prejudicado se o modelo errar, e há recurso/explicação?", "Qual o tamanho do notebook?", "Quem inventou a palavra IA?"], 1, "Impacto, recurso e explicação: o mínimo ético."),
      Q("Publicar conteúdo de IA em português é vantajoso porque:", ["Não há interesse no Brasil", "O ecossistema em português é escasso — quem ensina bem se destaca e aprende mais", "Evita estudar", "Substitui projetos"], 1, "Ensinar consolida o domínio e constrói reputação."),
      Q("Um projeto final forte se reconhece por:", ["Acurácia de 100% no treino", "Problema real, avaliação honesta e limitações documentadas", "Usar o modelo da moda", "Não ter demo"], 1, "Honestidade técnica é o selo do profissional.")
    ]
  }
];

/* =====================================================================
   OBJETO FINAL — NEUROMIND_DATA
   (mesma estrutura consumida por app.js, progress.js, quiz.js etc.)
   ===================================================================== */
const NEUROMIND_DATA = {
  modules: MODULES,
  achievements: ACHIEVEMENTS,
  levels: LEVELS,
  totalLessons: MODULES.reduce((acc, m) => acc + m.lessons.length, 0),
  totalQuestions: MODULES.reduce((acc, m) => acc + m.quiz.length, 0)
};

/* expõe globalmente para os demais scripts (sem módulos ES, por simplicidade) */
if (typeof window !== "undefined") {
  window.NEUROMIND_DATA = NEUROMIND_DATA;
}
