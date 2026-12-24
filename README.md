# 🧠 NeuroMind Academy

> **Domine Inteligência Artificial. Do Zero ao Mestre.**

A plataforma de ensino de IA mais completa e interativa da internet — 100% gratuita,
100% prática, sem frameworks pesados: HTML5 semântico, CSS3 com design system próprio
e JavaScript vanilla moderno. Todo o progresso do aluno fica salvo no navegador
(LocalStorage).

## 🚀 Como rodar

Não há build nem dependências. Sirva a raiz do projeto com qualquer servidor estático:

```bash
python3 -m http.server 8000
# ou: npx serve .
```

Depois abra `http://localhost:8000`. (Funciona também abrindo `index.html` direto,
mas um servidor local evita restrições de `file://`.)

## 🗂️ Estrutura

```
/neuromind-academy
├── index.html          Landing page (hero animado, trilha de 12 módulos, mini-perceptron)
├── dashboard.html      Painel do aluno (XP, streak, módulos, conquistas, ranking)
├── curso.html          Sala de aula (sidebar, minimapa, widgets interativos, mini-quizzes)
├── playground.html     Laboratório Neural — 7 experimentos interativos
├── quizzes.html        Avaliações (120 questões em 5 formatos)
├── certificado.html    Certificado em canvas (PNG / PDF / compartilhar)
├── css/
│   ├── global.css      Reset, variáveis e tipografia
│   ├── components.css  Botões, cards, modais, toasts, tabs, quiz…
│   ├── layout.css      Header, hero, timeline, dashboard, aula, footer, breakpoints
│   ├── animations.css  Keyframes, reveals, tilt, confetes
│   └── themes.css      Tema claro + transições suaves
├── js/
│   ├── data.js         Todo o conteúdo: 12 módulos, 65 lições, 120 questões, níveis e conquistas
│   ├── app.js          Inicialização, header/footer, tema, toasts, renderizador de lições
│   ├── progress.js     LocalStorage: XP, níveis, streak, conquistas, certificado
│   ├── quiz.js         Motor de quizzes (embaralha questões e alternativas)
│   ├── playground.js   Os 7 experimentos + mini-perceptron da landing
│   ├── certificates.js Certificado em canvas com código de verificação
│   └── animations.js   Rede neural do hero, contadores, tilt, sons, Konami Code
└── assets/             Ícones SVG inline (sem dependências externas)
```

## 📚 Conteúdo

- **12 módulos** — Fundamentos · Matemática · Python · Machine Learning · Algoritmos
  Clássicos · Redes Neurais · Deep Learning Avançado · NLP · Visão Computacional ·
  IA Generativa/LLMs · IA na Prática · Futuro e Carreira
- **65 lições** com texto, analogias, código com destaque de sintaxe e cópia,
  verificações rápidas e widgets interativos (matrizes, ativações, overfitting,
  regressão ao vivo, matriz de confusão…)
- **120 questões** (múltipla escolha, V/F, ordenação, complete-o-código e associação),
  embaralhadas a cada tentativa, com explicação questão a questão
- **Laboratório Neural** com 7 experimentos funcionais: Perceptron Visual,
  Gradient Descent, Rede Neural Builder (backpropagation real), Tokenizador (com BPE),
  Filtros CNN (com upload de imagem), Classificador ao Vivo (KNN/SVM/Árvore) e
  Gerador de Texto Markov com temperatura

## 🎮 Gamificação

- **XP** por lição (+10), quiz 70%+ (+25) e 100% (+50), módulo completo (+100),
  experimento (+30), primeira visita do dia (+5) e bônus de streak (+20/+50)
- **11 níveis** de “Curioso Digital” a “Mestre Supremo da IA”
- **12 conquistas**, incluindo os easter eggs: Konami Code (↑↑↓↓←→←→BA),
  10 cliques no logo e 5 horas de estudo (“Maratonista”)

## 🎓 Certificado

Libera ao concluir os 12 módulos (100%) e acertar 70%+ em todos os quizzes.
Desenhado em canvas (1600×1130): moldura em gradiente, nome do aluno, estatísticas,
QR decorativo determinístico e código de verificação único derivado do progresso.
Exporta como **PNG**, **PDF** (via impressão) ou compartilhamento nativo.

## ♿ Acessibilidade & responsividade

WCAG 2.1 AA: navegação por teclado, `aria-labels`/roles, foco visível, skip-link,
contraste nos dois temas e respeito a `prefers-reduced-motion`. Mobile-first:
320px (drawer de aula, cards empilhados, alvos de toque ≥44px) até 4K.
