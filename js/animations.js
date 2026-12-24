/* =====================================================================
   NEUROMIND ACADEMY — animations.js
   Canvas de rede neural, contadores, reveals, tilt, ripple,
   confetes, sons (WebAudio) e o easter egg do Konami Code.
   ===================================================================== */
(function (global) {
  "use strict";

  const REDUCED = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function debounce(fn, wait) {
    let t = null;
    return function () {
      const args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(ctx, args), wait);
    };
  }

  /* ---------- Confetes ---------- */
  const NMConfetti = {
    burst(opts) {
      if (REDUCED) return;
      opts = opts || {};
      const count = opts.count || 110;
      let canvas = document.getElementById("confetti-canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "confetti-canvas";
        document.body.appendChild(canvas);
      }
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.scale(dpr, dpr);

      const colors = ["#6C3AED", "#8B5CF6", "#06D6A0", "#F59E0B", "#EF4444", "#38BDF8"];
      const cx = typeof opts.x === "number" ? opts.x : innerWidth / 2;
      const cy = typeof opts.y === "number" ? opts.y : innerHeight * 0.35;
      const parts = [];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 2 + Math.random() * 7;
        parts.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 4,
          g: 0.16 + Math.random() * 0.12,
          size: 4 + Math.random() * 6,
          color: colors[(Math.random() * colors.length) | 0],
          rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .3,
          shape: Math.random() < .25 ? "circle" : "rect",
          life: 1
        });
      }
      const start = performance.now();
      function frame(now) {
        const t = (now - start) / 1000;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        let alive = false;
        parts.forEach(p => {
          if (p.life <= 0) return;
          alive = true;
          p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .985; p.rot += p.vr;
          p.life = Math.max(0, 1 - t / 2.4);
          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, 7); ctx.fill(); }
          else ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .66);
          ctx.restore();
        });
        if (alive && t < 2.6) requestAnimationFrame(frame);
        else ctx.clearRect(0, 0, innerWidth, innerHeight);
      }
      requestAnimationFrame(frame);
    }
  };

  /* ---------- Sons sintetizados (WebAudio, sem arquivos) ---------- */
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function tone(freq, t0, dur, type, vol) {
    const ac = ensureAudio(); if (!ac) return;
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type || "sine"; osc.frequency.value = freq;
    const start = ac.currentTime + (t0 || 0);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(vol || .12, start + .02);
    g.gain.exponentialRampToValueAtTime(.0001, start + dur);
    osc.connect(g); g.connect(ac.destination);
    osc.start(start); osc.stop(start + dur + .05);
  }
  const NMSound = {
    play(kind) {
      try {
        if (kind === "ding") { tone(1318, 0, .25, "sine", .1); tone(1760, .07, .3, "sine", .08); }
        else if (kind === "error") { tone(220, 0, .2, "square", .06); tone(185, .09, .25, "square", .05); }
        else if (kind === "click") { tone(660, 0, .08, "sine", .05); }
        else if (kind === "achievement") { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .09, .35, "triangle", .1)); }
        else if (kind === "fanfare") { [523, 523, 523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * .12, .4, "triangle", .11)); }
        else if (kind === "xp") { tone(987, 0, .18, "sine", .08); tone(1318, .06, .22, "sine", .07); }
      } catch (e) { /* áudio indisponível: silêncio elegante */ }
    }
  };

  /* ---------- Rede neural animada (hero) ---------- */
  function initNeuralCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, nodes = [], raf = null, running = false, visible = true;
    const COLORS = ["108,58,237", "6,214,160", "245,158,11"];

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      W = r.width; H = Math.max(r.height, 320);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(24, Math.min(90, Math.floor(W * H / 16000)));
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
          r: 1 + Math.random() * 2.2,
          c: COLORS[(Math.random() * COLORS.length) | 0]
        });
      }
      if (REDUCED) drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.strokeStyle = "rgba(139,92,246," + ((1 - dist / 135) * .4).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.fillStyle = "rgba(" + n.c + ",.9)";
        ctx.shadowColor = "rgba(" + n.c + ",.8)"; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill();
        ctx.shadowBlur = 0;
      });
    }

    function step() {
      if (!running) return;
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });
      drawFrame();
      raf = requestAnimationFrame(step);
    }
    function play() { if (!running && visible && !REDUCED) { running = true; raf = requestAnimationFrame(step); } }
    function pause() { running = false; if (raf) cancelAnimationFrame(raf); }

    resize();
    global.addEventListener("resize", debounce(resize, 180));
    if ("IntersectionObserver" in global) {
      new IntersectionObserver(entries => {
        entries.forEach(e => {
          visible = e.isIntersecting;
          if (visible) play(); else pause();
        });
      }, { threshold: .05 }).observe(canvas);
    }
    play();
  }

  /* ---------- Contadores animados ---------- */
  function initCounters(scope) {
    const els = (scope || document).querySelectorAll("[data-count]");
    if (!("IntersectionObserver" in global)) { els.forEach(runCounter); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); io.unobserve(e.target); } });
    }, { threshold: .4 });
    els.forEach(el => io.observe(el));
  }
  function runCounter(el) {
    const target = Number(el.getAttribute("data-count")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1500; const t0 = performance.now();
    if (REDUCED) { el.textContent = target.toLocaleString("pt-BR") + suffix; return; }
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("pt-BR") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal(scope) {
    const els = (scope || document).querySelectorAll(".reveal");
    if (!("IntersectionObserver" in global) || REDUCED) { els.forEach(el => el.classList.add("revealed")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); } });
    }, { threshold: .12 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Tilt 3D ---------- */
  function initTilt(scope) {
    if (REDUCED || !global.matchMedia("(pointer: fine)").matches) return;
    (scope || document).querySelectorAll(".tilt").forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        card.style.transform = "perspective(700px) rotateY(" + (px * 7).toFixed(2) + "deg) rotateX(" + (-py * 7).toFixed(2) + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------- Ripple nos botões ---------- */
  function initRipple() {
    document.addEventListener("pointerdown", e => {
      const btn = e.target.closest(".btn");
      if (!btn || btn.disabled) return;
      const r = btn.getBoundingClientRect();
      const ink = document.createElement("span");
      ink.className = "ripple-ink";
      const size = Math.max(r.width, r.height);
      ink.style.width = ink.style.height = size + "px";
      ink.style.left = (e.clientX - r.left - size / 2) + "px";
      ink.style.top = (e.clientY - r.top - size / 2) + "px";
      btn.appendChild(ink);
      setTimeout(() => ink.remove(), 600);
    });
  }

  /* ---------- Konami Code (easter egg) ---------- */
  function initKonami(onTrigger) {
    const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let idx = 0;
    document.addEventListener("keydown", e => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      idx = (key === seq[idx]) ? idx + 1 : (key === seq[0] ? 1 : 0);
      if (idx === seq.length) {
        idx = 0;
        if (typeof onTrigger === "function") onTrigger();
      }
    });
  }

  /* ---------- Glow que segue o cursor ---------- */
  function initCursorGlow() {
    if (REDUCED || !global.matchMedia("(pointer: fine)").matches) return;
    const glow = document.createElement("div");
    glow.id = "cursor-glow";
    document.body.appendChild(glow);
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    document.addEventListener("pointermove", debounce(e => { tx = e.clientX; ty = e.clientY; }, 16));
    (function loop() {
      x += (tx - x) * .08; y += (ty - y) * .08;
      glow.style.left = x + "px"; glow.style.top = y + "px";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Progresso de leitura (aula) ---------- */
  function initReadingProgress() {
    const bar = document.getElementById("reading-progress");
    if (!bar) return;
    const onScroll = debounce(() => {
      const h = document.documentElement;
      const max = h.scrollHeight - innerHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = pct.toFixed(1) + "%";
    }, 30);
    global.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  global.NMConfetti = NMConfetti;
  global.NMSound = NMSound;
  global.NMAnim = {
    debounce, initNeuralCanvas, initCounters, initReveal, initTilt,
    initRipple, initKonami, initCursorGlow, initReadingProgress, ensureAudio
  };
})(window);
