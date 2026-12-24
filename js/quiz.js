/* =====================================================================
   NEUROMIND ACADEMY — quiz.js
   Motor de avaliações: múltipla escolha, V/F, ordenação,
   complete-o-código e associação — com timer, feedback e revisão.
   ===================================================================== */
(function (global) {
  "use strict";

  const D = global.NEUROMIND_DATA;
  const P = global.NMProgress;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const session = {
    moduleId: null,
    questions: [],     // questões preparadas (com embaralhamento aplicado)
    index: 0,
    correctCount: 0,
    answers: [],       // { question, ok, detail }
    startedAt: 0,
    timerOn: false,
    timerInt: null,
    elapsed: 0,
    locked: false
  };

  /* ---------- preparação das questões ---------- */
  function prepare(raw) {
    if (raw.type === "choice" || raw.type === "tf") {
      const order = shuffle(raw.options.map((_, i) => i));
      return Object.assign({}, raw, {
        displayOptions: order.map(i => raw.options[i]),
        displayCorrect: order.indexOf(raw.correct)
      });
    }
    if (raw.type === "order") {
      return Object.assign({}, raw, { shuffledItems: shuffle(raw.items) });
    }
    if (raw.type === "match") {
      return Object.assign({}, raw, { rightShuffled: shuffle(raw.pairs.map(p => p[1])) });
    }
    return Object.assign({}, raw);
  }

  /* ---------- lista de módulos (página quizzes) ---------- */
  function renderModuleList(container) {
    if (!container) return;
    container.innerHTML = D.modules.map(m => {
      const best = P.state.quizBest[m.id] || 0;
      const prog = P.moduleProgress(m.id);
      const badge = best >= 100 ? '<span class="chip chip-warm">🏆 100%</span>'
        : best >= 70 ? '<span class="chip chip-success">✓ ' + best + '%</span>'
        : best > 0 ? '<span class="chip chip-danger">' + best + '%</span>'
        : '<span class="chip">Não feito</span>';
      return (
        '<button class="card quiz-module-card tilt" data-start-quiz="' + m.id + '" style="width:100%">' +
        '<span class="card-icon" style="font-size:1.6rem">' + m.icon + "</span>" +
        '<span style="flex:1;min-width:0"><strong style="display:block">Módulo ' + m.id + " — " + NMApp_escape(m.title) + "</strong>" +
        '<span style="font-size:.88rem;color:var(--text-2)">' + m.quiz.length + " questões · módulo " + prog.pct + "% concluído</span></span>" +
        badge + "</button>"
      );
    }).join("");
    $$("[data-start-quiz]", container).forEach(btn => {
      btn.addEventListener("click", () => startQuiz(Number(btn.getAttribute("data-start-quiz"))));
    });
    NMAnim.initTilt(container);
  }
  function NMApp_escape(s) { return global.NMApp ? NMApp.escapeHtml(s) : String(s); }

  /* ---------- início ---------- */
  function startQuiz(moduleId) {
    const mod = P.moduleById(moduleId);
    if (!mod) return;
    session.moduleId = moduleId;
    session.questions = shuffle(mod.quiz).map(prepare);
    session.index = 0;
    session.correctCount = 0;
    session.answers = [];
    session.startedAt = Date.now();
    session.elapsed = 0;

    const listEl = document.getElementById("quiz-module-list");
    const playEl = document.getElementById("quiz-play");
    const resultEl = document.getElementById("quiz-result");
    if (listEl) listEl.classList.add("hidden");
    if (resultEl) resultEl.classList.add("hidden");
    if (playEl) playEl.classList.remove("hidden");

    const titleEl = document.getElementById("quiz-title");
    if (titleEl) titleEl.textContent = "Módulo " + mod.id + " — " + mod.title;
    const timerToggle = document.getElementById("quiz-timer-toggle");
    session.timerOn = timerToggle ? timerToggle.checked : false;
    startTicker();

    renderQuestion();
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startTicker() {
    stopTicker();
    const display = document.getElementById("quiz-timer");
    if (!display) return;
    display.style.display = session.timerOn ? "" : "none";
    display.textContent = "00:00";
    session.timerInt = setInterval(() => {
      session.elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
      const mm = String(Math.floor(session.elapsed / 60)).padStart(2, "0");
      const ss = String(session.elapsed % 60).padStart(2, "0");
      display.textContent = (session.timerOn ? "" : "") + mm + ":" + ss;
      display.classList.toggle("chip-danger", session.elapsed >= 300);
    }, 500);
  }
  function stopTicker() { if (session.timerInt) clearInterval(session.timerInt); session.timerInt = null; }

  /* ---------- progresso ---------- */
  function renderProgress() {
    const label = document.getElementById("quiz-progress-label");
    const bar = document.getElementById("quiz-progress-bar");
    const total = session.questions.length;
    if (label) label.textContent = "Questão " + (session.index + 1) + " de " + total;
    if (bar) bar.style.width = ((session.index) / total * 100) + "%";
  }

  /* ---------- render da questão atual ---------- */
  function typeLabel(q) {
    return { choice: "Múltipla escolha", tf: "Verdadeiro ou Falso", order: "Ordene os passos", fill: "Complete o código", match: "Associe os conceitos" }[q.type] || "Questão";
  }

  function renderQuestion() {
    session.locked = false;
    const area = document.getElementById("quiz-question-area");
    const q = session.questions[session.index];
    if (!area || !q) return;
    renderProgress();

    const typeChip = document.getElementById("quiz-type-chip");
    if (typeChip) typeChip.textContent = typeLabel(q);

    area.innerHTML = "";
    const prompt = document.createElement("h3");
    prompt.style.fontSize = "1.3rem";
    prompt.style.marginBottom = "1.1rem";
    prompt.textContent = q.question;
    area.appendChild(prompt);

    const feedback = document.createElement("div");
    feedback.id = "quiz-feedback";
    feedback.setAttribute("role", "status");
    feedback.style.marginTop = "1.1rem";
    const nextBtn = document.createElement("button");
    nextBtn.className = "btn btn-primary";
    nextBtn.style.marginTop = "1rem";
    nextBtn.textContent = session.index === session.questions.length - 1 ? "Ver resultado 🏁" : "Próxima questão →";
    nextBtn.classList.add("hidden");
    nextBtn.addEventListener("click", () => {
      session.index++;
      if (session.index >= session.questions.length) finishQuiz();
      else renderQuestion();
    });

    if (q.type === "choice" || q.type === "tf") {
      const letters = ["A", "B", "C", "D"];
      q.displayOptions.forEach((opt, i) => {
        const b = document.createElement("button");
        b.className = "quiz-option";
        b.innerHTML = '<span class="opt-letter">' + letters[i] + '</span><span style="flex:1"></span>';
        b.querySelector("span:last-child").textContent = opt;
        b.addEventListener("click", () => {
          if (session.locked) return;
          session.locked = true;
          const ok = i === q.displayCorrect;
          $$(".quiz-option", area).forEach((o, j) => {
            o.disabled = true;
            if (j === q.displayCorrect) o.classList.add("correct");
            else if (o === b) o.classList.add("wrong");
          });
          recordAnswer(ok, ok ? "Resposta certa: " + q.displayOptions[q.displayCorrect] : "Você: " + opt + " · Certa: " + q.displayOptions[q.displayCorrect]);
          showFeedback(feedback, ok, q.explanation);
          nextBtn.classList.remove("hidden");
          nextBtn.focus();
        });
        area.appendChild(b);
      });
    } else if (q.type === "fill") {
      const wrap = document.createElement("div");
      wrap.innerHTML =
        '<div class="field"><label for="fill-input">Complete a lacuna:</label>' +
        '<input class="input" id="fill-input" type="text" autocomplete="off" placeholder="Digite sua resposta…"></div>' +
        '<button class="btn btn-primary mt-2" id="fill-check">Verificar ✓</button>';
      area.appendChild(wrap);
      const input = $("#fill-input", area);
      const check = () => {
        if (session.locked) return;
        session.locked = true;
        const val = input.value.trim();
        const ok = norm(val) === norm(q.answer);
        input.disabled = true;
        input.style.borderColor = ok ? "var(--success)" : "var(--danger)";
        recordAnswer(ok, ok ? "Resposta: " + q.answer : "Você: “" + val + "” · Esperado: " + q.answer);
        showFeedback(feedback, ok, q.explanation);
        nextBtn.classList.remove("hidden");
        nextBtn.focus();
      };
      $("#fill-check", area).addEventListener("click", check);
      input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
      setTimeout(() => input.focus(), 80);
    } else if (q.type === "order") {
      renderOrderQuestion(area, q, feedback, nextBtn);
    } else if (q.type === "match") {
      renderMatchQuestion(area, q, feedback, nextBtn);
    }

    area.appendChild(feedback);
    area.appendChild(nextBtn);
    const fbWrap = $("#quiz-next-wrap");
    if (fbWrap) { /* o botão já está na área */ }
  }

  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }

  function recordAnswer(ok, detail) {
    const q = session.questions[session.index];
    session.answers.push({ question: q.question, ok, detail, explanation: q.explanation, type: q.type });
    if (ok) {
      session.correctCount++;
      NMSound.play("ding");
      NMConfetti.burst({ x: innerWidth / 2, y: innerHeight * .4, count: 34 });
    } else {
      NMSound.play("error");
    }
    const bar = document.getElementById("quiz-progress-bar");
    if (bar) bar.style.width = (((session.index + 1) / session.questions.length) * 100) + "%";
  }

  function showFeedback(el, ok, explanation) {
    el.innerHTML = "";
    const box = document.createElement("div");
    box.className = "callout " + (ok ? "callout-tip" : "callout-warning");
    box.style.margin = "0";
    box.innerHTML = "<strong>" + (ok ? "✅ Correto! " : "❌ Não desta vez. ") + "</strong><span></span>";
    box.querySelector("span").textContent = explanation;
    el.appendChild(box);
  }

  /* ---------- questão de ordenação ---------- */
  function renderOrderQuestion(area, q, feedback, nextBtn) {
    const pool = document.createElement("div");
    pool.className = "mb-1";
    const slots = document.createElement("div");
    slots.style.marginTop = "1rem";
    const placed = [];
    const slotEls = q.items.map((_, i) => {
      const d = document.createElement("div");
      d.className = "order-slot";
      d.innerHTML = '<span class="slot-num">' + (i + 1) + '</span><span style="opacity:.55">— toque em um item acima —</span>';
      slots.appendChild(d);
      return d;
    });

    function refreshSlots() {
      slotEls.forEach((d, i) => {
        d.innerHTML = '<span class="slot-num">' + (i + 1) + "</span><span>" + (placed[i] !== undefined ? "" : '<em style="opacity:.55">— toque em um item acima —</em>') + "</span>";
        if (placed[i] !== undefined) d.querySelector("span:last-child").textContent = placed[i];
      });
    }

    q.shuffledItems.forEach(item => {
      const b = document.createElement("button");
      b.className = "order-chip";
      b.textContent = item;
      b.addEventListener("click", () => {
        if (session.locked || b.classList.contains("placed")) return;
        placed.push(item);
        b.classList.add("placed");
        refreshSlots();
        if (placed.length === q.items.length) {
          session.locked = true;
          const ok = placed.every((v, i) => v === q.items[i]);
          recordAnswer(ok, "Sua ordem: " + placed.join(" → "));
          showFeedback(feedback, ok, q.explanation + (ok ? "" : " Ordem certa: " + q.items.join(" → ")));
          nextBtn.classList.remove("hidden");
          nextBtn.focus();
        }
      });
      pool.appendChild(b);
    });

    const undo = document.createElement("button");
    undo.className = "btn btn-ghost btn-sm mt-2";
    undo.textContent = "↩ Refazer ordem";
    undo.addEventListener("click", () => {
      if (session.locked) return;
      placed.length = 0;
      $$(".order-chip", pool).forEach(c => c.classList.remove("placed"));
      refreshSlots();
    });

    area.appendChild(pool);
    area.appendChild(undo);
    area.appendChild(slots);
    refreshSlots();
  }

  /* ---------- questão de associação ---------- */
  function renderMatchQuestion(area, q, feedback, nextBtn) {
    const leftCol = document.createElement("div");
    const rightCol = document.createElement("div");
    const grid = document.createElement("div");
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(auto-fit,minmax(240px,1fr))";
    grid.style.gap = "1.4rem";
    leftCol.innerHTML = '<h4 style="font-size:.95rem;margin-bottom:.5rem">Conceitos</h4>';
    rightCol.innerHTML = '<h4 style="font-size:.95rem;margin-bottom:.5rem">Definições</h4>';

    let pickedLeft = null;
    let matched = 0;
    const leftBtns = {};
    const rightBtns = {};

    q.pairs.forEach((pair, i) => {
      const lb = document.createElement("button");
      lb.className = "match-btn";
      lb.textContent = pair[0];
      lb.addEventListener("click", () => {
        if (session.locked || lb.classList.contains("done")) return;
        pickedLeft = i;
        Object.values(leftBtns).forEach(b => b.classList.remove("picked"));
        lb.classList.add("picked");
        if (window.NMSound) NMSound.play("click");
      });
      leftBtns[i] = lb;
      leftCol.appendChild(lb);
    });

    q.rightShuffled.forEach(rightText => {
      const rb = document.createElement("button");
      rb.className = "match-btn";
      rb.textContent = rightText;
      rb.dataset.right = rightText;
      rb.addEventListener("click", () => {
        if (session.locked || pickedLeft === null || rb.classList.contains("done")) return;
        const correctRight = q.pairs[pickedLeft][1];
        if (rightText === correctRight) {
          rb.classList.add("done");
          leftBtns[pickedLeft].classList.remove("picked");
          leftBtns[pickedLeft].classList.add("done");
          pickedLeft = null;
          matched++;
          if (matched === q.pairs.length) {
            session.locked = true;
            recordAnswer(true, "Todos os pares corretos.");
            showFeedback(feedback, true, q.explanation);
            nextBtn.classList.remove("hidden");
            nextBtn.focus();
          }
        } else {
          rb.style.borderColor = "var(--danger)";
          rb.style.animation = "shakeX .35s ease";
          setTimeout(() => { rb.style.borderColor = ""; rb.style.animation = ""; }, 450);
          NMSound.play("error");
          // conta como erro parcial: registra detalhe no feedback provisório
          feedback.innerHTML = '<p style="font-size:.88rem;color:var(--danger)">❌ Esse par não combina — tente outra definição.</p>';
        }
      });
      rightCol.appendChild(rb);
    });

    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    area.appendChild(grid);
    area.insertAdjacentHTML("beforeend", '<p style="font-size:.9rem;margin-top:.8rem">Toque em um conceito e depois na definição correspondente.</p>');
  }

  /* ---------- fim do quiz ---------- */
  function classification(pct) {
    if (pct >= 100) return "🏆 PERFEITO! Você é uma máquina!";
    if (pct >= 80) return "🔥 Excelente! Quase lá!";
    if (pct >= 60) return "👍 Bom trabalho! Revise os pontos fracos.";
    if (pct >= 40) return "📚 Precisa estudar mais. Não desista!";
    return "💪 Volte ao módulo e tente novamente!";
  }

  function finishQuiz() {
    stopTicker();
    session.elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
    const total = session.questions.length;
    const pct = Math.round(session.correctCount / total * 100);
    const res = P.recordQuiz(session.moduleId, pct, session.elapsed);

    const playEl = document.getElementById("quiz-play");
    const resultEl = document.getElementById("quiz-result");
    if (playEl) playEl.classList.add("hidden");
    if (resultEl) resultEl.classList.remove("hidden");

    // score e anel
    const scoreEl = document.getElementById("quiz-score-big");
    const pctEl = document.getElementById("quiz-pct-ring");
    const classEl = document.getElementById("quiz-classification");
    const xpEl = document.getElementById("quiz-xp-gain");
    const ring = document.getElementById("quiz-ring-fg");
    if (scoreEl) animateNumber(scoreEl, session.correctCount, total);
    if (pctEl) pctEl.textContent = pct + "%";
    if (classEl) classEl.textContent = classification(pct);
    if (xpEl) {
      xpEl.textContent = res.award > 0
        ? "+" + res.award + " XP ganhos" + (res.improved ? " (novo recorde!)" : "")
        : (pct < 70 ? "Alcance 70% para ganhar XP (recorde atual: " + res.best + "%)" : "Recorde mantido: " + res.best + "%");
    }
    if (ring) {
      const C = 2 * Math.PI * 84;
      ring.style.strokeDasharray = C;
      ring.style.strokeDashoffset = C;
      requestAnimationFrame(() => {
        ring.style.transition = "stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1)";
        ring.style.strokeDashoffset = C * (1 - pct / 100);
      });
    }
    // revisão
    const review = document.getElementById("quiz-review");
    if (review) {
      review.innerHTML = "<h3 style=\"margin-bottom:.8rem\">Revisão das respostas</h3>" + session.answers.map((a, i) =>
        '<div class="review-item"><span class="ri-ic">' + (a.ok ? "✅" : "❌") + "</span>" +
        "<div><strong style=\"display:block\">" + (i + 1) + ". " + escapeText(a.question) + "</strong>" +
        '<span style="font-size:.9rem;color:var(--text-2)">' + escapeText(a.detail || "") + "</span>" +
        '<span style="display:block;font-size:.88rem;margin-top:.25rem">' + escapeText(a.explanation || "") + "</span></div></div>"
      ).join("");
    }
    if (pct >= 70) { NMConfetti.burst({ count: 120 }); NMSound.play("fanfare"); }
    else if (pct >= 40) NMSound.play("achievement");
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function escapeText(s) { return global.NMApp.escapeHtml(String(s)); }

  function animateNumber(el, correct, total) {
    const dur = 1100, t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(correct * eased) + "/" + total;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function backToList() {
    stopTicker();
    const listEl = document.getElementById("quiz-module-list");
    const playEl = document.getElementById("quiz-play");
    const resultEl = document.getElementById("quiz-result");
    if (listEl) { listEl.classList.remove("hidden"); renderModuleList(listEl.querySelector("[data-quiz-list]") || listEl); }
    if (playEl) playEl.classList.add("hidden");
    if (resultEl) resultEl.classList.add("hidden");
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- boot ---------- */
  function init() {
    const listWrap = document.getElementById("quiz-module-list");
    const inner = document.querySelector("[data-quiz-list]") || listWrap;
    if (inner) renderModuleList(inner);

    const retryBtn = document.getElementById("btn-quiz-retry");
    if (retryBtn) retryBtn.addEventListener("click", () => startQuiz(session.moduleId));
    const backBtn = document.getElementById("btn-quiz-back");
    if (backBtn) backBtn.addEventListener("click", backToList);
    const timerToggle = document.getElementById("quiz-timer-toggle");
    if (timerToggle) timerToggle.addEventListener("change", e => {
      session.timerOn = e.target.checked;
      const d = document.getElementById("quiz-timer");
      if (d) d.style.display = session.timerOn ? "" : "none";
    });
    const quitBtn = document.getElementById("btn-quiz-quit");
    if (quitBtn) quitBtn.addEventListener("click", backToList);

    // deep link: quizzes.html?modulo=4 já abre o quiz do módulo
    const params = new URLSearchParams(location.search);
    const mod = Number(params.get("modulo"));
    if (mod && P.moduleById(mod)) {
      const t = document.getElementById("quiz-timer-toggle");
      if (t) t.checked = false;
      startQuiz(mod);
    }

    document.addEventListener("nm:name-set", () => { if (inner) renderModuleList(inner); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  global.NMQuiz = { startQuiz, renderModuleList, backToList, shuffle };
})(window);
