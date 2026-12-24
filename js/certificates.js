/* =====================================================================
   NEUROMIND ACADEMY — certificates.js
   Geração do certificado em canvas (PNG), impressão em PDF e
   compartilhamento — com animação épica de celebração.
   ===================================================================== */
(function (global) {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const P = global.NMProgress;
  const D = global.NEUROMIND_DATA;

  let certCode = "";
  let celebrated = false;

  /* hash simples e determinístico (código de verificação) */
  function makeCode(seedStr) {
    let h1 = 0xdeadbeef, h2 = 0x41c64e6d;
    for (let i = 0; i < seedStr.length; i++) {
      const ch = seedStr.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = (h1 ^ (h1 >>> 16)) >>> 0;
    h2 = (h2 ^ (h2 >>> 16)) >>> 0;
    const hex = (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0")).toUpperCase();
    return "NM-" + hex.slice(0, 4) + "-" + hex.slice(4, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16);
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "", yy = y;
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, yy);
        line = w;
        yy += lineHeight;
      } else line = test;
    }
    if (line) ctx.fillText(line, x, yy);
    return yy + lineHeight;
  }

  function drawQR(ctx, x, y, size, seedStr) {
    // QR decorativo determinístico (não é um QR real escaneável — é marca visual)
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const cells = 21, s = size / cells;
    ctx.fillStyle = "#fff";
    ctx.fillRect(x - 8, y - 8, size + 16, size + 16);
    ctx.fillStyle = "#0F172A";
    const finder = (fx, fy) => {
      ctx.fillRect(x + fx * s, y + fy * s, s * 7, s * 7);
      ctx.fillStyle = "#fff"; ctx.fillRect(x + (fx + 1) * s, y + (fy + 1) * s, s * 5, s * 5);
      ctx.fillStyle = "#0F172A"; ctx.fillRect(x + (fx + 2) * s, y + (fy + 2) * s, s * 3, s * 3);
    };
    for (let i = 0; i < cells; i++) {
      for (let j = 0; j < cells; j++) {
        const inFinder = (i < 8 && j < 8) || (i > cells - 9 && j < 8) || (i < 8 && j > cells - 9);
        if (!inFinder && rnd() > .52) ctx.fillRect(x + i * s, y + j * s, s, s);
      }
    }
    finder(0, 0); finder(cells - 7, 0); finder(0, cells - 7);
  }

  function drawCertificate() {
    const canvas = $("#cert-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const name = P.getName() || "Aluno NeuroMind";
    const info = P.levelInfo(P.state.xp);
    const hours = Math.max(1, Math.round(P.state.studySeconds / 3600));
    const dateStr = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
    certCode = makeCode(name + "|" + P.state.xp + "|" + P.state.completedLessons.length + "|NEUROMIND");

    // papel
    const paperGrad = ctx.createLinearGradient(0, 0, W, H);
    paperGrad.addColorStop(0, "#FDFCF8"); paperGrad.addColorStop(1, "#F4F1E8");
    ctx.fillStyle = paperGrad;
    ctx.fillRect(0, 0, W, H);

    // moldura ornamental com gradiente
    const borderGrad = ctx.createLinearGradient(0, 0, W, H);
    borderGrad.addColorStop(0, "#6C3AED"); borderGrad.addColorStop(.5, "#8B5CF6"); borderGrad.addColorStop(1, "#06D6A0");
    ctx.strokeStyle = borderGrad; ctx.lineWidth = 10;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = "rgba(108,58,237,.35)"; ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, W - 104, H - 104);
    // cantos decorativos
    ctx.fillStyle = "#6C3AED";
    [[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28]].forEach(([cx, cy]) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
      ctx.fillRect(-14, -14, 28, 28); ctx.restore();
    });

    const cx = W / 2;
    ctx.textAlign = "center";

    // logo
    const lg = ctx.createLinearGradient(cx - 45, 92, cx + 45, 182);
    lg.addColorStop(0, "#6C3AED"); lg.addColorStop(1, "#06D6A0");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.roundRect(cx - 45, 92, 90, 90, 24);
    ctx.fill();
    ctx.fillStyle = "#fff";
    const nodes = [[-22, -18], [0, -28], [20, -16], [-12, 0], [14, 4], [-4, 22]];
    nodes.forEach(n => { ctx.beginPath(); ctx.arc(cx + n[0], 137 + n[1], 6, 0, 7); ctx.fill(); });
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 18, 122); ctx.lineTo(cx - 10, 136); ctx.lineTo(cx - 4, 158);
    ctx.moveTo(cx + 16, 124); ctx.lineTo(cx + 12, 140);
    ctx.stroke();

    ctx.fillStyle = "#4C1D95";
    ctx.font = "900 34px Inter, system-ui, sans-serif";
    ctx.fillText("NEUROMIND ACADEMY", cx, 232);

    ctx.font = "600 19px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#64748B";
    ctx.fillText("P L A T A F O R M A   D E   I N T E L I G Ê N C I A   A R T I F I C I A L", cx, 266);

    ctx.fillStyle = "#0F172A";
    ctx.font = "900 62px Inter, system-ui, sans-serif";
    ctx.fillText("CERTIFICADO", cx, 356);
    ctx.font = "800 30px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#6C3AED";
    ctx.fillText("DE CONCLUSÃO", cx, 398);

    // divisor dourado
    const div = ctx.createLinearGradient(cx - 220, 0, cx + 220, 0);
    div.addColorStop(0, "rgba(245,158,11,0)"); div.addColorStop(.5, "#F59E0B"); div.addColorStop(1, "rgba(245,158,11,0)");
    ctx.fillStyle = div;
    ctx.fillRect(cx - 220, 424, 440, 3);

    ctx.fillStyle = "#334155";
    ctx.font = "500 24px Inter, system-ui, sans-serif";
    ctx.fillText("Certificamos que", cx, 488);

    ctx.fillStyle = "#4C1D95";
    ctx.font = "italic 800 64px Georgia, 'Times New Roman', serif";
    ctx.fillText(name, cx, 572);

    ctx.fillStyle = "#334155";
    ctx.font = "500 23px Inter, system-ui, sans-serif";
    const body = "concluiu com sucesso todos os 12 módulos da trilha completa de Inteligência Artificial da NeuroMind Academy, " +
      "demonstrando proficiência em Machine Learning, Deep Learning, Redes Neurais, Processamento de Linguagem Natural, " +
      "Visão Computacional e IA Generativa.";
    wrapText(ctx, body, cx, 640, 1120, 36);

    // faixa de estatísticas
    const statsY = 792;
    ctx.fillStyle = "rgba(108,58,237,.08)";
    ctx.beginPath(); ctx.roundRect(cx - 470, statsY - 42, 940, 96, 18); ctx.fill();
    ctx.font = "800 26px Inter, system-ui, sans-serif"; ctx.fillStyle = "#0F172A";
    ctx.fillText("Nível " + info.level + " · " + info.title, cx - 240, statsY + 16);
    ctx.fillText(hours + (hours === 1 ? " hora" : " horas") + " de estudo", cx + 240, statsY + 16);
    ctx.font = "600 18px Inter, system-ui, sans-serif"; ctx.fillStyle = "#64748B";
    ctx.fillText(P.state.xp.toLocaleString("pt-BR") + " XP conquistados", cx, statsY + 38);

    // rodapé: data, código, QR e assinatura
    ctx.textAlign = "left";
    ctx.fillStyle = "#334155"; ctx.font = "600 21px Inter, system-ui, sans-serif";
    ctx.fillText("Data de conclusão", 130, 930);
    ctx.fillStyle = "#0F172A"; ctx.font = "800 23px Inter, system-ui, sans-serif";
    ctx.fillText(dateStr, 130, 962);

    ctx.fillStyle = "#334155"; ctx.font = "600 21px Inter, system-ui, sans-serif";
    ctx.fillText("Código de verificação", 130, 1012);
    ctx.fillStyle = "#6C3AED"; ctx.font = "800 23px 'JetBrains Mono', ui-monospace, monospace";
    ctx.fillText(certCode, 130, 1044);

    drawQR(ctx, W - 250, 876, 130, certCode);

    ctx.textAlign = "center";
    ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx - 60, 992); ctx.lineTo(cx + 200, 992); ctx.stroke();
    ctx.fillStyle = "#334155"; ctx.font = "italic 600 24px Georgia, serif";
    ctx.fillText("NeuroMind Academy", cx + 70, 982);
    ctx.font = "500 17px Inter, system-ui, sans-serif"; ctx.fillStyle = "#64748B";
    ctx.fillText("Equipe NeuroMind Academy", cx + 70, 1022);

    ctx.textAlign = "center";
    ctx.font = "500 16px Inter, system-ui, sans-serif"; ctx.fillStyle = "#94A3B8";
    ctx.fillText("Verifique a autenticidade em neuromind.academy/verificar · " + certCode, cx, H - 66);
  }

  /* ---------- UI ---------- */
  function renderChecklist() {
    const box = $("#cert-checklist");
    if (!box) return;
    const el = P.certificateEligibility();
    const rows = D.modules.map(m => {
      const prog = P.moduleProgress(m.id);
      const quiz = P.state.quizBest[m.id] || 0;
      const ok = prog.pct === 100 && quiz >= 70;
      return {
        ok,
        label: m.icon + " Módulo " + m.id + " — " + m.title,
        detail: prog.pct + "% das lições · quiz " + (quiz ? quiz + "%" : "—")
      };
    });
    if (!P.getName()) rows.unshift({ ok: false, label: "👤 Nome cadastrado no perfil", detail: "defina seu nome no Dashboard" });
    box.innerHTML = rows.map(r =>
      '<div class="check-row"><span>' + (r.ok ? "✅" : "⬜") + "</span><span>" + r.label +
      '<span style="display:block;font-size:.85rem;color:var(--text-2)">' + r.detail + "</span></span>" +
      '<span class="st" style="color:' + (r.ok ? "var(--success)" : "var(--text-3)") + '">' + (r.ok ? "OK" : "PENDENTE") + "</span></div>"
    ).join("");

    const cta = $("#cert-locked");
    const unlocked = $("#cert-unlocked");
    if (el.eligible) {
      if (cta) cta.classList.add("hidden");
      if (unlocked) unlocked.classList.remove("hidden");
      drawCertificate();
      if (!celebrated) {
        celebrated = true;
        setTimeout(() => {
          NMConfetti.burst({ count: 200 });
          setTimeout(() => NMConfetti.burst({ count: 120, x: innerWidth * .25, y: innerHeight * .3 }), 350);
          if (global.NMSound) NMSound.play("fanfare");
          if (global.NMToast) NMToast.show("🎓 Seu certificado está pronto!", "Você completou a trilha inteira da NeuroMind Academy. Orgulho!", "achievement", "🏆");
        }, 450);
      }
    } else {
      if (cta) cta.classList.remove("hidden");
      if (unlocked) unlocked.classList.add("hidden");
    }
  }

  function downloadPNG() {
    drawCertificate();
    const a = document.createElement("a");
    const safe = (P.getName() || "aluno").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]+/g, "-").toLowerCase();
    a.download = "certificado-neuromind-" + safe + ".png";
    a.href = $("#cert-canvas").toDataURL("image/png");
    a.click();
    if (global.NMToast) NMToast.show("PNG baixado! 🖼️", "Arquivo salvo com o código " + certCode + ".", "success", "⬇️");
  }

  function downloadPDF() {
    drawCertificate();
    if (global.NMToast) NMToast.show("Preparando PDF…", "Na janela de impressão, escolha “Salvar como PDF”.", "info", "🖨️");
    setTimeout(() => global.print(), 350);
  }

  async function shareCert() {
    const name = P.getName();
    const text = "🏆 Acabei de concluir a trilha completa de IA da NeuroMind Academy (" + certCode + ")! Nível " +
      P.levelInfo(P.state.xp).level + " — " + P.levelInfo(P.state.xp).title + ".";
    if (navigator.share) {
      try { await navigator.share({ title: "Certificado NeuroMind Academy", text }); return; }
      catch (e) { /* usuário cancelou */ }
    }
    try {
      await navigator.clipboard.writeText(text);
      NMToast.show("Texto copiado! 📋", "Cole onde quiser para compartilhar sua conquista.", "success", "🚀");
    } catch (e) {
      NMToast.show("Compartilhar", text, "info", "🚀");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!$("#cert-canvas")) return;
    renderChecklist();
    const bPng = $("#btn-cert-png"); if (bPng) bPng.addEventListener("click", downloadPNG);
    const bPdf = $("#btn-cert-pdf"); if (bPdf) bPdf.addEventListener("click", downloadPDF);
    const bShare = $("#btn-cert-share"); if (bShare) bShare.addEventListener("click", shareCert);
    document.addEventListener("nm:name-set", renderChecklist);
  });

  global.NMCertificates = { drawCertificate, renderChecklist, makeCode };
})(window);
