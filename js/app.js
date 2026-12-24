/* =====================================================================
   NEUROMIND ACADEMY — app.js
   Inicialização global: header/footer, tema, toasts, modais, tabs,
   timer de estudo, easter eggs e o renderizador de lições (curso.html)
   com widgets interativos embutidos.
   ===================================================================== */
(function (global) {
  "use strict";

  const D = global.NEUROMIND_DATA;
  const P = global.NMProgress;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ================= Toasts ================= */
  const NMToast = {
    show(title, message, type, icon) {
      const root = document.getElementById("toast-root");
      if (!root) return;
      const el = document.createElement("div");
      el.className = "toast " + (type || "info");
      el.setAttribute("role", "status");
      el.innerHTML =
        '<div style="font-size:1.35rem;line-height:1" aria-hidden="true">' + (icon || "💬") + "</div>" +
        "<div style=\"flex:1;min-width:0\"><strong></strong><p></p></div>" +
        '<button aria-label="Fechar notificação" style="font-size:1rem;padding:.2rem .4rem;color:var(--text-2)">✕</button>';
      el.querySelector("strong").textContent = title || "";
      el.querySelector("p").textContent = message || "";
      const kill = () => { el.classList.add("leaving"); setTimeout(() => el.remove(), 320); };
      el.querySelector("button").addEventListener("click", kill);
      root.appendChild(el);
      setTimeout(kill, 4200);
      // limite de toasts simultâneas (não poluir a tela)
      while (root.children.length > 4) root.firstChild.remove();
    }
  };
  global.NMToast = NMToast;

  /* ================= Modais ================= */
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    const first = m.querySelector("input, button:not(.modal-close), [href]");
    if (first) setTimeout(() => first.focus(), 120);
    m.addEventListener("pointerdown", backdropClose);
    document.addEventListener("keydown", escClose);
  }
  function closeModal(id) {
    const m = typeof id === "string" ? document.getElementById(id) : id;
    if (!m) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    m.removeEventListener("pointerdown", backdropClose);
    document.removeEventListener("keydown", escClose);
  }
  function backdropClose(e) { if (e.target === e.currentTarget) closeModal(e.currentTarget); }
  function escClose(e) { if (e.key === "Escape") $$(".modal-backdrop.open").forEach(closeModal); }

  /* ================= XP flutuante sobre a pílula ================= */
  function xpFloatAtPill(text) {
    const pill = $("[data-xp-pill]");
    if (!pill) return;
    const r = pill.getBoundingClientRect();
    const el = document.createElement("div");
    el.className = "xp-float";
    el.textContent = text;
    el.style.left = (r.left + r.width / 2 - 30) + "px";
    el.style.top = (r.top - 6) + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1350);
  }
  function xpFloatAt(el, text) {
    if (!el) return xpFloatAtPill(text);
    const r = el.getBoundingClientRect();
    const f = document.createElement("div");
    f.className = "xp-float";
    f.textContent = text;
    f.style.left = (r.left + r.width / 2 - 30) + "px";
    f.style.top = (r.top - 4) + "px";
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1350);
  }

  /* ================= Header / Footer ================= */
  const NAV = [
    { href: "index.html", label: "Início", page: "index" },
    { href: "dashboard.html", label: "Dashboard", page: "dashboard" },
    { href: "curso.html", label: "Aulas", page: "curso" },
    { href: "playground.html", label: "Laboratório", page: "playground" },
    { href: "quizzes.html", label: "Quizzes", page: "quizzes" },
    { href: "certificado.html", label: "Certificado", page: "certificado" }
  ];

  function currentPage() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const page = file.replace(".html", "");
    return page === "" ? "index" : page;
  }

  const LOGO_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="5" cy="6" r="2.2" fill="#fff"/><circle cx="12" cy="4" r="2" fill="#fff" opacity=".85"/><circle cx="19" cy="7" r="2.2" fill="#fff"/><circle cx="8" cy="12" r="2.4" fill="#fff"/><circle cx="17" cy="13" r="2.6" fill="#fff"/><circle cx="12" cy="19" r="2.2" fill="#fff" opacity=".9"/><path d="M6.5 7.5 10.5 11M13.5 5.5 17 6M7 8.5 10 17M14 5.8 16 11M10 12.8 11 17M14.8 13.5l-1.8 4" stroke="rgba(255,255,255,.75)" stroke-width="1.2"/></svg>';

  function buildHeader() {
    const slot = document.getElementById("site-header");
    if (!slot) return;
    const page = currentPage();
    const links = NAV.map(n =>
      '<a href="' + n.href + '"' + (n.page === page ? ' class="active" aria-current="page"' : "") + ">" + n.label + "</a>"
    ).join("");
    slot.innerHTML =
      '<header class="header" id="main-header"><div class="container header-inner">' +
      '<a class="logo" href="index.html" id="logo-link" aria-label="NeuroMind Academy — página inicial">' +
      '<span class="logo-mark">' + LOGO_SVG + "</span>" +
      '<span class="logo-name">NEURO<em>MIND</em></span></a>' +
      '<nav class="nav" aria-label="Navegação principal">' + links + "</nav>" +
      '<span class="xp-pill" data-xp-pill title="Seu XP total">⚡ 0 XP</span>' +
      '<button class="theme-toggle" id="theme-toggle" aria-label="Alternar tema claro/escuro" title="Alternar tema">' +
      '<span class="theme-icon-moon" aria-hidden="true">🌙</span><span class="theme-icon-sun" aria-hidden="true">☀️</span></button>' +
      '<button class="hamburger" id="hamburger" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      "</div></header>" +
      '<nav class="mobile-nav" id="mobile-nav" aria-label="Menu móvel">' +
      NAV.map(n => '<a href="' + n.href + '"' + (n.page === page ? ' class="active"' : "") + ">" + n.label + "</a>").join("") +
      "</nav>";

    $("#theme-toggle").addEventListener("click", () => {
      P.toggleTheme();
      NMToast.show(P.getTheme() === "light" ? "☀️ Modo claro" : "🌙 Modo escuro", "Preferência salva neste navegador.", "info", "🎨");
    });
    const ham = $("#hamburger");
    ham.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      ham.setAttribute("aria-expanded", String(open));
      ham.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    $$("#mobile-nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

    // sombra do header ao rolar
    const header = $("#main-header");
    global.addEventListener("scroll", NMAnim.debounce(() => {
      header.classList.toggle("scrolled", global.scrollY > 8);
    }, 40), { passive: true });

    // easter egg: clicar 10x no logo
    let logoClicks = 0, logoTimer = null;
    $("#logo-link").addEventListener("click", e => {
      logoClicks++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 2500);
      if (logoClicks >= 10) {
        e.preventDefault();
        logoClicks = 0;
        P.unlockFlag("logoSecret");
        NMConfetti.burst({ count: 70 });
        NMSound.play("achievement");
        const msgs = [
          "“A melhor maneira de prever o futuro é criá-lo.” — Peter Drucker",
          "“Inteligência é a capacidade de se adaptar à mudança.” — Stephen Hawking",
          "Você clicou 10 vezes no logo e achou o segredo. Persistência também é uma forma de inteligência. 🧠",
          "“Não se preocupe com o que os computadores não podem fazer. Preocupe-se com o que eles podem.” — Freeman Dyson"
        ];
        NMToast.show("🥚 Segredo revelado!", msgs[Math.floor(Math.random() * msgs.length)], "achievement", "✨");
      }
    });
  }

  function buildFooter() {
    const slot = document.getElementById("site-footer");
    if (!slot) return;
    const social = (label, path) =>
      '<a href="#" aria-label="' + label + '" data-social="' + label + '"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + path + '"/></svg></a>';
    slot.innerHTML =
      '<footer class="footer"><div class="container">' +
      '<div class="footer-grid">' +
      "<div><a class=\"logo\" href=\"index.html\"><span class=\"logo-mark\">" + LOGO_SVG + "</span><span>NEURO<em>MIND</em></span></a>" +
      "<p class=\"mt-2\" style=\"font-size:.92rem\">A plataforma de ensino de Inteligência Artificial mais interativa da internet — 100% gratuita, prática e feita para você dominar o futuro.</p>" +
      '<div class="socials">' +
      social("GitHub", "M12 .5C5.7.5.5 5.7.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28 1.06 3.55 2.68 1.03.01.73.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z") +
      social("YouTube", "M23 7.5a3 3 0 0 0-2.12-2.14C19 4.86 12 4.86 12 4.86s-7 0-8.88.5A3 3 0 0 0 1 7.5 31 31 0 0 0 .54 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.12 2.14c1.88.5 8.88.5 8.88.5s7 0 8.88-.5A3 3 0 0 0 23 16.5 31 31 0 0 0 23.46 12 31 31 0 0 0 23 7.5zM9.75 15.5v-7L16.5 12l-6.75 3.5z") +
      social("X (Twitter)", "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z") +
      social("LinkedIn", "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z") +
      "</div></div>" +
      "<div><h4>Plataforma</h4><ul>" +
      '<li><a href="dashboard.html">Meu painel</a></li><li><a href="curso.html?modulo=1">Começar o Módulo 1</a></li>' +
      '<li><a href="playground.html">Laboratório Neural</a></li><li><a href="quizzes.html">Quizzes</a></li><li><a href="certificado.html">Certificado</a></li></ul></div>' +
      "<div><h4>Trilha</h4><ul>" +
      '<li><a href="curso.html?modulo=1">1 · Fundamentos</a></li><li><a href="curso.html?modulo=4">4 · Machine Learning</a></li>' +
      '<li><a href="curso.html?modulo=6">6 · Redes Neurais</a></li><li><a href="curso.html?modulo=10">10 · IA Generativa</a></li>' +
      '<li><a href="curso.html?modulo=12">12 · Futuro e Carreira</a></li></ul></div>' +
      "<div><h4>Recursos</h4><ul>" +
      '<li><a href="index.html#trilha">Trilha completa</a></li><li><a href="playground.html#perceptron">Perceptron visual</a></li>' +
      '<li><a href="playground.html#builder">Construtor de rede neural</a></li><li><a href="quizzes.html">Banco de questões</a></li></ul></div>' +
      "</div>" +
      '<p class="made">Feito com 🧠 e ☕ para a comunidade de IA · NeuroMind Academy © ' + new Date().getFullYear() + "</p>" +
      "</div></footer>";
    $$("[data-social]", slot).forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      NMToast.show(a.getAttribute("data-social"), "Link-placeholder de demonstração — conecte suas redes reais aqui.", "info", "🔗");
    }));
  }

  /* ================= Modal de boas-vindas (nome) ================= */
  function ensureNameModal() {
    if (P.getName()) return;
    openModal("name-modal");
  }
  function initNameModal() {
    const form = document.getElementById("name-form");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      const input = document.getElementById("student-name");
      const name = input.value.trim();
      if (name.length < 2) {
        NMToast.show("Ops!", "Digite um nome com pelo menos 2 letras para continuar.", "error", "⚠️");
        input.focus();
        return;
      }
      P.setName(name);
      closeModal("name-modal");
      NMToast.show("Bem-vindo(a), " + name.split(" ")[0] + "! 👋", "Sua jornada na NeuroMind Academy começou. Bons estudos!", "success", "🎓");
      NMSound.play("ding");
      const evt = new CustomEvent("nm:name-set", { detail: { name } });
      global.dispatchEvent(evt);
    });
  }

  /* ================= Tabs genéricas ================= */
  const tabCallbacks = {};
  function initTabs(root) {
    root = root || document;
    $$(".tabs[data-tabs]", root).forEach(wrap => {
      const btns = $$(".tab-btn", wrap);
      const panelsScope = wrap.parentElement;
      const indicator = $(".tab-indicator", wrap);
      function activate(btn, silent) {
        btns.forEach(b => b.classList.toggle("active", b === btn));
        const target = btn.getAttribute("data-tab");
        $$(".tab-panel[data-panel]", panelsScope).forEach(p => {
          p.classList.toggle("active", p.getAttribute("data-panel") === target);
        });
        if (indicator) {
          indicator.style.left = btn.offsetLeft + "px";
          indicator.style.width = btn.offsetWidth + "px";
        }
        if (!silent && tabCallbacks[target]) tabCallbacks[target]();
      }
      btns.forEach(b => b.addEventListener("click", () => activate(b)));
      const active = btns.find(b => b.classList.contains("active")) || btns[0];
      if (active) requestAnimationFrame(() => activate(active, true));
      global.addEventListener("resize", NMAnim.debounce(() => { if (active) activate($(".tab-btn.active", wrap) || active, true); }, 150));
    });
    // âncora inicial: playground.html#perceptron etc.
    const hash = location.hash.replace("#", "");
    if (hash) {
      const btn = $('.tab-btn[data-tab="' + hash + '"]');
      if (btn) setTimeout(() => btn.click(), 60);
    }
  }
  function onTab(name, fn) { tabCallbacks[name] = fn; }

  /* ================= Timer de estudo ================= */
  let studyBuffer = 0;
  function initStudyTimer() {
    setInterval(() => {
      if (document.visibilityState !== "visible") return;
      studyBuffer++;
      if (studyBuffer >= 15) {
        P.addStudySeconds(studyBuffer);
        studyBuffer = 0;
        P.markTimeFlags();
        const el = document.getElementById("study-timer-live");
        if (el) el.textContent = formatDuration(P.state.studySeconds);
      }
    }, 1000);
    global.addEventListener("beforeunload", () => { if (studyBuffer) P.addStudySeconds(studyBuffer); });
  }
  function formatDuration(sec) {
    sec = Math.floor(sec || 0);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (h > 0) return h + "h " + m + "min";
    if (m > 0) return m + "min " + s + "s";
    return s + "s";
  }

  /* ================= Timeline da landing ================= */
  function buildTimeline(container) {
    if (!container) return;
    container.innerHTML = D.modules.map((m, i) => {
      const last = m.lessons[m.lessons.length - 1];
      const topics = m.lessons.map(l => "<li>" + escapeHtml(l.title) + "</li>").join("");
      return (
        '<div class="timeline-item reveal' + (i % 2 ? " reveal-delay-1" : "") + '">' +
        '<div class="timeline-node" aria-hidden="true">' + m.icon + "</div>" +
        '<article class="card timeline-card" tabindex="0" role="button" aria-expanded="false" data-mod="' + m.id + '">' +
        '<div class="tc-head"><span class="chip">MÓDULO ' + m.id + '</span><h3>' + escapeHtml(m.title) + "</h3>" +
        '<span class="chip chip-accent">' + m.lessons.length + " lições</span>" +
        '<span class="chev" aria-hidden="true">▾</span></div>' +
        '<p class="mt-1">' + escapeHtml(m.description) + "</p>" +
        '<div class="tc-body"><ul class="tc-lessons">' + topics + "</ul>" +
        '<p class="mt-2"><a class="btn btn-secondary btn-sm" href="curso.html?modulo=' + m.id + '">Estudar módulo ' + m.id + " →</a></p></div>" +
        "</article></div>"
      );
    }).join("");

    $$(".timeline-card", container).forEach(card => {
      function toggle() {
        const item = card.parentElement;
        const open = item.classList.toggle("open");
        card.setAttribute("aria-expanded", String(open));
      }
      card.addEventListener("click", e => { if (!e.target.closest("a")) toggle(); });
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
    NMAnim.initReveal(container);
  }

  /* ================= Escape + highlight de código ================= */
  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  const PY_KEYWORDS = ["import", "from", "def", "return", "for", "while", "if", "elif", "else", "in", "not", "and", "or", "class", "None", "True", "False", "lambda", "with", "as", "pass", "break", "continue", "print"];
  function highlightCode(code, lang) {
    let html = escapeHtml(code);
    if (lang !== "python") return html;
    // tokenização em passada única para não aninhar spans
    const pattern = new RegExp(
      "(#[^\\n]*)" +                              // comentário
      "|(\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'\\\\]|\\\\.)*')" + // strings
      "|\\b(" + PY_KEYWORDS.join("|") + ")\\b" +   // palavras-chave
      "|\\b(\\d+(?:\\.\\d+)?)\\b" +               // números
      "|([A-Za-z_][\\w]*)(?=\\s*\\()",             // chamadas de função
      "g"
    );
    html = html.replace(pattern, (m, com, str, kw, num, fn) => {
      if (com) return '<span class="tok-com">' + com + "</span>";
      if (str) return '<span class="tok-str">' + str + "</span>";
      if (kw) return '<span class="tok-kw">' + kw + "</span>";
      if (num) return '<span class="tok-num">' + num + "</span>";
      if (fn) return '<span class="tok-fn">' + fn + "</span>";
      return m;
    });
    return html;
  }

  function codeBlockHTML(section) {
    const id = "code-" + Math.random().toString(36).slice(2, 8);
    return (
      '<div style="position:relative">' +
      '<pre class="code-block" data-lang="' + escapeHtml(section.language || "código") + '" id="' + id + '">' +
      highlightCode(section.code, section.language) +
      "</pre>" +
      '<button class="copy-btn" data-copy="' + id + '" aria-label="Copiar código">📋 Copiar</button></div>'
    );
  }
  function initCopyButtons(root) {
    $$("[data-copy]", root).forEach(btn => {
      btn.addEventListener("click", async () => {
        const pre = document.getElementById(btn.getAttribute("data-copy"));
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.innerText);
          btn.textContent = "✓ Copiado!";
          NMToast.show("Código copiado!", "Cole onde quiser e continue praticando.", "success", "📋");
        } catch (e) {
          NMToast.show("Não foi possível copiar", "Selecione o código manualmente (Ctrl+C).", "error", "⚠️");
        }
        setTimeout(() => { btn.textContent = "📋 Copiar"; }, 1800);
      });
    });
  }

  /* =====================================================================
     RENDERIZADOR DE LIÇÕES (curso.html)
     ===================================================================== */
  const QUIZ_EXP_ID = { perceptron: "perceptron", gradient: "gradient", builder: "builder", tokenizer: "tokenizer", cnn: "cnn", classifier: "classifier", generator: "generator" };
  const PLAYGROUND_LABELS = {
    perceptron: "Perceptron Visual", gradient: "Gradient Descent", builder: "Rede Neural Builder",
    tokenizer: "Tokenizador", cnn: "Filtros CNN", classifier: "Classificador ao Vivo", generator: "Gerador de Texto"
  };

  function flattenedNav(moduleId, lessonId) {
    const flat = P.allLessonsFlat();
    const idx = flat.findIndex(x => x.lesson.id === lessonId);
    return {
      flat,
      idx,
      prev: idx > 0 ? flat[idx - 1] : null,
      next: idx < flat.length - 1 ? flat[idx + 1] : null
    };
  }

  function renderInteractive(section) {
    const wrap = document.createElement("div");
    wrap.className = "card card-glass";
    wrap.style.margin = "1.4rem 0";
    if (section.title) {
      const h = document.createElement("h4");
      h.textContent = "🧪 " + section.title;
      h.style.marginBottom = ".9rem";
      wrap.appendChild(h);
    }
    const body = document.createElement("div");
    wrap.appendChild(body);
    const comp = section.component;
    const data = section.data || {};

    if (comp === "timeline") {
      body.innerHTML = '<div class="timeline" style="padding-left:2.2rem">' +
        (data.items || []).map(it =>
          '<div class="timeline-item" style="margin-bottom:.9rem"><div class="timeline-node" style="left:calc(-2.2rem + 1px);width:36px;height:36px;font-size:.8rem;font-weight:900;color:var(--accent)">' +
          escapeHtml(String(it.year).slice(2)) + "</div>" +
          '<div class="card" style="padding:1rem 1.2rem"><strong>' + escapeHtml(it.year) + " — " + escapeHtml(it.title) + "</strong><p style=\"font-size:.92rem\">" + escapeHtml(it.text) + "</p></div></div>"
        ).join("") + "</div>";
    } else if (comp === "diagram") {
      body.innerHTML = '<div class="grid-2">' + (data.items || []).map(it =>
        '<div class="card" style="padding:1.1rem 1.2rem"><h4 style="font-size:1.02rem;margin-bottom:.4rem">' + escapeHtml(it.title) + '</h4><p style="font-size:.92rem">' + escapeHtml(it.text) + "</p></div>"
      ).join("") + "</div>";
    } else if (comp === "matrix") {
      const A = data.a || [[1, 2], [3, 4]], B = data.b || [[5, 6], [7, 8]];
      const C = A.map(row => B[0].map((_, j) => row.reduce((s, v, k) => s + v * B[k][j], 0)));
      const cell = v => '<span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin:2px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border-strong);font-family:var(--font-mono);font-weight:700">' + v + "</span>";
      const mat = M => '<div>' + M.map(r => "<div>" + r.map(cell).join("") + "</div>").join("") + "</div>";
      const calc = A[0].map((v, k) => v + "×" + B[k][0]).join(" + ") + " = <strong>" + C[0][0] + "</strong>";
      body.innerHTML =
        '<div class="flex flex-center gap-2 wrap" style="padding:.5rem 0">' + mat(A) + "<span style=\"font-size:1.6rem;font-weight:900\">×</span>" + mat(B) +
        "<span style=\"font-size:1.6rem;font-weight:900\">=</span>" + mat(C) + "</div>" +
        '<p style="font-size:.92rem">Cada célula do resultado é o <strong>produto escalar</strong> de uma linha de A com uma coluna de B. Exemplo (primeira célula): ' + calc + ".</p>";
    } else if (comp === "activations") {
      body.appendChild(mkCanvas(560, 240));
      drawActivations(body.querySelector("canvas"));
      body.insertAdjacentHTML("beforeend", '<p style="font-size:.92rem" class="mt-1"><span class="legend-dot" style="background:#8B5CF6"></span>ReLU · <span class="legend-dot" style="background:#06D6A0"></span>Sigmoide · <span class="legend-dot" style="background:#F59E0B"></span>Tanh — arraste o mouse sobre o gráfico para ler valores.</p>');
    } else if (comp === "loss-curves") {
      body.appendChild(mkCanvas(560, 220));
      drawLossCurves(body.querySelector("canvas"));
    } else if (comp === "neuron") {
      buildNeuronWidget(body, data);
    } else if (comp === "overfit") {
      buildOverfitWidget(body);
    } else if (comp === "regression") {
      buildRegressionWidget(body);
    } else if (comp === "confusion") {
      const tp = data.tp || 80, fp = data.fp || 10, fn = data.fn || 20, tn = data.tn || 90;
      const prec = tp + fp ? Math.round(tp / (tp + fp) * 100) : 0;
      const rec = tp + fn ? Math.round(tp / (tp + fn) * 100) : 0;
      const f1 = prec + rec ? Math.round(2 * prec * rec / (prec + rec)) : 0;
      const cellBox = (label, val, color) =>
        '<div style="padding:1rem;border-radius:12px;text-align:center;background:' + color + ';border:1px solid var(--border-strong)"><div style="font-size:1.5rem;font-weight:900">' + val +
        '</div><div style="font-size:.8rem;font-weight:700">' + label + "</div></div>";
      body.innerHTML =
        '<div class="grid-2" style="gap:.7rem">' +
        cellBox("Verdadeiros positivos (TP)", tp, "rgba(16,185,129,.18)") +
        cellBox("Falsos positivos (FP)", fp, "rgba(245,158,11,.16)") +
        cellBox("Falsos negativos (FN)", fn, "rgba(239,68,68,.16)") +
        cellBox("Verdadeiros negativos (TN)", tn, "rgba(108,58,237,.14)") +
        "</div>" +
        '<p class="mt-2" style="font-size:.95rem">Precisão = TP/(TP+FP) = <strong>' + prec + '%</strong> · Recall = TP/(TP+FN) = <strong>' + rec +
        '%</strong> · F1 = <strong>' + f1 + '%</strong>. Mexa nos exemplos do seu dia a dia: em saúde, FN é o erro a evitar; em spam agressivo, FP.</p>';
    } else if (comp === "playground-link") {
      const btns = (data.buttons || []).map(id =>
        '<a class="btn btn-primary btn-sm" href="playground.html#' + id + '">🧪 ' + (PLAYGROUND_LABELS[id] || id) + " →</a>"
      ).join(" ");
      body.innerHTML = "<p class=\"mb-2\">Esta ideia ganha vida no <strong>Laboratório Neural</strong> — experimentos interativos com +30 XP cada:</p><div class=\"flex gap-1 wrap\">" + btns + "</div>";
    } else {
      body.innerHTML = "<p>Componente interativo: " + escapeHtml(comp) + ".</p>";
    }
    return wrap;
  }

  function mkCanvas(w, h) {
    const c = document.createElement("canvas");
    c.className = "playground-canvas";
    c.width = w; c.height = h;
    c.style.marginTop = ".4rem";
    return c;
  }

  function drawActivations(canvas) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height, pad = 44;
    const X = x => pad + ((x + 5) / 10) * (W - pad * 2);
    const Y = y => H / 2 - (y / 4.4) * (H / 2 - pad);
    const fns = [
      { f: x => Math.max(0, x), c: "#8B5CF6", name: "relu" },
      { f: x => 1 / (1 + Math.exp(-x)), c: "#06D6A0", name: "sigmoid" },
      { f: x => Math.tanh(x), c: "#F59E0B", name: "tanh" }
    ];
    function draw(hoverX) {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(148,163,184,.35)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad, H / 2); ctx.lineTo(W - pad, H / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(0), pad); ctx.lineTo(X(0), H - pad); ctx.stroke();
      ctx.fillStyle = "#94A3B8"; ctx.font = "12px Inter, sans-serif";
      ctx.fillText("x →", W - pad - 26, H / 2 - 8);
      fns.forEach(fn => {
        ctx.strokeStyle = fn.c; ctx.lineWidth = 3; ctx.setLineDash(fn.name === "relu" ? [] : []);
        ctx.beginPath();
        for (let px = 0; px <= 200; px++) {
          const x = -5 + px / 20;
          const yy = fn.f(x);
          const cx = X(x), cy = Y(yy);
          if (px === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
        }
        ctx.stroke();
        ctx.fillStyle = fn.c; ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText(fn.name, X(3.4), Y(fn.f(3.4)) - 8);
      });
      ctx.setLineDash([]);
      if (typeof hoverX === "number") {
        const x = -5 + ((hoverX - pad) / (W - pad * 2)) * 10;
        ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(hoverX, pad); ctx.lineTo(hoverX, H - pad); ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = "12px Inter, sans-serif";
        fns.forEach((fn, i) => {
          ctx.fillStyle = fn.c;
          ctx.fillText(fn.name + "(" + x.toFixed(1) + ") = " + fn.f(x).toFixed(2), pad + 8, 22 + i * 18);
        });
      }
    }
    draw();
    canvas.addEventListener("pointermove", e => {
      const r = canvas.getBoundingClientRect();
      draw((e.clientX - r.left) * (canvas.width / r.width));
    });
    canvas.addEventListener("pointerleave", () => draw());
  }

  function drawLossCurves(canvas) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const panels = [
      { title: "Quadrática (regressão)", f: x => x * x * .6, c: "#8B5CF6" },
      { title: "Absoluta (robusta)", f: x => Math.abs(x) * 1.6, c: "#F59E0B" },
      { title: "Platô (classificação)", f: x => Math.log(1 + Math.exp(-x * 1.4)) * 2.2, c: "#06D6A0" }
    ];
    const pw = W / 3;
    panels.forEach((p, i) => {
      const ox = i * pw, padT = 34, padB = 26, padX = 22;
      const X = x => ox + padX + ((x + 3) / 6) * (pw - padX * 2);
      const maxY = Math.max(p.f(-3), p.f(3), p.f(0)) * 1.15;
      const Y = y => H - padB - (y / maxY) * (H - padT - padB);
      ctx.strokeStyle = p.c; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let px = 0; px <= 120; px++) {
        const x = -3 + px / 20;
        const cx = X(x), cy = Y(Math.min(p.f(x), maxY));
        if (px === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
      ctx.fillStyle = "#E2E8F0"; ctx.font = "bold 12px Inter, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(p.title, ox + pw / 2, 20);
      ctx.strokeStyle = "rgba(148,163,184,.4)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(ox + padX, H - padB); ctx.lineTo(ox + pw - padX, H - padB); ctx.stroke();
      ctx.textAlign = "left";
    });
  }

  function buildNeuronWidget(body, data) {
    const q = (sel) => body.querySelector(sel);
    const inputs = data.inputs || [0.8, -0.4];
    const w0 = (data.weights || [1.2, 0.7]).slice();
    body.innerHTML =
      '<div class="grid-2" style="gap:1.2rem;align-items:start">' +
      "<div>" +
      sliderRow("w1", "Peso w₁ (confiança em x₁)", -3, 3, 0.1, w0[0]) +
      sliderRow("w2", "Peso w₂ (confiança em x₂)", -3, 3, 0.1, w0[1]) +
      sliderRow("bias", "Viés b (limiar de entusiasmo)", -2, 2, 0.1, data.bias != null ? data.bias : 0.1) +
      "</div>" +
      '<div><div class="equacao" id="neuron-eq"></div>' +
      '<div style="margin-top:1rem"><div class="progress-label"><span>Saída (sigmoide)</span><span class="pct" id="neuron-out"></span></div>' +
      '<div class="progress-track"><div class="progress-bar" id="neuron-bar"></div></div>' +
      '<p class="mt-1" style="font-size:.9rem">Mude os pesos e observe: pesos são \u201c[a]creditar\u201d em cada evidência. Treinar uma rede é exatamente isto — milhões de vezes, guiado pelo erro.</p></div></div></div>';
    function sliderRow(id, label, min, max, step, val) {
      return '<div class="control-card" style="padding:.9rem 0;border-bottom:1px solid var(--border)">' +
        '<h4 style="font-size:.95rem;margin-bottom:.5rem">' + label + '</h4>' +
        '<div class="slider-row"><input type="range" class="slider" id="n-' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-label="' + label + '">' +
        '<span class="val" id="n-' + id + '-v">' + Number(val).toFixed(1) + "</span></div></div>";
    }
    function update() {
      const w1 = Number(q("#n-w1").value), w2 = Number(q("#n-w2").value), b = Number(q("#n-bias").value);
      ["w1", "w2", "bias"].forEach(k => { q("#n-" + k + "-v").textContent = Number(q("#n-" + k).value).toFixed(1); });
      const z = w1 * inputs[0] + w2 * inputs[1] + b;
      const a = 1 / (1 + Math.exp(-z));
      q("#neuron-eq").textContent = "z = " + w1.toFixed(1) + "·(" + inputs[0] + ") + " + w2.toFixed(1) + "·(" + inputs[1] + ") + " + b.toFixed(1) + " = " + z.toFixed(2) + " → a = " + a.toFixed(3);
      q("#neuron-out").textContent = (a * 100).toFixed(0) + "%";
      q("#neuron-bar").style.width = (a * 100).toFixed(1) + "%";
    }
    ["n-w1", "n-w2", "n-bias"].forEach(id => q("#" + id).addEventListener("input", update));
    update();
  }

  function polyfit(xs, ys, deg) {
    const n = deg + 1;
    const A = [];
    for (let i = 0; i < n; i++) {
      A.push([]);
      for (let j = 0; j < n; j++) {
        let s = 0;
        for (let k = 0; k < xs.length; k++) s += Math.pow(xs[k], i + j);
        A[i].push(s);
      }
      let t = 0;
      for (let k = 0; k < xs.length; k++) t += ys[k] * Math.pow(xs[k], i);
      A[i].push(t);
    }
    // eliminação gaussiana
    for (let i = 0; i < n; i++) {
      let piv = i;
      for (let r = i; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
      const tmp = A[i]; A[i] = A[piv]; A[piv] = tmp;
      const div = A[i][i] || 1e-9;
      for (let j = i; j <= n; j++) A[i][j] /= div;
      for (let r = 0; r < n; r++) {
        if (r === i) continue;
        const f = A[r][i];
        for (let j = i; j <= n; j++) A[r][j] -= f * A[i][j];
      }
    }
    return A.map(row => row[n]);
  }

  function buildOverfitWidget(body) {
    const q = (sel) => body.querySelector(sel);
    body.innerHTML =
      '<div class="slider-row" style="margin-bottom:.8rem"><label for="of-deg" style="font-weight:700;min-width:170px">Grau do polinômio</label>' +
      '<input type="range" class="slider" id="of-deg" min="1" max="9" step="1" value="1" aria-label="Grau do polinômio">' +
      '<span class="val" id="of-deg-v">1</span></div>' +
      '<div id="of-canvas-wrap"></div>' +
      '<p id="of-msg" style="font-size:.92rem;margin-top:.6rem"></p>';
    const canvas = mkCanvas(560, 260);
    q("#of-canvas-wrap").appendChild(canvas);
    const ctx = canvas.getContext("2d");
    // pontos: seno + ruído (semente fixa para parecer sempre igual)
    let seed = 42;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const pts = [];
    for (let i = 0; i < 22; i++) {
      const x = -3 + (6 * i) / 21;
      pts.push({ x, y: Math.sin(x) * 1.4 + (rnd() - .5) * 1.1 });
    }
    function draw() {
      const deg = Number(q("#of-deg").value);
      q("#of-deg-v").textContent = deg;
      const W = canvas.width, H = canvas.height, pad = 36;
      const X = x => pad + ((x + 3.4) / 6.8) * (W - pad * 2);
      const Y = y => H / 2 - (y / 3.2) * (H / 2 - pad);
      const coef = polyfit(pts.map(p => p.x), pts.map(p => p.y), deg);
      const f = x => coef.reduce((s, c, i) => s + c * Math.pow(x, i), 0);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(148,163,184,.35)";
      ctx.beginPath(); ctx.moveTo(pad, H / 2); ctx.lineTo(W - pad, H / 2); ctx.stroke();
      // curva verdadeira
      ctx.strokeStyle = "rgba(6,214,160,.55)"; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
      ctx.beginPath();
      for (let px = 0; px <= 160; px++) {
        const x = -3.2 + px / 25;
        const cx = X(x), cy = Y(Math.sin(x) * 1.4);
        if (px === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      }
      ctx.stroke(); ctx.setLineDash([]);
      // ajuste
      ctx.strokeStyle = "#8B5CF6"; ctx.lineWidth = 3;
      ctx.beginPath();
      let started = false;
      for (let px = 0; px <= 220; px++) {
        const x = -3.2 + px / 34;
        const y = f(x);
        if (!isFinite(y) || Math.abs(y) > 6) { started = false; continue; }
        const cx = X(x), cy = Y(y);
        if (!started) { ctx.moveTo(cx, cy); started = true; } else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
      pts.forEach(p => {
        ctx.fillStyle = "#F59E0B";
        ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 4.5, 0, 7); ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,.5)"; ctx.lineWidth = 1; ctx.stroke();
      });
      ctx.fillStyle = "#94A3B8"; ctx.font = "12px Inter, sans-serif";
      ctx.fillText("pontos de treino", pad + 6, 20);
      ctx.fillStyle = "#8B5CF6"; ctx.fillText("ajuste (grau " + deg + ")", pad + 130, 20);
      ctx.fillStyle = "#06D6A0"; ctx.fillText("padrão real", pad + 268, 20);
      const msg = q("#of-msg");
      if (deg <= 2) msg.innerHTML = "<strong>Underfitting:</strong> o ajuste é grosso demais — perde o formato ondulado dos dados (tracejado verde). Erra até no treino.";
      else if (deg <= 5) msg.innerHTML = "<strong>Equilíbrio:</strong> o ajuste segue o padrão real sem perseguir o ruído de cada ponto. É aqui que vivem os bons modelos.";
      else msg.innerHTML = "<strong>Overfitting:</strong> a curva decora os pontos de treino (inclusive o ruído) e oscila maluca entre eles. Em dados novos, vai fracassar.";
    }
    q("#of-deg").addEventListener("input", draw);
    draw();
  }

  function buildRegressionWidget(body) {
    const q = (sel) => body.querySelector(sel);
    body.innerHTML =
      '<div id="reg-canvas-wrap"></div>' +
      '<p class="mt-1" style="font-size:.92rem">Clique no gráfico para adicionar pontos. A reta de mínimos quadrados se ajusta sozinha — arraste o mouse para explorar. <button class="btn btn-ghost btn-sm" id="reg-clear" type="button">Limpar pontos</button></p>' +
      '<div class="equacao mt-1" id="reg-eq">—</div>';
    const canvas = mkCanvas(560, 280);
    q("#reg-canvas-wrap").appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let pts = [[-4, -2.5], [-2.5, -1.2], [-1, -0.6], [0.5, 0.9], [2, 1.8], [3.5, 3.1], [4.5, 3.6]];
    const W = canvas.width, H = canvas.height, pad = 40;
    const X = x => pad + ((x + 5.5) / 11) * (W - pad * 2);
    const Y = y => H / 2 - (y / 5) * (H / 2 - pad);
    function fit() {
      const n = pts.length;
      const mx = pts.reduce((s, p) => s + p[0], 0) / n;
      const my = pts.reduce((s, p) => s + p[1], 0) / n;
      let num = 0, den = 0;
      pts.forEach(p => { num += (p[0] - mx) * (p[1] - my); den += (p[0] - mx) * (p[0] - mx); });
      const w = den ? num / den : 0;
      const b = my - w * mx;
      let sse = 0, sst = 0;
      pts.forEach(p => { const yh = w * p[0] + b; sse += (p[1] - yh) * (p[1] - yh); sst += (p[1] - my) * (p[1] - my); });
      const r2 = sst ? Math.max(0, 1 - sse / sst) : 0;
      return { w, b, r2 };
    }
    function draw() {
      const { w, b, r2 } = fit();
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(148,163,184,.4)";
      ctx.beginPath(); ctx.moveTo(pad, H / 2); ctx.lineTo(W - pad, H / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(0), pad); ctx.lineTo(X(0), H - pad); ctx.stroke();
      ctx.strokeStyle = "#06D6A0"; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(X(-5.2), Y(w * -5.2 + b)); ctx.lineTo(X(5.2), Y(w * 5.2 + b));
      ctx.stroke();
      pts.forEach(p => {
        ctx.fillStyle = "#8B5CF6";
        ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), 7, 0, 7); ctx.fill(); ctx.stroke();
      });
      q("#reg-eq").textContent = "ŷ = " + w.toFixed(2) + "·x + " + b.toFixed(2) + "   ·   R² = " + r2.toFixed(2) + "   ·   " + pts.length + " pontos";
    }
    canvas.addEventListener("pointerdown", e => {
      const r = canvas.getBoundingClientRect();
      const cx = (e.clientX - r.left) * (canvas.width / r.width);
      const cy = (e.clientY - r.top) * (canvas.height / r.height);
      const x = ((cx - pad) / (W - pad * 2)) * 11 - 5.5;
      const y = -(((cy - H / 2) / (H / 2 - pad)) * 5);
      if (Math.abs(x) < 5.4 && Math.abs(y) < 4.9 && pts.length < 40) { pts.push([x, y]); draw(); }
    });
    q("#reg-clear").addEventListener("click", () => { pts = []; draw(); });
    draw();
  }

  /* ---------- mini-quiz inline da lição ---------- */
  function renderMiniQuiz(section) {
    const box = document.createElement("div");
    box.className = "mini-quiz";
    const letters = ["A", "B", "C", "D"];
    box.innerHTML =
      '<h4 style="margin-bottom:.4rem">⚡ Verificação rápida</h4><p style="color:var(--text);font-weight:600;margin-bottom:.6rem"></p>' +
      '<div class="mq-opts"></div><div class="mq-feedback" role="status"></div>';
    box.querySelector("p").textContent = section.question;
    const optsWrap = box.querySelector(".mq-opts");
    section.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "mq-opt";
      b.innerHTML = '<span class="opt-letter" style="width:30px;height:30px;flex:none;border-radius:50%;background:var(--surface-3);display:inline-flex;align-items:center;justify-content:center;font-weight:900">' +
        letters[i] + "</span><span></span>";
      b.querySelector("span:last-child").textContent = opt;
      b.addEventListener("click", () => {
        const ok = i === section.correct;
        $$(".mq-opt", box).forEach((o, j) => {
          o.disabled = true;
          if (j === section.correct) o.classList.add("correct");
          else if (o === b) o.classList.add("wrong");
        });
        const fb = box.querySelector(".mq-feedback");
        fb.innerHTML = "<strong>" + (ok ? "✅ Correto! " : "❌ Não foi dessa vez. ") + "</strong><span></span>";
        fb.querySelector("span").textContent = section.explanation;
        if (ok) { NMSound.play("ding"); NMConfetti.burst({ x: b.getBoundingClientRect().left + 80, y: b.getBoundingClientRect().top, count: 26 }); }
        else NMSound.play("error");
      });
      optsWrap.appendChild(b);
    });
    return box;
  }

  /* ---------- Página de aula completa ---------- */
  function renderLessonPage() {
    const params = new URLSearchParams(location.search);
    const flat = P.allLessonsFlat();
    let moduleId = Number(params.get("modulo")) || (P.state.lastLesson ? P.state.lastLesson.moduleId : 1);
    let lessonId = params.get("licao");
    let mod = P.moduleById(moduleId);
    if (!mod || !mod.lessons.find(l => l.id === lessonId)) {
      const found = lessonId ? flat.find(x => x.lesson.id === lessonId) : null;
      if (found) { mod = found.module; lessonId = found.lesson.id; }
      else { mod = P.moduleById(moduleId) || D.modules[0]; lessonId = (P.state.lastLesson && P.moduleById(P.state.lastLesson.moduleId) === mod && mod.lessons.find(l => l.id === P.state.lastLesson.lessonId)) ? P.state.lastLesson.lessonId : mod.lessons[0].id; }
    }
    const lesson = mod.lessons.find(l => l.id === lessonId);
    P.setLastLesson(mod.id, lesson.id);
    document.title = lesson.title + " · NeuroMind Academy";

    const nav = flattenedNav(mod.id, lesson.id);
    const prog = P.moduleProgress(mod.id);
    const done = P.isLessonComplete(lesson.id);

    /* sidebar */
    const side = document.getElementById("lesson-sidebar");
    if (side) {
      side.innerHTML =
        '<p class="chip mb-1">' + mod.icon + " MÓDULO " + mod.id + "</p>" +
        "<h4 style=\"text-transform:none;letter-spacing:0;font-size:1.05rem;color:var(--text);margin-bottom:1rem\">" + escapeHtml(mod.title) + "</h4>" +
        '<div class="progress-label"><span>Progresso do módulo</span><span class="pct">' + prog.pct + "%</span></div>" +
        '<div class="progress-track mb-2"><div class="progress-bar" style="width:' + prog.pct + '%"></div></div>' +
        mod.lessons.map(l => {
          const isDone = P.isLessonComplete(l.id);
          const isCur = l.id === lesson.id;
          return '<a class="side-topic' + (isCur ? " current" : "") + (isDone ? " done" : "") + '" href="curso.html?modulo=' + mod.id + "&licao=" + l.id + '"' + (isCur ? ' aria-current="page"' : "") + ">" +
            '<span class="st-ic">' + (isDone ? "✓" : l.id.split(".")[1]) + "</span><span>" + escapeHtml(l.title) + "</span></a>";
        }).join("") +
        '<a class="btn btn-secondary btn-block mt-3" href="dashboard.html">← Dashboard</a>' +
        '<a class="btn btn-ghost btn-block" href="quizzes.html?modulo=' + mod.id + '">Fazer o quiz do módulo →</a>';
    }

    /* breadcrumb + cabeçalho */
    const bc = document.getElementById("lesson-breadcrumb");
    if (bc) {
      bc.innerHTML =
        '<a href="dashboard.html">Dashboard</a><span class="sep">›</span>' +
        '<a href="curso.html?modulo=' + mod.id + '">Módulo ' + mod.id + " — " + escapeHtml(mod.title) + "</a><span class=\"sep\">›</span>" +
        '<span class="here">' + escapeHtml(lesson.title) + "</span>";
    }
    const titleEl = document.getElementById("lesson-title");
    if (titleEl) titleEl.textContent = lesson.title;
    const meta = document.getElementById("lesson-meta");
    if (meta) meta.innerHTML = '<span class="chip">⏱ ' + escapeHtml(lesson.duration) + '</span> <span class="chip chip-warm">⚡ +' + lesson.xp + " XP</span> " + (done ? '<span class="chip chip-success">✓ Concluída</span>' : "");

    /* corpo */
    const body = document.getElementById("lesson-body");
    if (body) {
      body.innerHTML = "";
      const headings = [];
      lesson.content.sections.forEach((s, i) => {
        let node = null;
        if (s.type === "text") {
          const anchorId = "sec-" + i;
          const h = document.createElement("h3");
          h.id = anchorId;
          h.className = "lesson-anchor";
          h.style.fontSize = "1.15rem";
          const words = s.content.replace(/<[^>]+>/g, "").split(/\s+/).slice(0, 6).join(" ");
          h.textContent = words.length > 42 ? words.slice(0, 42) + "…" : words;
          headings.push({ id: anchorId, label: h.textContent });
          const p = document.createElement("p");
          p.innerHTML = s.content;
          node = document.createDocumentFragment();
          node.appendChild(h); node.appendChild(p);
        } else if (s.type === "highlight") {
          const icons = { tip: "💡", warning: "⚠️", curiosity: "🔍", analogy: "🎯" };
          const names = { tip: "Dica", warning: "Atenção", curiosity: "Curiosidade", analogy: "Analogia" };
          const div = document.createElement("div");
          div.className = "callout callout-" + s.variant;
          div.innerHTML = '<div class="callout-icon" aria-hidden="true">' + (icons[s.variant] || "💡") + "</div>" +
            "<div><strong>" + escapeHtml(s.title || names[s.variant] || "Nota") + '</strong><p style="margin-top:.25rem"></p></div>';
          div.querySelector("p").innerHTML = s.content;
          node = div;
        } else if (s.type === "code") {
          const wrap = document.createElement("div");
          wrap.innerHTML = codeBlockHTML(s);
          node = wrap;
        } else if (s.type === "mini-quiz") {
          node = renderMiniQuiz(s);
        } else if (s.type === "interactive") {
          node = renderInteractive(s);
        }
        if (node) body.appendChild(node);
      });
      initCopyButtons(body);

      /* minimapa */
      const mm = document.getElementById("lesson-minimap");
      if (mm && headings.length > 1) {
        mm.innerHTML = "<h4>Nesta lição</h4>" + headings.map(h => '<a href="#' + h.id + '" data-mm="' + h.id + '">' + escapeHtml(h.label) + "</a>").join("");
        const links = $$("[data-mm]", mm);
        const io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("data-mm") === en.target.id));
          });
        }, { rootMargin: "-30% 0px -60% 0px" });
        headings.forEach(h => { const el = document.getElementById(h.id); if (el) io.observe(el); });
      }
    }

    /* botão concluir */
    const completeBtn = document.getElementById("btn-complete-lesson");
    if (completeBtn) {
      const paint = () => {
        const isDone = P.isLessonComplete(lesson.id);
        completeBtn.innerHTML = isDone ? "✓ Lição concluída — parabéns!" : "Marcar como completa ✓ <span style=\"opacity:.85\">(+10 XP)</span>";
        completeBtn.classList.toggle("btn-primary", !isDone);
        completeBtn.classList.toggle("btn-warm", isDone);
      };
      paint();
      completeBtn.onclick = () => {
        const res = P.completeLesson(lesson.id, mod.id);
        if (res.isNew) {
          xpFloatAt(completeBtn, "+10 XP");
          NMSound.play("xp");
          paint();
          const metaEl = document.getElementById("lesson-meta");
          if (metaEl) metaEl.innerHTML = '<span class="chip">⏱ ' + escapeHtml(lesson.duration) + '</span> <span class="chip chip-warm">⚡ +' + lesson.xp + ' XP</span> <span class="chip chip-success">✓ Concluída</span>';
          // atualiza sidebar sem recarregar
          setTimeout(() => renderLessonPageSoft(mod, lesson), 350);
        } else {
          NMToast.show("Já concluída ✓", "Você já ganhou o XP desta lição. Avance para a próxima!", "info", "📚");
        }
      };
    }

    /* navegação anterior/próxima */
    const prevBtn = document.getElementById("btn-prev");
    const nextBtn = document.getElementById("btn-next");
    if (prevBtn) {
      if (nav.prev) { prevBtn.href = "curso.html?modulo=" + nav.prev.module.id + "&licao=" + nav.prev.lesson.id; prevBtn.innerHTML = "← Anterior<br><small style=\"opacity:.7\">" + escapeHtml(nav.prev.lesson.title) + "</small>"; }
      else { prevBtn.removeAttribute("href"); prevBtn.classList.add("disabled"); prevBtn.textContent = "← Início da trilha"; }
    }
    if (nextBtn) {
      if (nav.next) { nextBtn.href = "curso.html?modulo=" + nav.next.module.id + "&licao=" + nav.next.lesson.id; nextBtn.innerHTML = "Próxima →<br><small style=\"opacity:.7\">" + escapeHtml(nav.next.lesson.title) + "</small>"; }
      else { nextBtn.removeAttribute("href"); nextBtn.classList.add("disabled"); nextBtn.textContent = "Fim da trilha 🎓"; }
    }

    // rolagem inicial ao topo em navegação entre lições
    if (params.get("licao") || params.get("modulo")) global.scrollTo({ top: 0 });
  }

  // re-render suave da sidebar após concluir (sem perder posição de leitura)
  function renderLessonPageSoft(mod, lesson) {
    const side = document.getElementById("lesson-sidebar");
    if (!side) return;
    const prog = P.moduleProgress(mod.id);
    side.innerHTML =
      '<p class="chip mb-1">' + mod.icon + " MÓDULO " + mod.id + "</p>" +
      "<h4 style=\"text-transform:none;letter-spacing:0;font-size:1.05rem;color:var(--text);margin-bottom:1rem\">" + escapeHtml(mod.title) + "</h4>" +
      '<div class="progress-label"><span>Progresso do módulo</span><span class="pct">' + prog.pct + "%</span></div>" +
      '<div class="progress-track mb-2"><div class="progress-bar" style="width:' + prog.pct + '%"></div></div>' +
      mod.lessons.map(l => {
        const isDone = P.isLessonComplete(l.id);
        const isCur = l.id === lesson.id;
        return '<a class="side-topic' + (isCur ? " current" : "") + (isDone ? " done" : "") + '" href="curso.html?modulo=' + mod.id + "&licao=" + l.id + '">' +
          '<span class="st-ic">' + (isDone ? "✓" : l.id.split(".")[1]) + "</span><span>" + escapeHtml(l.title) + "</span></a>";
      }).join("") +
      '<a class="btn btn-secondary btn-block mt-3" href="dashboard.html">← Dashboard</a>' +
      '<a class="btn btn-ghost btn-block" href="quizzes.html?modulo=' + mod.id + '">Fazer o quiz do módulo →</a>';
  }

  /* ================= Boot global ================= */
  document.addEventListener("DOMContentLoaded", () => {
    buildHeader();
    buildFooter();

    // tema inicial (o script inline no <head> já aplicou para evitar flash)
    document.documentElement.setAttribute("data-theme", P.getTheme());

    P.updatePills();
    P.dailyVisit();
    P.markTimeFlags();
    $$("[data-user-name]").forEach(el => { el.textContent = P.getName() || "Aluno"; });

    initNameModal();
    initTabs(document);
    initStudyTimer();
    NMAnim.initCounters();
    NMAnim.initReveal();
    NMAnim.initTilt();
    NMAnim.initRipple();
    NMAnim.initCursorGlow();
    NMAnim.initReadingProgress();

    // Konami Code
    NMAnim.initKonami(() => {
      const first = P.unlockFlag("konami");
      NMConfetti.burst({ count: 160 });
      NMSound.play("fanfare");
      NMToast.show(
        "🥚 Você encontrou o código secreto!",
        first ? "Konami Code ativado — a conquista “Caçador de Easter Eggs” é sua. ↑↑↓↓←→←→BA 🏆" : "↑↑↓↓←→←→BA — de novo! Você é persistente.",
        "achievement", "🎮"
      );
    });

    // link "começar" da landing/curso quando ainda sem nome: dashboard pede o nome.
    const main = document.querySelector("main");
    if (main) main.classList.add("page-enter");
  });

  global.NMApp = {
    $, $$, escapeHtml, highlightCode,
    openModal, closeModal, ensureNameModal,
    xpFloatAtPill, xpFloatAt,
    initTabs, onTab,
    buildTimeline, renderLessonPage,
    flattenNav: flattenedNav,
    formatDuration,
    currentPage
  };
})(window);
