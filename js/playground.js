/* =====================================================================
   NEUROMIND ACADEMY — playground.js
   Laboratório Neural: 7 experimentos interativos de IA
   (perceptron, gradient descent, rede neural builder, tokenizador,
   filtros CNN, classificador ao vivo e gerador de texto Markov).
   + mini-perceptron da landing page.
   ===================================================================== */
(function (global) {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function toastXP() {
    if (global.NMToast) NMToast.show("🧪 Experimento registrado!", "+30 XP por dominar este experimento do Laboratório.", "xp", "🧪");
  }
  function markUsed(expId, localFlag) {
    if (localFlag.done) return;
    localFlag.done = true;
    const res = NMProgress.recordPlayground(expId);
    if (res.firstTime) setTimeout(toastXP, 350);
  }

  /* gerador pseudo-aleatório com semente (experimentos reprodutíveis) */
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* ================= 1) PERCEPTRON VISUAL ================= */
  function initPerceptron() {
    const canvas = $("#exp-perceptron-canvas");
    if (!canvas) return;
    const flag = { done: false };
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const pad = 36;
    const X = x => pad + ((x + 5) / 10) * (W - pad * 2);
    const Y = y => H / 2 - (y / 5) * (H / 2 - pad);
    const iX = px => ((px - pad) / (W - pad * 2)) * 10 - 5;
    const iY = py => -(((py - H / 2) / (H / 2 - pad)) * 5);

    let pts = [];
    function seedPoints() {
      const r = rng(7);
      pts = [];
      for (let i = 0; i < 14; i++) pts.push({ x: -3.4 + r() * 2.4, y: -2 + r() * 4, c: 0 });
      for (let i = 0; i < 14; i++) pts.push({ x: 1.2 + r() * 2.6, y: -2 + r() * 4, c: 1 });
    }
    seedPoints();

    let mode = 0; // classe dos novos pontos
    const modeBtns = $$("#exp-perceptron-mode button");
    modeBtns.forEach(b => b.addEventListener("click", () => {
      mode = Number(b.getAttribute("data-mode"));
      modeBtns.forEach(x => x.classList.toggle("btn-primary", x === b));
      modeBtns.forEach(x => x.classList.toggle("btn-secondary", x !== b));
    }));

    let trainInt = null;
    function stopTrain() { if (trainInt) { clearInterval(trainInt); trainInt = null; const b = $("#btn-perceptron-train"); if (b) b.textContent = "🤖 Treinar automaticamente"; } }

    function weights() {
      return {
        w1: Number($("#perc-w1").value),
        w2: Number($("#perc-w2").value),
        b: Number($("#perc-bias").value)
      };
    }
    function predict(p, w) { return (w.w1 * p.x + w.w2 * p.y + w.b) >= 0 ? 1 : 0; }

    function draw() {
      const w = weights();
      $("#perc-w1-v").textContent = w.w1.toFixed(1);
      $("#perc-w2-v").textContent = w.w2.toFixed(1);
      $("#perc-bias-v").textContent = w.b.toFixed(1);
      ctx.clearRect(0, 0, W, H);
      // fundo por região de decisão
      const cell = 16;
      for (let px = pad; px < W - pad; px += cell) {
        for (let py = pad; py < H - pad; py += cell) {
          const p = { x: iX(px + cell / 2), y: iY(py + cell / 2) };
          ctx.fillStyle = predict(p, w) === 1 ? "rgba(6,214,160,.10)" : "rgba(239,68,68,.10)";
          ctx.fillRect(px, py, cell, cell);
        }
      }
      // eixos
      ctx.strokeStyle = "rgba(148,163,184,.5)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(0), pad); ctx.lineTo(X(0), H - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, Y(0)); ctx.lineTo(W - pad, Y(0)); ctx.stroke();
      // reta de decisão w1 x + w2 y + b = 0
      ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 3; ctx.setLineDash([9, 6]);
      ctx.beginPath();
      if (Math.abs(w.w2) > 0.05) {
        const yAt = x => -(w.w1 * x + w.b) / w.w2;
        ctx.moveTo(X(-5), Y(yAt(-5))); ctx.lineTo(X(5), Y(yAt(5)));
      } else {
        const x0 = -w.b / (w.w1 || 0.001);
        ctx.moveTo(X(x0), pad); ctx.lineTo(X(x0), H - pad);
      }
      ctx.stroke(); ctx.setLineDash([]);
      // pontos
      pts.forEach(p => {
        const ok = predict(p, w) === p.c;
        ctx.fillStyle = p.c === 0 ? "#EF4444" : "#38BDF8";
        ctx.strokeStyle = ok ? "rgba(255,255,255,.9)" : "#FFE066";
        ctx.lineWidth = ok ? 2 : 3.5;
        ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 8, 0, 7); ctx.fill(); ctx.stroke();
      });
      const correct = pts.filter(p => predict(p, w) === p.c).length;
      const acc = pts.length ? Math.round(correct / pts.length * 100) : 0;
      $("#perc-eq").textContent = "f(x,y) = " + w.w1.toFixed(1) + "·x + " + w.w2.toFixed(1) + "·y + " + w.b.toFixed(1) + "  →  sinal ≥ 0 ⇒ classe azul";
      $("#perc-acc").textContent = acc + "% (" + correct + "/" + pts.length + " corretos)";
      $("#perc-acc").style.color = acc >= 95 ? "var(--success)" : acc >= 70 ? "var(--accent-warm)" : "var(--danger)";
    }

    ["perc-w1", "perc-w2", "perc-bias"].forEach(id => {
      $("#" + id).addEventListener("input", () => { stopTrain(); draw(); markUsed("perceptron", flag); });
    });

    canvas.addEventListener("pointerdown", e => {
      const r = canvas.getBoundingClientRect();
      const px = (e.clientX - r.left) * (canvas.width / r.width);
      const py = (e.clientY - r.top) * (canvas.height / r.height);
      const x = iX(px), y = iY(py);
      if (Math.abs(x) > 4.9 || Math.abs(y) > 4.7) return;
      pts.push({ x, y, c: mode });
      draw();
      markUsed("perceptron", flag);
    });

    $("#btn-perceptron-train").addEventListener("click", function () {
      if (trainInt) { stopTrain(); return; }
      this.textContent = "⏹ Parar treino";
      const lr = 0.35;
      trainInt = setInterval(() => {
        const w = weights();
        let updates = 0;
        pts.forEach(p => {
          const pred = w.w1 * p.x + w.w2 * p.y + w.b >= 0 ? 1 : -1;
          const label = p.c === 1 ? 1 : -1;
          if (pred !== label) {
            w.w1 += lr * label * p.x;
            w.w2 += lr * label * p.y;
            w.b += lr * label;
            updates++;
          }
        });
        $("#perc-w1").value = clamp(w.w1, -4, 4).toFixed(2);
        $("#perc-w2").value = clamp(w.w2, -4, 4).toFixed(2);
        $("#perc-bias").value = clamp(w.b, -4, 4).toFixed(2);
        draw();
        const correct = pts.filter(p => predict(p, weights()) === p.c).length;
        if (updates === 0 || correct === pts.length) {
          stopTrain();
          NMConfetti.burst({ x: innerWidth / 2, y: innerHeight * .45, count: 50 });
          if (NMToast) NMToast.show("Perceptron treinado! 🤖", "100% de acurácia no conjunto atual. Testou com pontos novos?", "success", "🎯");
          markUsed("perceptron", flag);
        }
      }, 220);
      markUsed("perceptron", flag);
    });

    $("#btn-perceptron-reset").addEventListener("click", () => {
      stopTrain(); seedPoints();
      $("#perc-w1").value = 0.3; $("#perc-w2").value = 0; $("#perc-bias").value = 0;
      draw();
    });

    draw();
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ================= 2) GRADIENT DESCENT ================= */
  function initGradient() {
    const canvas = $("#exp-gradient-canvas");
    const chart = $("#exp-gradient-chart");
    if (!canvas || !chart) return;
    const flag = { done: false };
    const ctx = canvas.getContext("2d");
    const cctx = chart.getContext("2d");
    const W = canvas.width, H = canvas.height, pad = 44;
    const X = x => pad + ((x + 6) / 12) * (W - pad * 2);
    const Y = y => H / 2 - (y / 6) * (H / 2 - pad);
    const f = (x, y) => x * x + 4 * y * y;
    const grad = (x, y) => [2 * x, 8 * y];

    let pos = { x: -4.2, y: 2.8 };
    let history = [f(pos.x, pos.y)];
    let trail = [{ ...pos }];
    let diverged = false;

    function lr() { return Number($("#gd-lr").value); }

    function draw() {
      $("#gd-lr-v").textContent = lr().toFixed(2);
      ctx.clearRect(0, 0, W, H);
      // sombreamento = altura da função (12x9 células com interpolação suave)
      const cols = 28, rows = 18, cw = (W - pad * 2) / cols, ch = (H - pad * 2) / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = -6 + ((i + .5) / cols) * 12;
          const y = 6 - ((j + .5) / rows) * 12;
          const v = Math.min(f(x, y) / 90, 1);
          const r = Math.round(20 + v * 60), g = Math.round(20 + (1 - v) * 30), b = Math.round(46 + (1 - v) * 120);
          ctx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
          ctx.fillRect(pad + i * cw, pad + j * ch, cw + .5, ch + .5);
        }
      }
      // curvas de nível elípticas
      ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 1;
      [8, 25, 50, 85].forEach(level => {
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + .01; a += .08) {
          const ex = Math.sqrt(level) * Math.cos(a);
          const ey = Math.sqrt(level / 4) * Math.sin(a);
          const cx = X(ex), cy = Y(ey);
          if (a === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
        }
        ctx.stroke();
      });
      // meta
      ctx.fillStyle = "#06D6A0";
      ctx.font = "bold 13px Inter,sans-serif";
      ctx.fillText("★ mínimo (0,0)", X(0) + 10, Y(0) - 8);
      ctx.beginPath(); ctx.arc(X(0), Y(0), 5, 0, 7); ctx.fill();
      // trilha
      ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 3;
      ctx.beginPath();
      trail.forEach((p, i) => {
        const cx = X(clamp(p.x, -6, 6)), cy = Y(clamp(p.y, -6, 6));
        if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      // bola
      ctx.fillStyle = diverged ? "#EF4444" : "#FFE066";
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(clamp(pos.x, -6, 6)), Y(clamp(pos.y, -6, 6)), 9, 0, 7); ctx.fill(); ctx.stroke();

      $("#gd-state").textContent = diverged
        ? "💥 Divergiu! A taxa é grande demais — a bola saltou para fora do vale."
        : (Math.hypot(pos.x, pos.y) < 0.05 ? "🎯 Você chegou ao mínimo! f = " + f(pos.x, pos.y).toFixed(4) : "f(x,y) = " + f(pos.x, pos.y).toFixed(3) + " · x=" + pos.x.toFixed(2) + " y=" + pos.y.toFixed(2));
      drawChart();
    }

    function drawChart() {
      const cW = chart.width, cH = chart.height;
      cctx.clearRect(0, 0, cW, cH);
      if (history.length < 2) return;
      const max = Math.max(...history) * 1.1 || 1;
      cctx.strokeStyle = "#06D6A0"; cctx.lineWidth = 2.5;
      cctx.beginPath();
      history.forEach((v, i) => {
        const x = 34 + (i / Math.max(1, history.length - 1)) * (cW - 48);
        const y = cH - 18 - (Math.min(v, max) / max) * (cH - 36);
        if (i === 0) cctx.moveTo(x, y); else cctx.lineTo(x, y);
      });
      cctx.stroke();
      cctx.fillStyle = "#94A3B8"; cctx.font = "11px Inter,sans-serif";
      cctx.fillText("loss", 6, 16);
      cctx.fillText(max.toFixed(0), 6, 30);
    }

    // desenho inicial do gráfico mesmo sem histórico
    function drawChartEmpty() { cctx.clearRect(0, 0, chart.width, chart.height); cctx.fillStyle = "#64748B"; cctx.font = "12px Inter,sans-serif"; cctx.fillText("loss ao longo dos passos ↓", 12, 20); }
    drawChartEmpty();

    let animInt = null;
    function stopAnim() { if (animInt) { clearInterval(animInt); animInt = null; } }

    function stepOnce() {
      if (diverged) return false;
      const g = grad(pos.x, pos.y);
      pos = { x: pos.x - lr() * g[0], y: pos.y - lr() * g[1] };
      const val = f(pos.x, pos.y);
      if (!isFinite(val) || val > 400 || Math.abs(pos.x) > 9 || Math.abs(pos.y) > 9) {
        diverged = true;
        history.push(Math.min(val || 999, 999));
        trail.push({ ...pos });
        draw();
        if (global.NMSound) NMSound.play("error");
        return false;
      }
      history.push(val);
      trail.push({ ...pos });
      draw();
      return true;
    }

    $("#btn-gd-step").addEventListener("click", () => { markUsed("gradient", flag); stopAnim(); stepOnce(); });
    $("#btn-gd-run").addEventListener("click", function () {
      markUsed("gradient", flag);
      if (animInt) { stopAnim(); this.textContent = "▶ Descer até o mínimo"; return; }
      this.textContent = "⏹ Pausar";
      animInt = setInterval(() => {
        const cont = stepOnce();
        if (!cont || Math.hypot(pos.x, pos.y) < 0.05 || history.length > 300) {
          stopAnim();
          this.textContent = "▶ Descer até o mínimo";
          if (!diverged && Math.hypot(pos.x, pos.y) < 0.05) {
            NMConfetti.burst({ count: 60 });
            if (NMToast) NMToast.show("Mínimo encontrado! 🎯", "Com taxa " + lr().toFixed(2) + " a descida convergiu. Teste taxas extremas.", "success", "⛰️");
          }
        }
      }, 90);
    });
    $("#btn-gd-reset").addEventListener("click", () => {
      stopAnim();
      pos = { x: -4.2, y: 2.8 };
      history = [f(pos.x, pos.y)];
      trail = [{ ...pos }];
      diverged = false;
      const b = $("#btn-gd-run"); if (b) b.textContent = "▶ Descer até o mínimo";
      draw(); drawChartEmpty();
    });
    $("#gd-lr").addEventListener("input", draw);

    draw();
  }

  /* ================= 3) REDE NEURAL BUILDER ================= */
  function initBuilder() {
    const canvas = $("#exp-builder-canvas");
    const chart = $("#exp-builder-chart");
    if (!canvas || !chart) return;
    const flag = { done: false };
    const ctx = canvas.getContext("2d");
    const cctx = chart.getContext("2d");
    const W = canvas.width, H = canvas.height;

    let data = [];
    let net = null;
    let lossHistory = [];
    let epoch = 0;
    let trainInt = null;

    function makeDataset(kind) {
      const r = rng(kind === "xor" ? 11 : kind === "circulos" ? 23 : 37);
      data = [];
      if (kind === "xor") {
        const centers = [[-0.62, -0.62, 0], [0.62, 0.62, 0], [-0.62, 0.62, 1], [0.62, -0.62, 1]];
        centers.forEach(c => {
          for (let i = 0; i < 45; i++) data.push({ x: clamp(c[0] + (r() - .5) * .55, -1, 1), y: clamp(c[1] + (r() - .5) * .55, -1, 1), c: c[2] });
        });
      } else if (kind === "circulos") {
        for (let i = 0; i < 120; i++) {
          const a = r() * Math.PI * 2, rad = Math.sqrt(r()) * .35;
          data.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad, c: 0 });
        }
        for (let i = 0; i < 120; i++) {
          const a = r() * Math.PI * 2, rad = .62 + r() * .3;
          data.push({ x: clamp(Math.cos(a) * rad, -1, 1), y: clamp(Math.sin(a) * rad, -1, 1), c: 1 });
        }
      } else {
        for (let i = 0; i < 200; i++) {
          const c = i % 2;
          data.push({
            x: clamp((c ? .45 : -.45) + (r() - .5) * .9, -1, 1),
            y: clamp((c ? .3 : -.3) + (r() - .5) * .9, -1, 1),
            c
          });
        }
      }
    }

    const actFns = {
      tanh: { f: x => Math.tanh(x), d: y => 1 - y * y },
      sigmoid: { f: x => 1 / (1 + Math.exp(-x)), d: y => y * (1 - y) },
      relu: { f: x => Math.max(0, x), d: y => (y > 0 ? 1 : 0) }
    };

    function initNet() {
      const Hh = Number($("#nb-hidden").value);
      const act = $("#nb-activation").value;
      const r = rng(99);
      const init = (nIn, nOut) => {
        const Wm = [], bv = [];
        for (let j = 0; j < nOut; j++) {
          Wm.push([]);
          for (let i = 0; i < nIn; i++) Wm[j].push((r() - .5) * 2 * Math.sqrt(2 / nIn));
          bv.push((r() - .5) * .2);
        }
        return { W: Wm, b: bv };
      };
      net = { h: init(2, Hh), o: init(Hh, 1), act, hidden: Hh };
      lossHistory = [];
      epoch = 0;
    }

    function forward(x, y) {
      const A = actFns[net.act].f;
      const hIn = net.h.W.map((row, j) => row[0] * x + row[1] * y + net.h.b[j]);
      const hOut = hIn.map(A);
      const oIn = net.o.W[0].reduce((s, w, j) => s + w * hOut[j], 0) + net.o.b[0];
      const out = 1 / (1 + Math.exp(-oIn));
      return { hOut, out };
    }

    function trainEpochs(n) {
      const lr = Number($("#nb-lr").value);
      const A = actFns[net.act];
      let totalLoss = 0;
      for (let e = 0; e < n; e++) {
        totalLoss = 0;
        for (const p of data) {
          const { hOut, out } = forward(p.x, p.y);
          totalLoss += -(p.c * Math.log(out + 1e-9) + (1 - p.c) * Math.log(1 - out + 1e-9));
          const dOut = out - p.c;
          const gradO = hOut.map(() => 0);
          for (let j = 0; j < net.hidden; j++) gradO[j] = dOut * net.o.W[0][j];
          // atualiza saída
          for (let j = 0; j < net.hidden; j++) net.o.W[0][j] -= lr * dOut * hOut[j];
          net.o.b[0] -= lr * dOut;
          // oculta
          for (let j = 0; j < net.hidden; j++) {
            const dh = gradO[j] * A.d(hOut[j]);
            net.h.W[j][0] -= lr * dh * p.x;
            net.h.W[j][1] -= lr * dh * p.y;
            net.h.b[j] -= lr * dh;
          }
        }
        epoch++;
        lossHistory.push(totalLoss / data.length);
        if (lossHistory.length > 400) lossHistory.shift();
      }
      return totalLoss / data.length;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      if (!net) return;
      const pad = 14;
      const cw = (W - pad * 2) / 30, ch = (H - pad * 2) / 22;
      for (let i = 0; i < 30; i++) {
        for (let j = 0; j < 22; j++) {
          const x = -1 + ((i + .5) / 30) * 2;
          const y = 1 - ((j + .5) / 22) * 2;
          const out = forward(x, y).out;
          ctx.fillStyle = out >= .5 ? "rgba(6,214,160," + (0.12 + out * .25).toFixed(2) + ")" : "rgba(56,189,248," + (0.12 + (1 - out) * .25).toFixed(2) + ")";
          ctx.fillRect(pad + i * cw, pad + j * ch, cw + .5, ch + .5);
        }
      }
      data.forEach(p => {
        const cx = pad + ((p.x + 1) / 2) * (W - pad * 2);
        const cy = pad + ((1 - p.y) / 2) * (H - pad * 2);
        ctx.fillStyle = p.c === 1 ? "#06D6A0" : "#38BDF8";
        ctx.strokeStyle = "rgba(0,0,0,.45)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 7); ctx.fill(); ctx.stroke();
      });
      let correct = 0;
      data.forEach(p => { if ((forward(p.x, p.y).out >= .5 ? 1 : 0) === p.c) correct++; });
      const acc = Math.round(correct / data.length * 100);
      $("#nb-status").textContent = "Épocas: " + epoch + " · Acurácia: " + acc + "% · Arquitetura 2 → " + net.hidden + " (" + net.act + ") → 1";
      $("#nb-status").style.color = acc >= 95 ? "var(--success)" : acc >= 80 ? "var(--accent-warm)" : "var(--text-2)";
      drawChart();
    }

    function drawChart() {
      const cW = chart.width, cH = chart.height;
      cctx.clearRect(0, 0, cW, cH);
      cctx.fillStyle = "#94A3B8"; cctx.font = "11px Inter,sans-serif";
      cctx.fillText("loss (entropia cruzada)", 8, 14);
      if (lossHistory.length < 2) { cctx.fillText("pressione Treinar →", 8, 34); return; }
      const max = Math.max(...lossHistory) * 1.1 || 1;
      cctx.strokeStyle = "#F59E0B"; cctx.lineWidth = 2.5;
      cctx.beginPath();
      lossHistory.forEach((v, i) => {
        const x = 8 + (i / Math.max(1, lossHistory.length - 1)) * (cW - 16);
        const y = cH - 10 - (v / max) * (cH - 30);
        if (i === 0) cctx.moveTo(x, y); else cctx.lineTo(x, y);
      });
      cctx.stroke();
    }

    function stopTrain() {
      if (trainInt) { clearInterval(trainInt); trainInt = null; const b = $("#btn-nb-train"); if (b) b.textContent = "▶ Treinar rede"; }
    }

    $("#btn-nb-train").addEventListener("click", function () {
      markUsed("builder", flag);
      if (trainInt) { stopTrain(); return; }
      this.textContent = "⏹ Pausar";
      let ticks = 0;
      trainInt = setInterval(() => {
        trainEpochs(3);
        draw();
        ticks++;
        const loss = lossHistory[lossHistory.length - 1] || 9;
        if (ticks > 120 || loss < 0.02) {
          stopTrain();
          if (loss < 0.05 && NMToast) NMToast.show("Rede treinada! 🕸️", "Loss baixa e fronteira nítida. Mude a ativação e compare.", "success", "🎓");
          if (NMSound) NMSound.play("ding");
        }
      }, 90);
    });

    $("#btn-nb-reset").addEventListener("click", () => {
      stopTrain();
      $("#nb-hidden").value = 6;
      $("#nb-hidden-v").textContent = "6";
      initNet(); draw();
    });
    $("#nb-hidden").addEventListener("input", e => { $("#nb-hidden-v").textContent = e.target.value; });
    $("#nb-hidden").addEventListener("change", () => { stopTrain(); initNet(); draw(); });
    $("#nb-dataset").addEventListener("change", e => { stopTrain(); makeDataset(e.target.value); initNet(); draw(); });
    $("#nb-reinit").addEventListener("click", () => { stopTrain(); initNet(); draw(); });

    makeDataset("xor");
    initNet();
    draw();
  }

  /* ================= 4) TOKENIZADOR ================= */
  function initTokenizer() {
    const input = $("#tok-input");
    if (!input) return;
    const flag = { done: false };
    let mode = "word";

    const PALETTE = ["#F59E0B", "#06D6A0", "#8B5CF6", "#38BDF8", "#F472B6", "#FACC15", "#34D399", "#FB7185", "#A78BFA", "#22D3EE"];

    function tokenizeWords(text) { return text.match(/\S+\s*|\s+/g) || []; }
    function tokenizeChars(text) { return Array.from(text); }
    function tokenizeBPE(text) {
      // BPE de verdade (versão didática): comece por caracteres e funda os pares mais frequentes.
      let tokens = Array.from(text.replace(/\s+/g, " ").trim()).map(c => c === " " ? "␣" : c).filter(Boolean);
      if (!tokens.length) return [];
      for (let m = 0; m < 14; m++) {
        const counts = {};
        for (let i = 0; i < tokens.length - 1; i++) {
          const key = tokens[i] + "¦" + tokens[i + 1];
          counts[key] = (counts[key] || 0) + 1;
        }
        let best = null, bestCount = 1;
        Object.keys(counts).forEach(k => { if (counts[k] > bestCount) { bestCount = counts[k]; best = k; } });
        if (!best) break;
        const [a, b] = best.split("¦");
        const out = [];
        for (let i = 0; i < tokens.length; i++) {
          if (tokens[i] === a && tokens[i + 1] === b) { out.push(a + b); i++; }
          else out.push(tokens[i]);
        }
        tokens = out;
      }
      return tokens.map(t => t.replace(/␣/g, "␣")).map(t => t);
    }

    function render() {
      const text = input.value || "";
      let tokens = mode === "word" ? tokenizeWords(text) : mode === "char" ? tokenizeChars(text) : tokenizeBPE(text);
      const vocab = new Map();
      let nextId = 100;
      const html = tokens.map((t, i) => {
        const key = t;
        if (!vocab.has(key)) vocab.set(key, nextId++);
        const color = PALETTE[i % PALETTE.length];
        const display = t === " " ? "␣" : t.replace(/\s/g, "␣");
        return '<span class="token-chip" style="background:' + color + '" title="token #' + vocab.get(key) + '">' +
          escapeTok(display) + ' <span class="token-id">id ' + vocab.get(key) + "</span></span>";
      }).join("");
      $("#tok-output").innerHTML = html || '<span class="muted">Digite algo acima…</span>';
      $("#tok-stats").textContent = tokens.length + " tokens · " + new Set(tokens).size + " únicos · " + text.length + " caracteres · ≈ " + Math.max(1, Math.round(text.length / 4)) + " tokens estimados num LLM real";
      markUsed("tokenizer", flag);
    }
    function escapeTok(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

    $$("#tok-modes button").forEach(b => b.addEventListener("click", () => {
      mode = b.getAttribute("data-tokmode");
      $$("#tok-modes button").forEach(x => {
        x.classList.toggle("btn-primary", x === b);
        x.classList.toggle("btn-secondary", x !== b);
      });
      render();
    }));
    input.addEventListener("input", render);
    render();
  }

  /* ================= 5) FILTROS CNN ================= */
  function initCNN() {
    const src = $("#exp-cnn-source");
    const dst = $("#exp-cnn-out");
    if (!src || !dst) return;
    const flag = { done: false };
    const sctx = src.getContext("2d");
    const dctx = dst.getContext("2d");
    const W = src.width, H = src.height;

    const KERNELS = {
      bordas: { name: "Detector de bordas (Sobel)", k: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], norm: 4, bias: 0 },
      desfoque: { name: "Desfoque (blur)", k: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], norm: 9, bias: 0 },
      nitidez: { name: "Nitidez (sharpen)", k: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]], norm: 1, bias: 0 },
      relevo: { name: "Relevo (emboss)", k: [[-2, -1, 0], [-1, 1, 1], [0, 1, 2]], norm: 1, bias: 90 }
    };
    let current = "bordas";

    function drawDemoScene() {
      const g = sctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#38BDF8"); g.addColorStop(.62, "#FDE68A"); g.addColorStop(.63, "#166534"); g.addColorStop(1, "#14532D");
      sctx.fillStyle = g; sctx.fillRect(0, 0, W, H);
      sctx.fillStyle = "#FACC15";
      sctx.beginPath(); sctx.arc(90, 70, 30, 0, 7); sctx.fill();
      sctx.fillStyle = "#DC2626";
      sctx.beginPath(); sctx.arc(290, 150, 52, 0, 7); sctx.fill();
      sctx.strokeStyle = "#fff"; sctx.lineWidth = 5;
      sctx.strokeRect(160, 60, 110, 80);
      sctx.fillStyle = "#111827";
      for (let i = 0; i < 12; i++) sctx.fillRect(30 + i * 34, 235 + (i % 3) * 8, 18, 40);
      sctx.fillStyle = "#fff"; sctx.font = "bold 26px Inter,sans-serif";
      sctx.fillText("NeuroMind", 215, 205);
    }

    function applyFilter() {
      const K = KERNELS[current];
      const stride = Number($("#cnn-stride").value);
      $("#cnn-stride-v").textContent = stride;
      $("#cnn-kernel-name").textContent = K.name;
      $("#cnn-kernel-matrix").textContent = K.k.map(r => r.map(v => (v > 0 ? "+" : "") + v).join("  ")).join("\n");
      const srcData = sctx.getImageData(0, 0, W, H).data;
      const out = dctx.createImageData(W, H);
      const od = out.data;
      const half = 1;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          let r = 0, g = 0, b = 0, a = 255;
          if (stride === 1 || (x % stride === 0 && y % stride === 0)) {
            for (let ky = -half; ky <= half; ky++) {
              for (let kx = -half; kx <= half; kx++) {
                const sx = clamp(x + kx, 0, W - 1), sy = clamp(y + ky, 0, H - 1);
                const idx = (sy * W + sx) * 4;
                const kv = K.k[ky + half][kx + half];
                r += srcData[idx] * kv; g += srcData[idx + 1] * kv; b += srcData[idx + 2] * kv;
              }
            }
            r = r / K.norm + K.bias; g = g / K.norm + K.bias; b = b / K.norm + K.bias;
            a = 255;
          } else {
            const idx = (y * W + x) * 4;
            r = srcData[idx]; g = srcData[idx + 1]; b = srcData[idx + 2]; a = 255;
          }
          const oi = (y * W + x) * 4;
          od[oi] = clamp(r, 0, 255); od[oi + 1] = clamp(g, 0, 255); od[oi + 2] = clamp(b, 0, 255); od[oi + 3] = a;
        }
      }
      dctx.putImageData(out, 0, 0);
      markUsed("cnn", flag);
    }

    $$("#cnn-filters button").forEach(b => b.addEventListener("click", () => {
      current = b.getAttribute("data-filter");
      $$("#cnn-filters button").forEach(x => {
        x.classList.toggle("btn-primary", x === b);
        x.classList.toggle("btn-secondary", x !== b);
      });
      applyFilter();
    }));
    $("#cnn-stride").addEventListener("input", applyFilter);
    $("#cnn-upload").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const img = new Image();
      img.onload = () => {
        sctx.clearRect(0, 0, W, H);
        // desenha cobrindo o canvas mantendo proporção
        const scale = Math.max(W / img.width, H / img.height);
        const dw = img.width * scale, dh = img.height * scale;
        sctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        applyFilter();
        if (NMToast) NMToast.show("Imagem carregada! 🖼️", "O filtro foi aplicado à sua foto. Teste cada kernel.", "success", "👁️");
      };
      img.src = URL.createObjectURL(file);
    });
    $("#btn-cnn-demo").addEventListener("click", () => { drawDemoScene(); applyFilter(); });

    drawDemoScene();
    applyFilter();
  }

  /* ================= 6) CLASSIFICADOR AO VIVO ================= */
  function make2DDataset(kind) {
    const r = rng(kind.length * 100 + 5);
    const pts = [];
    if (kind === "circulos") {
      for (let i = 0; i < 60; i++) { const a = r() * 6.28, rad = Math.sqrt(r()) * .3; pts.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad, c: 0 }); }
      for (let i = 0; i < 60; i++) { const a = r() * 6.28, rad = .55 + r() * .35; pts.push({ x: clamp(Math.cos(a) * rad, -.95, .95), y: clamp(Math.sin(a) * rad, -.95, .95), c: 1 }); }
    } else if (kind === "luas") {
      for (let i = 0; i < 60; i++) {
        const a = r() * Math.PI;
        pts.push({ x: Math.cos(a) * .7 + (r() - .5) * .16, y: Math.sin(a) * .7 - .15 + (r() - .5) * .16, c: 0 });
      }
      for (let i = 0; i < 60; i++) {
        const a = r() * Math.PI;
        pts.push({ x: Math.cos(a + Math.PI) * .55 + .12 + (r() - .5) * .16, y: Math.sin(a + Math.PI) * .55 + .28 + (r() - .5) * .16, c: 1 });
      }
    } else if (kind === "xor") {
      [[-.55, -.55, 0], [.55, -.55, 1], [-.55, .55, 1], [.55, .55, 0]].forEach(cn => {
        for (let i = 0; i < 32; i++) pts.push({ x: clamp(cn[0] + (r() - .5) * .5, -.95, .95), y: clamp(cn[1] + (r() - .5) * .5, -.95, .95), c: cn[2] });
      });
    } else {
      for (let i = 0; i < 55; i++) pts.push({ x: -.5 + (r() - .5) * .7, y: -.35 + (r() - .5) * .8, c: 0 });
      for (let i = 0; i < 55; i++) pts.push({ x: .5 + (r() - .5) * .7, y: .35 + (r() - .5) * .8, c: 1 });
    }
    return pts;
  }

  function fitLinearSVM(pts) {
    // perceptron como aproximação didática da fronteira linear
    let w1 = 0.5, w2 = 0.1, b = 0;
    for (let e = 0; e < 60; e++) {
      pts.forEach(p => {
        const label = p.c === 1 ? 1 : -1;
        if ((w1 * p.x + w2 * p.y + b) * label <= 0) {
          w1 += .3 * label * p.x; w2 += .3 * label * p.y; b += .3 * label;
        }
      });
    }
    return (x, y) => (w1 * x + w2 * y + b) >= 0 ? 1 : 0;
  }

  function fitTree(pts, depth) {
    depth = depth || 3;
    if (!pts.length) return () => 0;
    const maj = pts.reduce((s, p) => s + p.c, 0) > pts.length / 2 ? 1 : 0;
    if (depth === 0 || pts.every(p => p.c === pts[0].c)) return () => maj;
    function gini(arr) {
      if (!arr.length) return 0;
      const p1 = arr.reduce((s, p) => s + p.c, 0) / arr.length;
      return 2 * p1 * (1 - p1);
    }
    let best = null;
    ["x", "y"].forEach(ax => {
      const vals = pts.map(p => p[ax]).slice().sort((a, b) => a - b);
      for (let i = 1; i < vals.length; i++) {
        const t = (vals[i - 1] + vals[i]) / 2;
        const L = pts.filter(p => p[ax] <= t), R = pts.filter(p => p[ax] > t);
        if (!L.length || !R.length) continue;
        const score = (L.length * gini(L) + R.length * gini(R)) / pts.length;
        if (!best || score < best.score) best = { ax, t, score, L, R };
      }
    });
    if (!best) return () => maj;
    const left = fitTree(best.L, depth - 1), right = fitTree(best.R, depth - 1);
    return (x, y) => (best.ax === "x" ? x : y) <= best.t ? left(x, y) : right(x, y);
  }

  function knnPredict(pts, k) {
    return (x, y) => {
      const sorted = pts.map(p => ({ d: (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y), c: p.c }))
        .sort((a, b) => a.d - b.d).slice(0, k);
      const votes = sorted.reduce((s, p) => s + p.c, 0);
      return votes * 2 >= k ? 1 : 0;
    };
  }

  function initClassifier() {
    const canvas = $("#exp-classifier-canvas");
    if (!canvas) return;
    const flag = { done: false };
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height, pad = 18;
    let pts = make2DDataset("blobs");
    let extra = null;
    let compare = false;

    function getPredictor(algo) {
      if (algo === "knn") return knnPredict(pts, Number($("#cl-k").value));
      if (algo === "arvore") return fitTree(pts, 3);
      return fitLinearSVM(pts);
    }

    function renderTo(c, algo, label) {
      const cctx = c.getContext("2d");
      const cW = c.width, cH = c.height;
      const cellsX = Math.ceil(cW / 18), cellsY = Math.ceil(cH / 18);
      const pred = getPredictor(algo);
      for (let i = 0; i < cellsX; i++) {
        for (let j = 0; j < cellsY; j++) {
          const x = -1 + ((i + .5) / cellsX) * 2;
          const y = 1 - ((j + .5) / cellsY) * 2;
          const cls = pred(x, y);
          cctx.fillStyle = cls === 1 ? "rgba(6,214,160,.22)" : "rgba(56,189,248,.22)";
          cctx.fillRect(i * 18, j * 18, 18, 18);
        }
      }
      pts.forEach(p => {
        const cx = ((p.x + 1) / 2) * cW, cy = ((1 - p.y) / 2) * cH;
        cctx.fillStyle = p.c === 1 ? "#06D6A0" : "#38BDF8";
        cctx.beginPath(); cctx.arc(cx, cy, label ? 3 : 5, 0, 7); cctx.fill();
      });
      if (label) {
        cctx.fillStyle = "rgba(10,10,15,.75)";
        cctx.fillRect(6, 6, cctx.measureText(label).width + 90, 24);
        cctx.fillStyle = "#fff"; cctx.font = "bold 13px Inter,sans-serif";
        cctx.fillText(label, 12, 23);
      }
      const acc = pts.filter(p => pred(p.x, p.y) === p.c).length;
      return Math.round(acc / pts.length * 100);
    }

    function draw() {
      const algo = $("#cl-algo").value;
      $("#cl-k-v").textContent = $("#cl-k").value;
      const acc = renderTo(canvas, algo, null);
      $("#cl-acc").textContent = "Acurácia no treino: " + acc + "%";
      $("#cl-acc").style.color = acc >= 95 ? "var(--success)" : acc >= 75 ? "var(--accent-warm)" : "var(--danger)";

      const wrap = $("#cl-compare-wrap");
      if (compare && wrap) {
        wrap.classList.remove("hidden");
        const specs = [["knn", "KNN"], ["svm", "SVM (linear)"], ["arvore", "Árvore"]];
        specs.forEach((s, i) => {
          const c = $("#cl-compare-" + i);
          if (c) {
            const a = renderTo(c, s[0], s[1]);
            const lbl = $("#cl-compare-acc-" + i);
            if (lbl) lbl.textContent = a + "%";
          }
        });
      } else if (wrap) wrap.classList.add("hidden");

      if (extra) {
        const pred = getPredictor(algo);
        const cls = pred(extra.x, extra.y);
        const cx = ((extra.x + 1) / 2) * W, cy = ((1 - extra.y) / 2) * H;
        ctx.strokeStyle = cls === 1 ? "#06D6A0" : "#38BDF8";
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(cx, cy, 13, 0, 7); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.font = "bold 14px Inter,sans-serif";
        ctx.fillText(cls === 1 ? "Classe B (verde)" : "Classe A (azul)", cx + 18, cy - 10);
      }
    }

    canvas.addEventListener("pointerdown", e => {
      const r = canvas.getBoundingClientRect();
      const px = (e.clientX - r.left) * (canvas.width / r.width);
      const py = (e.clientY - r.top) * (canvas.height / r.height);
      extra = { x: (px / W) * 2 - 1, y: 1 - (py / H) * 2 };
      draw();
      markUsed("classifier", flag);
      if (NMToast && !flag.toastShown) {
        flag.toastShown = true;
        NMToast.show("Novo ponto classificado! 🎯", "Clique em outro lugar para testar outra região — e compare os algoritmos.", "info", "🧭");
      }
    });

    $("#cl-algo").addEventListener("change", draw);
    $("#cl-k").addEventListener("input", draw);
    $("#cl-dataset").addEventListener("change", e => { pts = make2DDataset(e.target.value); extra = null; draw(); });
    $("#cl-compare").addEventListener("change", e => { compare = e.target.checked; draw(); markUsed("classifier", flag); });
    $("#btn-cl-reset").addEventListener("click", () => { pts = make2DDataset($("#cl-dataset").value); extra = null; draw(); });

    draw();
  }

  /* ================= 7) GERADOR MARKOV ================= */
  function initGenerator() {
    const corpusEl = $("#gen-corpus");
    const outEl = $("#gen-output");
    const candEl = $("#gen-candidates");
    if (!corpusEl || !outEl) return;
    const flag = { done: false };
    let chain = {};
    let vocab = [];
    let generated = [];
    let genInt = null;

    function buildChain(text) {
      chain = {};
      const words = text.toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, " ").split(/\s+/).filter(Boolean);
      vocab = Array.from(new Set(words));
      for (let i = 0; i < words.length - 1; i++) {
        const w = words[i];
        if (!chain[w]) chain[w] = {};
        chain[w][words[i + 1]] = (chain[w][words[i + 1]] || 0) + 1;
      }
      return words;
    }

    function candidates(word, temp) {
      const nexts = chain[word];
      if (!nexts) return [];
      const entries = Object.entries(nexts).map(([w, c]) => ({ w, c }));
      const total = entries.reduce((s, e) => s + e.c, 0);
      const scaled = entries.map(e => ({ w: e.w, p: Math.pow(e.c / total, 1 / temp) }));
      const sum = scaled.reduce((s, e) => s + e.p, 0);
      scaled.forEach(e => e.p = e.p / sum);
      return scaled.sort((a, b) => b.p - a.p);
    }

    function pick(cands) {
      let r = Math.random();
      for (const c of cands) { if (r <= c.p) return c.w; r -= c.p; }
      return cands[0].w;
    }

    function renderCandidates(word) {
      const temp = Number($("#gen-temp").value);
      $("#gen-temp-v").textContent = temp.toFixed(1);
      const cands = candidates(word, temp);
      if (!cands.length) { candEl.innerHTML = '<span class="muted">Sem candidatos (palavra fora do corpus).</span>'; return ""; }
      candEl.innerHTML =
        '<p style="font-size:.9rem;margin-bottom:.5rem">Próxima palavra após <strong>“' + escapeGen(word) + '”</strong> (temperatura ' + temp.toFixed(1) + "):</p>" +
        cands.slice(0, 6).map(c =>
          '<div class="slider-row" style="margin-bottom:.35rem"><span style="min-width:130px;font-weight:700">' + escapeGen(c.w) + '</span>' +
          '<div class="progress-track" style="flex:1"><div class="progress-bar" style="width:' + (c.p * 100).toFixed(1) + '%"></div></div>' +
          '<span class="val" style="min-width:56px">' + (c.p * 100).toFixed(0) + "%</span></div>"
        ).join("");
      return cands;
    }
    function escapeGen(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

    function renderOutput() {
      outEl.textContent = generated.join(" ") || "Gere algumas palavras →";
    }

    function stopGen() { if (genInt) { clearInterval(genInt); genInt = null; const b = $("#btn-gen-run"); if (b) b.textContent = "▶ Gerar texto"; } }

    $("#btn-gen-run").addEventListener("click", function () {
      markUsed("generator", flag);
      if (genInt) { stopGen(); return; }
      const words = buildChain(corpusEl.value);
      if (!vocab.length) { NMToast.show("Corpus vazio", "Cole algum texto para treinar o modelo Markov.", "error", "⚠️"); return; }
      let current = $("#gen-seed").value.trim().toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");
      if (!chain[current]) current = vocab[Math.floor(Math.random() * vocab.length)];
      if (!generated.length) generated = [current];
      this.textContent = "⏹ Pausar";
      genInt = setInterval(() => {
        const temp = Number($("#gen-temp").value);
        const cands = candidates(current, temp);
        if (!cands.length) { stopGen(); this.textContent = "▶ Gerar texto"; return; }
        renderCandidates(current);
        current = pick(cands);
        generated.push(current);
        if (generated.length > 90) generated.shift();
        renderOutput();
      }, 650);
    });

    $("#btn-gen-reset").addEventListener("click", () => {
      stopGen();
      generated = [];
      buildChain(corpusEl.value);
      renderOutput();
      candEl.innerHTML = '<span class="muted">Clique em “Gerar texto” para ver as probabilidades.</span>';
    });
    $("#gen-temp").addEventListener("input", () => {
      const last = generated[generated.length - 1];
      if (last) renderCandidates(last);
      else $("#gen-temp-v").textContent = Number($("#gen-temp").value).toFixed(1);
    });
    corpusEl.addEventListener("input", () => { buildChain(corpusEl.value); });

    buildChain(corpusEl.value);
    renderOutput();
  }

  /* ================= Mini-perceptron da landing ================= */
  function initMiniPreview() {
    const canvas = $("#mini-perceptron");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height, pad = 26;
    const X = x => pad + ((x + 5) / 10) * (W - pad * 2);
    const Y = y => H / 2 - (y / 5) * (H / 2 - pad);
    const r = rng(1234);
    const pts = [];
    for (let i = 0; i < 12; i++) pts.push({ x: -3.5 + r() * 2.6, y: -2.5 + r() * 5, c: 0 });
    for (let i = 0; i < 12; i++) pts.push({ x: 1 + r() * 2.8, y: -2.5 + r() * 5, c: 1 });

    function draw() {
      const w1 = Number($("#mp-w1").value), w2 = Number($("#mp-w2").value), b = Number($("#mp-bias").value);
      $("#mp-w1-v").textContent = w1.toFixed(1);
      $("#mp-w2-v").textContent = w2.toFixed(1);
      $("#mp-bias-v").textContent = b.toFixed(1);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(148,163,184,.4)";
      ctx.beginPath(); ctx.moveTo(X(0), pad); ctx.lineTo(X(0), H - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, Y(0)); ctx.lineTo(W - pad, Y(0)); ctx.stroke();
      ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
      ctx.beginPath();
      if (Math.abs(w2) > .05) {
        const yAt = x => -(w1 * x + b) / w2;
        ctx.moveTo(X(-5), Y(yAt(-5))); ctx.lineTo(X(5), Y(yAt(5)));
      } else {
        const x0 = -b / (w1 || .001);
        ctx.moveTo(X(x0), pad); ctx.lineTo(X(x0), H - pad);
      }
      ctx.stroke(); ctx.setLineDash([]);
      pts.forEach(p => {
        const pred = (w1 * p.x + w2 * p.y + b) >= 0 ? 1 : 0;
        ctx.fillStyle = p.c === 0 ? "#EF4444" : "#38BDF8";
        ctx.strokeStyle = pred === p.c ? "rgba(255,255,255,.9)" : "#FFE066";
        ctx.lineWidth = pred === p.c ? 2 : 3.5;
        ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 7, 0, 7); ctx.fill(); ctx.stroke();
      });
      const correct = pts.filter(p => ((w1 * p.x + w2 * p.y + b) >= 0 ? 1 : 0) === p.c).length;
      $("#mp-eq").textContent = "f(x) = " + w1.toFixed(1) + "·x₁ + " + w2.toFixed(1) + "·x₂ + " + b.toFixed(1) + " → " + Math.round(correct / pts.length * 100) + "% corretos";
    }
    ["mp-w1", "mp-w2", "mp-bias"].forEach(id => $("#" + id).addEventListener("input", draw));
    draw();
  }

  /* ================= Boot ================= */
  const inited = {};
  function initExperiment(id) {
    if (inited[id]) return;
    inited[id] = true;
    try {
      if (id === "perceptron") initPerceptron();
      else if (id === "gradient") initGradient();
      else if (id === "builder") initBuilder();
      else if (id === "tokenizer") initTokenizer();
      else if (id === "cnn") initCNN();
      else if (id === "classifier") initClassifier();
      else if (id === "generator") initGenerator();
    } catch (err) {
      console.error("Erro no experimento " + id, err);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMiniPreview();
    ["perceptron", "gradient", "builder", "tokenizer", "cnn", "classifier", "generator"].forEach(id => {
      if (global.NMApp && NMApp.onTab) NMApp.onTab(id, () => initExperiment(id));
    });
    // experimento da aba inicial (ou âncora)
    const hash = location.hash.replace("#", "");
    const valid = ["perceptron", "gradient", "builder", "tokenizer", "cnn", "classifier", "generator"];
    initExperiment(valid.includes(hash) ? hash : "perceptron");
  });

  global.NMPlayground = { initExperiment, initMiniPreview };
})(window);
