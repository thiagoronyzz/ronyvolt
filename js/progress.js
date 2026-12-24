/* =====================================================================
   NEUROMIND ACADEMY — progress.js
   Persistência do aluno (LocalStorage), XP, níveis, streak,
   conquistas e elegibilidade ao certificado.
   ===================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY = "neuromind_v1";
  const D = global.NEUROMIND_DATA;

  /* ---------- estado padrão ---------- */
  function defaultState() {
    return {
      name: "",
      xp: 0,
      completedLessons: [],        // ids de lições concluídas ("1.1", ...)
      moduleBonus: [],             // módulos que já pagaram o bônus de +100
      quizBest: {},                // moduleId -> melhor % (0-100)
      quizAttempts: {},            // moduleId -> nº de tentativas
      achievements: [],            // ids desbloqueados
      flags: { nightOwl: false, earlyBird: false, konami: false, fastQuiz: false, logoSecret: false },
      streak: 0,
      streakBonus: { d3: false, d7: false },
      lastVisitDay: "",
      studySeconds: 0,
      theme: "dark",
      sequential: false,           // se true, módulos bloqueiam até o anterior completar
      lastLesson: null,            // { moduleId, lessonId }
      playgroundUses: 0,
      playgroundDone: [],          // experimentos que já pagaram +30 XP
      xpHistory: {},               // "AAAA-MM-DD" -> XP ganho no dia
      dailyClaimed: {},            // dias que já pagaram os +5 de primeira visita
      createdAt: new Date().toISOString()
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      // fusão defensiva com o padrão (campos novos de versões futuras)
      return Object.assign(defaultState(), parsed, {
        flags: Object.assign(defaultState().flags, parsed.flags || {}),
        streakBonus: Object.assign(defaultState().streakBonus, parsed.streakBonus || {})
      });
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try { global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* modo privado etc. */ }
  }

  /* ---------- utilidades de data ---------- */
  function dayKey(date) {
    const d = date || new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function daysBetween(aKey, bKey) {
    const a = new Date(aKey + "T12:00:00"), b = new Date(bKey + "T12:00:00");
    return Math.round((b - a) / 86400000);
  }

  /* ---------- arquivos de dados (consulta) ---------- */
  function moduleById(id) { return D.modules.find(m => m.id === Number(id)); }
  function allLessonsFlat() {
    const flat = [];
    D.modules.forEach(m => m.lessons.forEach(l => flat.push({ module: m, lesson: l })));
    return flat;
  }
  function moduleProgress(moduleId) {
    const mod = moduleById(moduleId);
    if (!mod) return { completed: 0, total: 0, pct: 0 };
    const done = mod.lessons.filter(l => state.completedLessons.includes(l.id)).length;
    return { completed: done, total: mod.lessons.length, pct: Math.round(done / mod.lessons.length * 100) };
  }
  function isModuleComplete(moduleId) { const p = moduleProgress(moduleId); return p.total > 0 && p.pct === 100; }
  function allModulesComplete() { return D.modules.every(m => isModuleComplete(m.id)); }

  /* ---------- níveis ---------- */
  function levelInfo(xp) {
    const total = (typeof xp === "number") ? xp : state.xp;
    let current = D.levels[0], next = null;
    for (let i = 0; i < D.levels.length; i++) {
      if (total >= D.levels[i].xp) {
        current = D.levels[i];
        next = D.levels[i + 1] || null;
      }
    }
    const span = next ? (next.xp - current.xp) : 0;
    const into = total - current.xp;
    const pct = next ? Math.min(100, Math.round(into / span * 100)) : 100;
    return { level: current.level, title: current.title, xp: total, currentXp: into, nextXp: next ? next.xp : total, needed: span, nextTitle: next ? next.title : "Nível máximo!", pct, isMax: !next };
  }

  /* ---------- efeitos visuais/sonoros (via app.js / animations.js) ---------- */
  function fx() {
    return {
      toast: global.NMToast && global.NMToast.show,
      confetti: global.NMConfetti && global.NMConfetti.burst,
      sound: global.NMSound && global.NMSound.play,
      xpFloat: global.NMApp && global.NMApp.xpFloatAtPill
    };
  }

  /* ---------- XP ---------- */
  function addXP(amount, reason, opts) {
    if (!amount || amount <= 0) return;
    const before = levelInfo(state.xp).level;
    state.xp += amount;
    const today = dayKey();
    state.xpHistory[today] = (state.xpHistory[today] || 0) + amount;
    save();

    const f = fx();
    if (f.xpFloat && !(opts && opts.silent)) { try { f.xpFloat("+" + amount + " XP"); } catch (e) {} }
    if (f.toast && !(opts && opts.silent) && reason) {
      f.toast("+" + amount + " XP ⚡", reason, "xp", "⚡");
    }
    const afterInfo = levelInfo(state.xp);
    if (afterInfo.level > before) {
      if (f.confetti) f.confetti({ count: 90 });
      if (f.sound) f.sound("fanfare");
      if (f.toast) f.toast("🎉 Nível " + afterInfo.level + " alcançado!", "Você agora é: " + afterInfo.title, "achievement", "🏆");
    }
    updatePills();
    checkAchievements();
  }

  function updatePills() {
    const info = levelInfo(state.xp);
    document.querySelectorAll("[data-xp-pill]").forEach(el => { el.textContent = "⚡ " + state.xp.toLocaleString("pt-BR") + " XP"; });
    document.querySelectorAll("[data-level-label]").forEach(el => { el.textContent = "Nível " + info.level + " — " + info.title; });
    document.querySelectorAll("[data-streak-pill]").forEach(el => { el.textContent = "🔥 " + state.streak + (state.streak === 1 ? " dia" : " dias"); });
  }

  /* ---------- conquistas ---------- */
  function achievementMet(id) {
    switch (id) {
      case "first-step": return state.completedLessons.length >= 1;
      case "neuron-on": return isModuleComplete(6);
      case "on-fire": return state.streak >= 7;
      case "perfectionist": return Object.values(state.quizBest).some(v => v >= 100);
      case "graduated": return allModulesComplete();
      case "mad-scientist": return state.playgroundUses >= 10;
      case "speed-runner": return !!state.flags.fastQuiz;
      case "night-owl": return !!state.flags.nightOwl;
      case "early-bird": return !!state.flags.earlyBird;
      case "supreme-master": return levelInfo(state.xp).level >= 11;
      case "easter-hunter": return !!state.flags.konami;
      case "marathonist": return state.studySeconds >= 5 * 3600;
      default: return false;
    }
  }

  function checkAchievements() {
    const newly = [];
    D.achievements.forEach(a => {
      if (!state.achievements.includes(a.id) && achievementMet(a.id)) {
        state.achievements.push(a.id);
        newly.push(a);
      }
    });
    if (newly.length) {
      save();
      const f = fx();
      newly.forEach((a, i) => {
        setTimeout(() => {
          if (f.confetti) f.confetti({ count: 80 });
          if (f.sound) f.sound("achievement");
          if (f.toast) f.toast("🏆 Conquista desbloqueada: " + a.title, a.desc, "achievement", a.icon);
        }, i * 450);
      });
    }
    return newly;
  }

  function unlockFlag(flag) {
    if (!state.flags[flag]) {
      state.flags[flag] = true;
      save();
      checkAchievements();
      return true;
    }
    return false;
  }

  /* ---------- lições ---------- */
  function completeLesson(lessonId, moduleId) {
    let gained = 0;
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
      gained += 10;
      state.lastLesson = { moduleId: Number(moduleId), lessonId };
      save();
      addXP(10, "Lição concluída");
      markTimeFlags();
      // bônus de módulo completo (+100, uma vez só)
      if (isModuleComplete(moduleId) && !state.moduleBonus.includes(Number(moduleId))) {
        state.moduleBonus.push(Number(moduleId));
        save();
        addXP(100, "Módulo " + moduleId + " completo! Bônus de conclusão 🎓");
      }
      checkAchievements();
      return { isNew: true, gained };
    }
    state.lastLesson = { moduleId: Number(moduleId), lessonId };
    save();
    return { isNew: false, gained };
  }

  function isLessonComplete(lessonId) { return state.completedLessons.includes(lessonId); }

  function setLastLesson(moduleId, lessonId) {
    state.lastLesson = { moduleId: Number(moduleId), lessonId };
    save();
  }

  /* ---------- quizzes ---------- */
  function recordQuiz(moduleId, pct, seconds) {
    const id = Number(moduleId);
    const prevBest = state.quizBest[id] || 0;
    const improved = pct > prevBest;
    if (improved) state.quizBest[id] = pct;
    state.quizAttempts[id] = (state.quizAttempts[id] || 0) + 1;
    if (typeof seconds === "number" && seconds < 120) state.flags.fastQuiz = true;
    save();

    // XP a cada conclusão (100% = +50, 70%+ = +25), conforme a tabela da plataforma;
    // repetir quizzes perfeitos é o caminho dos 3.000 XP do Nível 11.
    const award = pct >= 100 ? 50 : (pct >= 70 ? 25 : 0);
    if (award > 0) {
      addXP(award, pct >= 100 ? "Quiz perfeito! 🏆" : "Quiz com 70%+ — muito bem!");
    }
    if (pct >= 100) { /* conquista via checkAchievements abaixo */ }
    checkAchievements();
    return { improved, award, best: state.quizBest[id] };
  }

  /* ---------- playground ---------- */
  function recordPlayground(expId) {
    state.playgroundUses += 1;
    save();
    let firstTime = false;
    if (expId && !state.playgroundDone.includes(expId)) {
      state.playgroundDone.push(expId);
      firstTime = true;
      save();
      addXP(30, "Experimento dominado no Laboratório 🧪");
    }
    checkAchievements();
    return { firstTime };
  }

  /* ---------- visita diária / streak / estudo ---------- */
  function markTimeFlags() {
    const h = new Date().getHours();
    if (h >= 0 && h < 5) state.flags.nightOwl = true;
    if (h >= 5 && h < 7) state.flags.earlyBird = true;
    save();
  }

  function dailyVisit() {
    const today = dayKey();
    const last = state.lastVisitDay;
    markTimeFlags();

    if (last !== today) {
      if (!last) {
        state.streak = 1;
      } else {
        const gap = daysBetween(last, today);
        if (gap === 1) {
          state.streak += 1;
        } else if (gap > 1) {
          state.streak = 1;
          state.streakBonus = { d3: false, d7: false };
        }
      }
      state.lastVisitDay = today;
    }

    // +5 XP na primeira visita do dia
    let firstToday = false;
    if (!state.dailyClaimed[today]) {
      state.dailyClaimed[today] = true;
      firstToday = true;
    }
    save();

    if (firstToday) {
      addXP(5, "Primeira visita de hoje — bem-vindo de volta! 👋");
    }
    // bônus de streak
    if (state.streak >= 3 && !state.streakBonus.d3) {
      state.streakBonus.d3 = true; save();
      addXP(20, "Streak de 3 dias 🔥 Continue assim!");
    }
    if (state.streak >= 7 && !state.streakBonus.d7) {
      state.streakBonus.d7 = true; save();
      addXP(50, "Streak de 7 dias! Você está em chamas 🔥🔥🔥");
    }
    checkAchievements();
    updatePills();
  }

  function addStudySeconds(n) {
    state.studySeconds += n;
    save();
    if (state.studySeconds >= 5 * 3600) checkAchievements();
  }

  /* ---------- nome / tema / preferências ---------- */
  function setName(name) {
    state.name = String(name || "").trim();
    save();
    document.querySelectorAll("[data-user-name]").forEach(el => { el.textContent = state.name || "Aluno"; });
  }
  function getName() { return state.name; }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    save();
  }
  function getTheme() { return state.theme || "dark"; }
  function toggleTheme() {
    setTheme(getTheme() === "dark" ? "light" : "dark");
  }

  function setSequential(v) { state.sequential = !!v; save(); }
  function isModuleUnlocked(moduleId) {
    if (!state.sequential) return true;
    const id = Number(moduleId);
    if (id === 1) return true;
    return isModuleComplete(id - 1) || isModuleUnlocked(id - 1) && isModuleComplete(id - 1);
  }

  /* ---------- certificado ---------- */
  function certificateEligibility() {
    const modulesDone = D.modules.filter(m => isModuleComplete(m.id)).length;
    const quizzesOk = D.modules.filter(m => (state.quizBest[m.id] || 0) >= 70).length;
    const eligible = modulesDone === 12 && quizzesOk === 12 && !!state.name;
    return {
      eligible,
      modulesDone,
      totalModules: 12,
      quizzesOk,
      missingName: !state.name,
      level: levelInfo(state.xp),
      hours: Math.floor(state.studySeconds / 3600)
    };
  }

  /* ---------- reset total ---------- */
  function resetAll() {
    state = defaultState();
    state.theme = getTheme() === "light" ? "light" : "dark";
    save();
    updatePills();
  }

  /* ---------- API pública ---------- */
  global.NMProgress = {
    get state() { return state; },
    save, dayKey,
    moduleById, moduleProgress, isModuleComplete, allModulesComplete, allLessonsFlat,
    levelInfo, addXP, completeLesson, isLessonComplete, setLastLesson,
    recordQuiz, recordPlayground,
    dailyVisit, addStudySeconds, markTimeFlags,
    checkAchievements, unlockFlag,
    setName, getName, setTheme, getTheme, toggleTheme,
    setSequential, isModuleUnlocked,
    certificateEligibility, resetAll, updatePills
  };
})(window);
