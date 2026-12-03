/**
 * ElevaC1 — Personal Daily B2 -> C1 English Self-Study App
 * Pure ES6+ JavaScript | Web Speech API (TTS + STT) | LocalStorage | My Saved Vault
 */
(function () {
  "use strict";

  const STORAGE_KEY = "elevac1_state_v1";
  const GEMINI_KEY_STORAGE = "elevac1_gemini_key";
  const GEMINI_MODEL_STORAGE = "elevac1_gemini_model";
  const DAYS = (window.ENGLISH_DATA && window.ENGLISH_DATA.DAYS) || [];
  const SRS_INTERVALS = [0, 1, 3, 7, 14, 30];

  // =========================================================================
  // 1. STATE MANAGEMENT, LOCALSTORAGE & SPACED REPETITION (SRS)
  // =========================================================================
  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDaysToDateKey(dateKey, daysToAdd) {
    const dt = new Date(dateKey + "T00:00:00");
    dt.setDate(dt.getDate() + daysToAdd);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getAutoDayIndex() {
    // Stable daily rotation across all 30 built-in days based on local calendar date
    const now = new Date();
    const utcDayNumber = Math.floor(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
    );
    return ((utcDayNumber % DAYS.length) + DAYS.length) % DAYS.length;
  }

  function createDefaultState() {
    const today = getTodayKey();
    return {
      xp: 0,
      streak: { count: 1, lastActiveDate: today },
      masteredVocab: [],
      masteredExpr: [],
      dailyActivity: {
        date: today,
        gamesPlayed: [],
        exprListened: []
      },
      settings: {
        accent: "en-US",
        soundFx: true,
        theme: "light"
      },
      manualDayIndex: null,
      activeSource: { type: "auto" },
      customDays: [],
      srs: {},
      vault: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      let activeSource = parsed.activeSource;
      if (!activeSource) {
        activeSource =
          typeof parsed.manualDayIndex === "number"
            ? { type: "builtin", index: parsed.manualDayIndex }
            : { type: "auto" };
      }
      const merged = {
        ...def,
        ...parsed,
        streak: { ...def.streak, ...(parsed.streak || {}) },
        dailyActivity: { ...def.dailyActivity, ...(parsed.dailyActivity || {}) },
        settings: { ...def.settings, ...(parsed.settings || {}) },
        masteredVocab: Array.isArray(parsed.masteredVocab) ? parsed.masteredVocab : [],
        masteredExpr: Array.isArray(parsed.masteredExpr) ? parsed.masteredExpr : [],
        customDays: Array.isArray(parsed.customDays) ? parsed.customDays : [],
        srs: parsed.srs && typeof parsed.srs === "object" ? parsed.srs : {},
        activeSource,
        vault: Array.isArray(parsed.vault) ? parsed.vault : []
      };
      return syncCalendarState(merged);
    } catch {
      return createDefaultState();
    }
  }

  function syncCalendarState(st) {
    const today = getTodayKey();
    if (st.dailyActivity.date !== today) {
      st.dailyActivity = { date: today, gamesPlayed: [], exprListened: [] };
    }
    if (st.streak.lastActiveDate !== today) {
      const prev = new Date(st.streak.lastActiveDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) {
        st.streak.count = (st.streak.count || 0) + 1;
      } else if (diffDays > 1) {
        st.streak.count = 1;
      }
      st.streak.lastActiveDate = today;
    }
    return st;
  }

  let state = loadState();
  saveState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Unable to persist state to localStorage:", e);
    }
  }

  // ---- Spaced Repetition Helpers ----
  function recordSrsReview(itemId, remembered) {
    if (!itemId) return;
    const today = getTodayKey();
    const prev = state.srs[itemId] || { level: 0, nextReviewDate: today, lastReviewed: today };
    const nextLevel = remembered ? Math.min(5, (prev.level || 0) + 1) : 1;
    const intervalDays = remembered ? SRS_INTERVALS[nextLevel] : 0;
    state.srs[itemId] = {
      level: nextLevel,
      lastReviewed: today,
      nextReviewDate: addDaysToDateKey(today, intervalDays)
    };
    saveState();
  }

  function getAllLibraryDays() {
    return [...DAYS, ...(state.customDays || [])];
  }

  function getSrsStats() {
    const today = getTodayKey();
    const allDays = getAllLibraryDays();
    let totalVocab = 0;
    let dueVocab = 0;
    let dueExpr = 0;

    for (const d of allDays) {
      for (const v of d.vocab || []) {
        totalVocab++;
        const rec = state.srs[v.id];
        if (rec && rec.nextReviewDate <= today) dueVocab++;
      }
      for (const e of d.expressions || []) {
        const rec = state.srs[e.id];
        if (rec && rec.nextReviewDate <= today) dueExpr++;
      }
    }
    const unmasteredVault = (state.vault || []).filter((v) => !v.mastered).length;
    return {
      totalVocab,
      dueVocab,
      dueExpr,
      dueTotal: dueVocab + dueExpr + unmasteredVault,
      unmasteredVault,
      masteredCount: state.masteredVocab.length
    };
  }

  // Deterministic PRNG for stable daily SRS mix (reshufflable via seed)
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, rng) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeClozeForVocabItem(v, clozeByAnswer) {
    const key = normalizeKey(v.word);
    if (clozeByAnswer[key]) return clozeByAnswer[key];
    // Generate clean contextual blank from example sentence (e.g., for user Vault words)
    const ex = String(v.example || "").trim();
    if (ex) {
      const escaped = v.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(`\\b${escaped}\\b`, "i");
      const match = ex.match(rx);
      if (match) {
        const idx = match.index;
        return {
          id: `srs_cl_${v.id}`,
          answer: v.word,
          context: v.sourceTag === "Sổ tay" ? "Từ trong Sổ tay cá nhân" : "Ôn tập thông minh SRS",
          before: ex.slice(0, idx),
          after: ex.slice(idx + match[0].length),
          explanation: v.meaning ? `Nghĩa: ${v.meaning}` : "Điền đúng từ theo ngữ cảnh đã lưu."
        };
      }
    }
    return {
      id: `srs_cl_${v.id}`,
      answer: v.word,
      context: "Ôn tập nghĩa tiếng Việt → tiếng Anh",
      before: `Chọn từ tiếng Anh tương ứng với nghĩa “${v.meaning || "từ cần ôn"}”: `,
      after: ".",
      explanation: v.nuance || v.meaning || ""
    };
  }

  function buildSrsMixDay(seedNum = 0) {
    const today = getTodayKey();
    const cacheKey = `${today}_${seedNum}_${state.customDays.length}_${state.vault.length}`;
    if (ui.cachedSrsPack && ui.cachedSrsPack.cacheKey === cacheKey) {
      return ui.cachedSrsPack.pack;
    }

    const rng = mulberry32(hashSeed(`elevac1_srs_${today}_${seedNum}`));
    const allDays = getAllLibraryDays();

    // Collect pools + lookup map for cloze
    const allVocab = [];
    const allExpr = [];
    const clozeByAnswer = {};
    const speakLvl = { 1: [], 2: [], 3: [] };
    const allUpgrader = [];
    const allCollocations = [];
    const allScramble = [];
    const allSpot = [];

    for (const d of allDays) {
      for (const v of d.vocab || []) allVocab.push({ ...v });
      for (const e of d.expressions || []) allExpr.push({ ...e });
      for (const cl of d.cloze || []) clozeByAnswer[normalizeKey(cl.answer)] = { ...cl };
      for (const s of d.speakingReflex || []) {
        if (speakLvl[s.level]) speakLvl[s.level].push({ ...s });
      }
      for (const u of d.upgrader || []) allUpgrader.push({ ...u });
      for (const c of d.collocations || []) allCollocations.push({ ...c });
      for (const sc of d.scramble || []) allScramble.push({ ...sc });
      for (const sp of d.spotMistake || []) allSpot.push({ ...sp });
    }

    // 1. Select 10 Smart Mix Vocab (Priority: SRS due -> Vault unmastered vocab -> Unmastered library -> Any)
    const pickedVocab = [];
    const seenVocabWords = new Set();
    let dueUsed = 0;
    let vaultUsed = 0;

    const pushVocab = (item, tag) => {
      if (pickedVocab.length >= 10) return;
      const k = normalizeKey(item.word);
      if (!k || seenVocabWords.has(k)) return;
      seenVocabWords.add(k);
      pickedVocab.push({ ...item, sourceTag: tag });
    };

    const dueVocabPool = seededShuffle(
      allVocab.filter((v) => state.srs[v.id] && state.srs[v.id].nextReviewDate <= today),
      rng
    );
    for (const v of dueVocabPool) {
      if (pickedVocab.length >= 5) break;
      pushVocab(v, "Đến hạn SRS");
      dueUsed++;
    }

    const vaultVocabPool = seededShuffle(
      (state.vault || []).filter((it) => !it.mastered && it.category === "Từ vựng" && it.english.split(/\s+/).length <= 3),
      rng
    );
    for (const it of vaultVocabPool) {
      if (pickedVocab.length >= 8) break;
      pushVocab(
        {
          id: it.id,
          word: it.english,
          ipa: "Sổ tay cá nhân",
          pos: "vault",
          level: "C1",
          meaning: it.meaning || "(Tự lưu trong Sổ tay)",
          nuance: "Mục chưa thuộc trích từ Sổ tay cá nhân của bạn.",
          example: it.example || `Practice using "${it.english}" naturally in a sentence today.`,
          exampleVi: it.meaning || ""
        },
        "Sổ tay"
      );
      vaultUsed++;
    }

    const unmasteredVocabPool = seededShuffle(
      allVocab.filter((v) => !state.masteredVocab.includes(v.id)),
      rng
    );
    for (const v of unmasteredVocabPool) pushVocab(v, "Từ mới");
    for (const v of seededShuffle(allVocab, rng)) pushVocab(v, "Ôn củng cố");

    // 2. Select 10 Smart Mix Expressions
    const pickedExpr = [];
    const seenExpr = new Set();
    const pushExpr = (item, tag) => {
      if (pickedExpr.length >= 10) return;
      const k = normalizeKey(item.phrase);
      if (!k || seenExpr.has(k)) return;
      seenExpr.add(k);
      pickedExpr.push({ ...item, sourceTag: tag });
    };

    const dueExprPool = seededShuffle(
      allExpr.filter((e) => state.srs[e.id] && state.srs[e.id].nextReviewDate <= today),
      rng
    );
    for (const e of dueExprPool) {
      if (pickedExpr.length >= 5) break;
      pushExpr(e, "Đến hạn SRS");
    }

    const vaultExprPool = seededShuffle(
      (state.vault || []).filter((it) => !it.mastered && (it.category === "Idiom" || it.category === "Câu nói")),
      rng
    );
    for (const it of vaultExprPool) {
      if (pickedExpr.length >= 8) break;
      pushExpr(
        {
          id: it.id,
          phrase: it.english,
          type: it.category === "Idiom" ? "Idiom" : "Expression",
          meaning: it.meaning || "(Lưu trong Sổ tay cá nhân)",
          context: "Trích từ Sổ tay cá nhân — hãy nghe và nhại lại!",
          example: it.example || it.english,
          exampleVi: it.meaning || ""
        },
        "Sổ tay"
      );
      vaultUsed++;
    }

    for (const e of seededShuffle(allExpr.filter((x) => !state.masteredExpr.includes(x.id)), rng)) {
      pushExpr(e, "Câu mới");
    }
    for (const e of seededShuffle(allExpr, rng)) pushExpr(e, "Ôn củng cố");

    // 3. Build cohesive 6 Mini-Games across all days
    const speakingReflex = [
      ...seededShuffle(speakLvl[1], rng).slice(0, 2),
      ...seededShuffle(speakLvl[2], rng).slice(0, 2),
      ...seededShuffle(speakLvl[3], rng).slice(0, 2)
    ];

    const cloze = pickedVocab.map((v) => makeClozeForVocabItem(v, clozeByAnswer));
    const quoteDay = allDays[Math.floor(rng() * allDays.length)] || DAYS[0];

    const pack = {
      day: "SRS",
      isSrsMix: true,
      shortLabel: "Bộ Trộn ôn SRS",
      themeVi: "Trộn ôn thông minh (Spaced Repetition)",
      themeEn: `Tổng hợp từ ${allDays.length} ngày + Sổ tay (${dueUsed} đến hạn SRS · ${vaultUsed} mục Sổ tay)`,
      quote: quoteDay.quote,
      vocab: pickedVocab,
      expressions: pickedExpr,
      speakingReflex,
      upgrader: seededShuffle(allUpgrader, rng).slice(0, 5),
      collocations: seededShuffle(allCollocations, rng).slice(0, 6),
      cloze,
      scramble: seededShuffle(allScramble, rng).slice(0, 5),
      spotMistake: seededShuffle(allSpot, rng).slice(0, 5)
    };

    ui.cachedSrsPack = { cacheKey, pack };
    return pack;
  }

  function getActiveDay() {
    const src = state.activeSource || { type: "auto" };
    if (src.type === "srs") {
      return buildSrsMixDay(src.seed || 0);
    }
    if (src.type === "custom" && src.id) {
      const found = (state.customDays || []).find((d) => d.id === src.id);
      if (found) return found;
    }
    if (src.type === "builtin" && typeof src.index === "number" && DAYS[src.index]) {
      return DAYS[src.index];
    }
    return DAYS[getAutoDayIndex()] || DAYS[0];
  }

  // Runtime UI state (ephemeral)
  const ui = {
    activeView: "dashboard",
    digestTab: "vocab",
    vocabFilter: "all",
    exprFilter: "all",
    allVocabFlipped: false,
    vaultFilter: "all",
    vaultSearch: "",
    dayModalTab: "builtin",
    dayModalSearch: "",
    aiSelectedTopic: "Chủ đề ngẫu nhiên thú vị trình độ B2 lên C1",
    aiGenerating: false,
    cachedSrsPack: null,
    activeGame: null,
    gameTimerId: null,
    recognition: null,
    isRecording: false,
    reviewSession: null,
    reviewTimerId: null,
    goalCelebratedToday: false
  };

  // =========================================================================
  // 2. SOUND FX (Web Audio API) & LIGHT CONFETTI
  // =========================================================================
  let audioCtx = null;

  function playTone(type) {
    if (!state.settings.soundFx) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const playNote = (freq, startOffset, duration, wave = "sine", gainVal = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + startOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      if (type === "correct") {
        playNote(587.33, 0, 0.14, "triangle", 0.09); // D5
        playNote(880, 0.08, 0.22, "triangle", 0.09); // A5
      } else if (type === "wrong") {
        playNote(240, 0, 0.16, "sawtooth", 0.045);
        playNote(195, 0.1, 0.2, "sawtooth", 0.04);
      } else if (type === "win") {
        playNote(523.25, 0, 0.15, "triangle", 0.09);
        playNote(659.25, 0.1, 0.15, "triangle", 0.09);
        playNote(783.99, 0.2, 0.18, "triangle", 0.09);
        playNote(1046.5, 0.3, 0.35, "triangle", 0.1);
      } else if (type === "save") {
        playNote(740, 0, 0.12, "sine", 0.06);
        playNote(987.77, 0.06, 0.15, "sine", 0.06);
      }
    } catch {
      // Ignore audio errors when autoplay is blocked
    }
  }

  function launchConfetti(count = 42) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#4f46e5", "#e11d48", "#f59e0b", "#059669", "#0284c7", "#7c3aed"];
    const particles = Array.from({ length: count }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.32,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 9 - 3,
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vrot;
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 110) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(step);
  }

  // =========================================================================
  // 3. WEB SPEECH API: TEXT-TO-SPEECH (SpeechSynthesis)
  // =========================================================================
  let availableVoices = [];
  if ("speechSynthesis" in window) {
    const loadVoices = () => {
      availableVoices = window.speechSynthesis.getVoices() || [];
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(accent) {
    if (!availableVoices.length && "speechSynthesis" in window) {
      availableVoices = window.speechSynthesis.getVoices() || [];
    }
    const lowerAccent = accent.toLowerCase();
    // Prefer natural Google / Microsoft / Apple voices matching en-US or en-GB
    const exact = availableVoices.filter(
      (v) => v.lang && v.lang.toLowerCase().replace("_", "-") === lowerAccent
    );
    const preferred = exact.find((v) =>
      /google|natural|aria|jenny|sonia|samantha|daniel/i.test(v.name)
    );
    if (preferred) return preferred;
    if (exact.length) return exact[0];
    return availableVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) || null;
  }

  function speakText(text, triggerBtn = null, rate = 0.96) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt của bạn chưa hỗ trợ đọc giọng nói (SpeechSynthesis).", "amber");
      return;
    }
    window.speechSynthesis.cancel();
    document.querySelectorAll(".speaker-btn.speaking").forEach((b) => b.classList.remove("speaking"));

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.settings.accent;
    utter.rate = rate;
    const voice = pickVoice(state.settings.accent);
    if (voice) utter.voice = voice;

    if (triggerBtn) triggerBtn.classList.add("speaking");
    utter.onend = () => {
      if (triggerBtn) triggerBtn.classList.remove("speaking");
    };
    utter.onerror = () => {
      if (triggerBtn) triggerBtn.classList.remove("speaking");
    };
    window.speechSynthesis.speak(utter);
  }

  // =========================================================================
  // 4. UTILITIES, TOASTS, XP, VAULT HELPERS
  // =========================================================================
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeKey(text) {
    return String(text || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(message, variant = "default") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast ${variant}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.22s ease";
      setTimeout(() => el.remove(), 240);
    }, 2600);
  }

  function addXP(amount) {
    if (!amount || amount <= 0) return;
    state.xp = (state.xp || 0) + amount;
    saveState();
    updateTopStats();
  }

  function getCefrRank(xp) {
    if (xp >= 1500) return "C1 Mastery";
    if (xp >= 900) return "C1 Ready";
    if (xp >= 450) return "B2+ Upper";
    if (xp >= 180) return "B2.2 Solid";
    return "B2.1 Starter";
  }

  // ---- Saved Vault Core API ----
  function isSavedInVault(englishText) {
    const key = normalizeKey(englishText);
    return state.vault.some((item) => normalizeKey(item.english) === key);
  }

  function toggleVaultBookmark({ english, category = "Từ vựng", meaning = "", example = "" }) {
    const cleanEn = String(english || "").trim();
    if (!cleanEn) return false;
    const key = normalizeKey(cleanEn);
    const existingIdx = state.vault.findIndex((it) => normalizeKey(it.english) === key);

    if (existingIdx !== -1) {
      state.vault.splice(existingIdx, 1);
      saveState();
      updateVaultBadges();
      showToast("Đã bỏ lưu khỏi Sổ tay");
      return false;
    }

    const newItem = {
      id: "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      english: cleanEn,
      category: ["Từ vựng", "Câu nói", "Idiom"].includes(category) ? category : "Câu nói",
      meaning: String(meaning || "").trim(),
      example: String(example || "").trim(),
      mastered: false,
      createdAt: new Date().toISOString()
    };
    state.vault.unshift(newItem);
    saveState();
    playTone("save");
    updateVaultBadges();
    showToast("★ Đã lưu vào Sổ tay cá nhân!", "amber");
    return true;
  }

  function updateVaultBadges() {
    const count = state.vault.length;
    const navBadge = document.getElementById("navVaultCount");
    const mobBadge = document.getElementById("mobileVaultCount");
    if (navBadge) navBadge.textContent = count;
    if (mobBadge) mobBadge.textContent = count;

    // Refresh any bookmark buttons currently on screen
    document.querySelectorAll("[data-bookmark-en]").forEach((btn) => {
      const saved = isSavedInVault(btn.dataset.bookmarkEn);
      btn.classList.toggle("saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
      const labelSpan = btn.querySelector(".bm-label");
      if (labelSpan) {
        labelSpan.textContent = saved ? "Đã lưu Sổ tay" : "Lưu vào Sổ tay";
      }
    });

    if (ui.activeView === "vault") {
      renderVaultView();
    }
  }

  function createBookmarkIconSvg() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  function createSpeakerIconSvg() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
  }

  function createCheckIconSvg() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  }

  function renderBookmarkPillHtml({ english, category, meaning = "", example = "" }) {
    const saved = isSavedInVault(english);
    return `
      <button type="button"
        class="bookmark-pill-btn ${saved ? "saved" : ""}"
        data-action="bookmark"
        data-bookmark-en="${escapeHtml(english)}"
        data-bookmark-cat="${escapeHtml(category)}"
        data-bookmark-meaning="${escapeHtml(meaning)}"
        data-bookmark-example="${escapeHtml(example)}"
        aria-pressed="${saved}">
        ${createBookmarkIconSvg()}
        <span class="bm-label">${saved ? "Đã lưu Sổ tay" : "Lưu vào Sổ tay"}</span>
      </button>
    `;
  }

  // =========================================================================
  // 5. MINI-GAMES REGISTRY (6 DISTINCT ACCENT COLORS)
  // =========================================================================
  const GAMES_META = [
    {
      id: "speaking",
      num: "01",
      title: "Phản xạ nói Việt → Anh",
      shortTag: "Trọng tâm · Micro",
      duration: "3 phút",
      xpLabel: "+20–35 XP/câu",
      desc: "Nói tiếng Anh trực tiếp qua Micro theo 3 cấp độ (Ngắn → Trung bình → Dài), so sánh từng từ với câu mẫu B2–C1 và luyện shadowing.",
      accentVar: "var(--g1)",
      bgVar: "var(--g1-bg)",
      borderVar: "var(--g1-border)",
      featured: true,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`
    },
    {
      id: "upgrader",
      num: "02",
      title: "Nâng cấp từ vựng B2 → C1",
      shortTag: "Từ vựng đắt giá",
      duration: "2 phút",
      xpLabel: "+15 XP/câu",
      desc: "Thay thế các cụm từ cơ bản bằng từ vựng & diễn đạt C1 sắc nét, tự nhiên như người bản xứ.",
      accentVar: "var(--g2)",
      bgVar: "var(--g2-bg)",
      borderVar: "var(--g2-border)",
      featured: false,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 11 12 6 7 11"/><polyline points="17 18 12 13 7 18"/></svg>`
    },
    {
      id: "match",
      num: "03",
      title: "Ghép cặp Collocations & Idioms",
      shortTag: "Đếm ngược 60s",
      duration: "1–2 phút",
      xpLabel: "+10 XP/cặp",
      desc: "Nối nhanh 2 cột từ để tạo thành cụm collocations & idioms chuẩn bản xứ dưới áp lực đồng hồ đếm ngược.",
      accentVar: "var(--g3)",
      bgVar: "var(--g3-bg)",
      borderVar: "var(--g3-border)",
      featured: false,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
    },
    {
      id: "cloze",
      num: "04",
      title: "Điền từ theo ngữ cảnh",
      shortTag: "10 từ của ngày",
      duration: "2–3 phút",
      xpLabel: "+15 XP/câu",
      desc: "Điền đúng từ trong danh sách 10 từ vựng B2–C1 của ngày hôm nay vào các đoạn hội thoại & văn cảnh thực tế.",
      accentVar: "var(--g4)",
      bgVar: "var(--g4-bg)",
      borderVar: "var(--g4-border)",
      featured: false,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/></svg>`
    },
    {
      id: "scramble",
      num: "05",
      title: "Sắp xếp câu tốc độ",
      shortTag: "Phản xạ ngữ pháp",
      duration: "2 phút",
      xpLabel: "+15 XP/câu",
      desc: "Sắp xếp các cụm từ bị xáo trộn thành câu nói hay trong ngày đúng trật tự ngữ pháp tự nhiên.",
      accentVar: "var(--g5)",
      bgVar: "var(--g5-bg)",
      borderVar: "var(--g5-border)",
      featured: false,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`
    },
    {
      id: "spot",
      num: "06",
      title: "Săn lỗi sai tinh tế B2",
      shortTag: "Chữa lỗi kinh điển",
      duration: "2–3 phút",
      xpLabel: "+20 XP/câu",
      desc: "Phát hiện 1 lỗi sai nhỏ thường gặp ở trình độ B2 (giới từ, collocation, thì, cấu trúc) và chọn cách sửa chuẩn.",
      accentVar: "var(--g6)",
      bgVar: "var(--g6-bg)",
      borderVar: "var(--g6-border)",
      featured: false,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="12"/><line x1="11" y1="15" x2="11.01" y2="15"/></svg>`
    }
  ];

  // =========================================================================
  // 6. VIEW NAVIGATION & TOP STATUS RENDERING
  // =========================================================================
  function switchView(viewName) {
    stopActiveRecording();
    clearGameTimer();
    ui.activeView = viewName;

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-pill, .mobile-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "dashboard") {
      closeGameStage(false);
      renderDashboard();
    } else if (viewName === "games") {
      if (!ui.activeGame) {
        renderGamesHub();
      }
    } else if (viewName === "vault") {
      closeGameStage(false);
      renderVaultView();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getGreetingByHour() {
    const h = new Date().getHours();
    if (h >= 5 && h < 11) return "Chào buổi sáng! ☀️";
    if (h >= 11 && h < 14) return "Chào buổi trưa! 🌤️";
    if (h >= 14 && h < 18) return "Chào buổi chiều! ✨";
    return "Chào buổi tối! 🌙";
  }

  function formatVietnameseDate() {
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(new Date());
    } catch {
      return getTodayKey();
    }
  }

  function updateTopStats() {
    const day = getActiveDay();
    const masteredVocabToday = day.vocab.filter((v) => state.masteredVocab.includes(v.id)).length;
    const practicedExprToday = day.expressions.filter(
      (e) => state.masteredExpr.includes(e.id) || state.dailyActivity.exprListened.includes(e.id)
    ).length;
    const gamesCountToday = state.dailyActivity.gamesPlayed.length;

    const pct = Math.min(
      100,
      Math.round(
        (masteredVocabToday / day.vocab.length) * 40 +
          (practicedExprToday / day.expressions.length) * 30 +
          (Math.min(gamesCountToday, 2) / 2) * 30
      )
    );

    // Streak & XP
    document.getElementById("streakCount").textContent = state.streak.count;
    document.getElementById("totalXpCount").textContent = state.xp;
    document.getElementById("rankBadge").textContent = `Cấp độ: ${getCefrRank(state.xp)}`;

    // Progress Ring & Bar
    document.getElementById("dailyProgressPct").textContent = pct;
    const barFill = document.getElementById("dailyProgressFill");
    const barTrack = document.getElementById("dailyProgressBar");
    if (barFill) barFill.style.width = `${pct}%`;
    if (barTrack) barTrack.setAttribute("aria-valuenow", String(pct));

    const ring = document.getElementById("progressRingFill");
    if (ring) {
      const circumference = 2 * Math.PI * 26; // ~163.36
      ring.style.strokeDashoffset = String(circumference * (1 - pct / 100));
    }

    // Checklist items
    document.getElementById("goalVocabCount").textContent = `${masteredVocabToday}/${day.vocab.length}`;
    document.getElementById("goalExprCount").textContent = `${practicedExprToday}/${day.expressions.length}`;
    document.getElementById("goalGamesCount").textContent = `${Math.min(gamesCountToday, 2)}/2 lượt`;

    document.getElementById("goalVocabItem").classList.toggle("done", masteredVocabToday >= day.vocab.length);
    document.getElementById("goalExprItem").classList.toggle("done", practicedExprToday >= day.expressions.length);
    document.getElementById("goalGamesItem").classList.toggle("done", gamesCountToday >= 2);

    // Tab counts
    const masteredExprCount = day.expressions.filter((e) => state.masteredExpr.includes(e.id)).length;
    document.getElementById("vocabMasteredPill").textContent = `${masteredVocabToday}/${day.vocab.length}`;
    document.getElementById("exprMasteredPill").textContent = `${masteredExprCount}/${day.expressions.length}`;

    if (pct === 100 && !ui.goalCelebratedToday) {
      ui.goalCelebratedToday = true;
      playTone("win");
      launchConfetti(60);
      showToast("🎉 Tuyệt vời! Bạn đã hoàn thành 100% mục tiêu 15 phút hôm nay!", "success");
    }
  }

  // =========================================================================
  // 7. DASHBOARD RENDERING (HERO + 6 GAMES STRIP + 10 VOCAB + 10 EXPRESSIONS)
  // =========================================================================
  function getDayDisplayLabel(day) {
    if (day.isSrsMix) return "🧠 Trộn ôn SRS";
    if (day.isCustom) return `✨ ${day.shortLabel || "Bài AI"}`;
    const isAuto = !state.activeSource || state.activeSource.type === "auto";
    return `Ngày ${day.day} / ${DAYS.length}` + (isAuto ? " · Tự động" : " · Tự chọn");
  }

  function renderDashboard() {
    const day = getActiveDay();
    const srsStats = getSrsStats();
    const isSrs = Boolean(day.isSrsMix);
    const isCustom = Boolean(day.isCustom);

    document.getElementById("todayDateLabel").textContent = formatVietnameseDate();
    document.getElementById("greetingTitle").textContent = getGreetingByHour();

    const badge = document.getElementById("currentDayBadge");
    badge.textContent = getDayDisplayLabel(day);
    badge.classList.toggle("srs-chip", isSrs);
    badge.classList.toggle("ai-chip", isCustom);

    const srsBtn = document.getElementById("toggleSrsMixBtn");
    if (srsBtn) srsBtn.classList.toggle("active", isSrs);

    const srsDueBadge = document.getElementById("srsDueBadge");
    if (srsDueBadge) {
      srsDueBadge.textContent = srsStats.dueTotal;
      srsDueBadge.classList.toggle("hidden", srsStats.dueTotal === 0);
    }

    const reshuffleBtn = document.getElementById("reshuffleSrsBtn");
    if (reshuffleBtn) reshuffleBtn.classList.toggle("hidden", !isSrs);

    const bannerLabel = document.getElementById("themeBannerLabel");
    if (bannerLabel) {
      bannerLabel.textContent = isSrs
        ? "Chế độ ôn tập dài hạn · Spaced Repetition"
        : isCustom
        ? `Bộ bài AI cá nhân hóa · Tạo ngày ${day.createdDate || getTodayKey()}`
        : "Chủ đề hôm nay";
    }

    document.getElementById("dayThemeTitle").textContent = day.themeVi;
    document.getElementById("dayThemeSub").textContent = day.themeEn;

    document.getElementById("dailyQuoteEn").textContent = `“${day.quote.en}”`;
    document.getElementById("dailyQuoteAuthor").textContent = `— ${day.quote.author}`;
    document.getElementById("dailyQuoteVi").textContent = day.quote.vi;

    updateTopStats();
    renderDashboardGamesStrip();
    renderVocabFlashcards();
    renderDailyExpressions();
  }

  function renderDashboardGamesStrip() {
    const grid = document.getElementById("dashboardGamesGrid");
    if (!grid) return;

    grid.innerHTML = GAMES_META.map((g) => {
      const playedToday = state.dailyActivity.gamesPlayed.includes(g.id);
      return `
        <article class="game-tile ${g.featured ? "featured-tile" : ""}"
          data-launch-game="${g.id}"
          role="button"
          tabindex="0"
          style="--tile-accent:${g.accentVar}; --tile-bg:${g.bgVar}; --tile-border:${g.borderVar};">
          <div class="game-tile-top">
            <div class="game-icon-box">${g.icon}</div>
            <span class="game-tag-pill">${escapeHtml(g.shortTag)}</span>
          </div>
          <div>
            <h3>${g.num}. ${escapeHtml(g.title)}</h3>
            <p>${escapeHtml(g.desc)}</p>
          </div>
          <div class="game-tile-footer">
            <span>Chơi ngay (${g.duration}) →</span>
            ${playedToday ? `<span class="played-badge">✓ Đã chơi hôm nay</span>` : `<span>${g.xpLabel}</span>`}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderVocabFlashcards() {
    const day = getActiveDay();
    const grid = document.getElementById("vocabFlashcardGrid");
    if (!grid) return;

    const list = day.vocab.filter((v) => {
      const mastered = state.masteredVocab.includes(v.id);
      if (ui.vocabFilter === "mastered") return mastered;
      if (ui.vocabFilter === "unmastered") return !mastered;
      return true;
    });

    if (!list.length) {
      grid.innerHTML = `
        <div class="vault-empty-state" style="grid-column:1/-1; padding:34px;">
          <h3>Không có từ nào trong bộ lọc này</h3>
          <p>${ui.vocabFilter === "unmastered" ? "Bạn đã thuộc hết 10 từ của ngày hôm nay rồi! Xuất sắc!" : "Hãy đánh dấu Đã thuộc sau khi ôn các thẻ từ vựng."}</p>
        </div>`;
      return;
    }

    grid.innerHTML = list
      .map((item) => {
        const mastered = state.masteredVocab.includes(item.id);
        const saved = isSavedInVault(item.word);
        const levelCls = item.level === "C1" ? "c1" : "b2";
        const bmAttrs = `data-action="bookmark" data-bookmark-en="${escapeHtml(item.word)}" data-bookmark-cat="Từ vựng" data-bookmark-meaning="${escapeHtml(`${item.meaning} (${item.ipa}) — ${item.nuance}`)}" data-bookmark-example="${escapeHtml(item.example)}"`;

        return `
          <div class="flashcard-scene">
            <div class="flashcard ${ui.allVocabFlipped ? "is-flipped" : ""} ${mastered ? "is-mastered" : ""}" data-card-flip="true">
              <!-- FRONT -->
              <div class="flashcard-face flashcard-front">
                <div class="fc-top">
                  <div class="fc-badges">
                    <span class="level-tag ${levelCls}">${item.level}</span>
                    <span class="pos-tag">${escapeHtml(item.pos)}</span>
                    ${item.sourceTag ? `<span class="srs-source-tag">${escapeHtml(item.sourceTag)}</span>` : ""}
                  </div>
                  <div class="fc-actions">
                    <button type="button" class="speaker-btn" data-action="speak" data-speak-text="${escapeHtml(item.word)}" title="Nghe phát âm" aria-label="Nghe phát âm ${escapeHtml(item.word)}">
                      ${createSpeakerIconSvg()}
                    </button>
                    <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" ${bmAttrs} title="Lưu vào Sổ tay cá nhân" aria-label="Lưu từ ${escapeHtml(item.word)}">
                      ${createBookmarkIconSvg()}
                    </button>
                  </div>
                </div>

                <div class="fc-center">
                  <div class="fc-word">${escapeHtml(item.word)}</div>
                  <div class="fc-ipa">${escapeHtml(item.ipa)}</div>
                </div>

                <div class="fc-bottom">
                  <span class="flip-hint">Chạm để lật xem nghĩa</span>
                  <button type="button" class="master-btn ${mastered ? "mastered" : ""}" data-action="toggle-vocab-master" data-id="${item.id}" title="${mastered ? "Đã thuộc" : "Đánh dấu Đã thuộc"}">
                    ${createCheckIconSvg()}
                  </button>
                </div>
              </div>

              <!-- BACK -->
              <div class="flashcard-face flashcard-back">
                <div class="fc-top">
                  <span class="pos-tag" style="font-style:normal; font-weight:700; color:var(--primary);">${escapeHtml(item.word)}</span>
                  <div class="fc-actions">
                    <button type="button" class="speaker-btn" data-action="speak" data-speak-text="${escapeHtml(item.example)}" title="Nghe câu ví dụ" aria-label="Nghe câu ví dụ">
                      ${createSpeakerIconSvg()}
                    </button>
                    <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" ${bmAttrs} title="Lưu vào Sổ tay cá nhân" aria-label="Lưu từ ${escapeHtml(item.word)}">
                      ${createBookmarkIconSvg()}
                    </button>
                  </div>
                </div>

                <div class="fc-back-content">
                  <div class="fc-meaning">${escapeHtml(item.meaning)}</div>
                  <div class="fc-nuance">${escapeHtml(item.nuance)}</div>
                  <div class="fc-example-box">
                    <div class="fc-example-en">“${escapeHtml(item.example)}”</div>
                    <div class="fc-example-vi">${escapeHtml(item.exampleVi)}</div>
                  </div>
                </div>

                <div class="fc-bottom">
                  <span class="flip-hint">Chạm để quay lại</span>
                  <button type="button" class="master-btn ${mastered ? "mastered" : ""}" data-action="toggle-vocab-master" data-id="${item.id}" title="${mastered ? "Đã thuộc" : "Đánh dấu Đã thuộc"}">
                    ${createCheckIconSvg()}
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderDailyExpressions() {
    const day = getActiveDay();
    const grid = document.getElementById("expressionsGrid");
    if (!grid) return;

    const list = day.expressions.filter((e) => {
      if (ui.exprFilter === "all") return true;
      return e.type === ui.exprFilter;
    });

    grid.innerHTML = list
      .map((item) => {
        const mastered = state.masteredExpr.includes(item.id);
        const saved = isSavedInVault(item.phrase);
        const badgeCls = item.type === "Idiom" ? "idiom" : item.type === "Phrasal Verb" ? "phrasal" : "expression";
        const vaultCat = item.type === "Idiom" ? "Idiom" : "Câu nói";

        return `
          <article class="expr-card ${mastered ? "is-mastered" : ""}">
            <div class="expr-top">
              <div>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:5px;">
                  <span class="expr-type-badge ${badgeCls}" style="margin-bottom:0;">${escapeHtml(item.type)}</span>
                  ${item.sourceTag ? `<span class="srs-source-tag">${escapeHtml(item.sourceTag)}</span>` : ""}
                </div>
                <h3 class="expr-phrase">${escapeHtml(item.phrase)}</h3>
              </div>
              <div class="fc-actions">
                <button type="button" class="speaker-btn"
                  data-action="speak-expr"
                  data-expr-id="${item.id}"
                  data-speak-text="${escapeHtml(`${item.phrase}. ${item.example}`)}"
                  title="Nghe phát âm & ví dụ" aria-label="Nghe câu nói ${escapeHtml(item.phrase)}">
                  ${createSpeakerIconSvg()}
                </button>
                <button type="button" class="bookmark-btn ${saved ? "saved" : ""}"
                  data-action="bookmark"
                  data-bookmark-en="${escapeHtml(item.phrase)}"
                  data-bookmark-cat="${vaultCat}"
                  data-bookmark-meaning="${escapeHtml(`${item.meaning} — ${item.context}`)}"
                  data-bookmark-example="${escapeHtml(item.example)}"
                  title="Lưu vào Sổ tay cá nhân" aria-label="Lưu ${escapeHtml(item.phrase)}">
                  ${createBookmarkIconSvg()}
                </button>
                <button type="button" class="master-btn ${mastered ? "mastered" : ""}"
                  data-action="toggle-expr-master"
                  data-id="${item.id}"
                  title="${mastered ? "Đã thuộc" : "Đánh dấu Đã thuộc"}">
                  ${createCheckIconSvg()}
                </button>
              </div>
            </div>

            <div class="expr-meaning">${escapeHtml(item.meaning)}</div>
            <div class="expr-context"><strong>Ngữ cảnh:</strong> ${escapeHtml(item.context)}</div>
            <div class="expr-example">
              <div class="en">“${escapeHtml(item.example)}”</div>
              <div class="vi">${escapeHtml(item.exampleVi)}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // 8. MINI-GAMES HUB & SHARED STAGE LIFECYCLE
  // =========================================================================
  function renderGamesHub() {
    const day = getActiveDay();
    const hubText = document.getElementById("hubCurrentDayText");
    if (hubText) {
      const prefix = day.isSrsMix ? "Bộ Trộn ôn SRS" : day.isCustom ? `✨ ${day.shortLabel || "Bài AI"}` : `Ngày ${day.day}`;
      hubText.textContent = `${prefix} — ${day.themeVi}`;
    }

    const grid = document.getElementById("gamesHubGrid");
    if (!grid) return;

    grid.innerHTML = GAMES_META.map((g) => {
      const playedToday = state.dailyActivity.gamesPlayed.includes(g.id);
      return `
        <article class="hub-game-card" style="--tile-accent:${g.accentVar}; --tile-bg:${g.bgVar}; --tile-border:${g.borderVar};">
          <div class="game-tile-top">
            <div class="game-icon-box">${g.icon}</div>
            <span class="game-tag-pill">${escapeHtml(g.shortTag)}</span>
          </div>
          <div>
            <h3>${g.num}. ${escapeHtml(g.title)}</h3>
            <p style="font-size:0.88rem; color:var(--text-secondary); margin-top:6px;">${escapeHtml(g.desc)}</p>
          </div>
          <div class="hub-game-meta">
            <span>⏱ ${g.duration}</span>
            <span>•</span>
            <span>⚡ ${g.xpLabel}</span>
            ${playedToday ? `<span class="played-badge" style="margin-left:auto;">✓ Đã hoàn thành hôm nay</span>` : ""}
          </div>
          <button type="button" class="hub-play-btn" data-launch-game="${g.id}">Bắt đầu chơi →</button>
        </article>
      `;
    }).join("");
  }

  function clearGameTimer() {
    if (ui.gameTimerId) {
      clearInterval(ui.gameTimerId);
      ui.gameTimerId = null;
    }
  }

  function stopActiveRecording() {
    if (ui.recognition) {
      try {
        ui.recognition.abort();
      } catch {
        // ignore
      }
      ui.recognition = null;
    }
    ui.isRecording = false;
  }

  function closeGameStage(renderHub = true) {
    stopActiveRecording();
    clearGameTimer();
    ui.activeGame = null;
    const dir = document.getElementById("games-hub-directory");
    const stage = document.getElementById("game-stage");
    if (dir) dir.classList.remove("hidden");
    if (stage) stage.classList.add("hidden");
    if (renderHub) renderGamesHub();
  }

  function openGame(gameId) {
    const meta = GAMES_META.find((g) => g.id === gameId);
    if (!meta) return;

    if (ui.activeView !== "games") {
      ui.activeView = "games";
      document.querySelectorAll(".view-section").forEach((s) => s.classList.toggle("active", s.id === "view-games"));
      document.querySelectorAll(".nav-pill, .mobile-nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === "games"));
    }

    stopActiveRecording();
    clearGameTimer();

    const dir = document.getElementById("games-hub-directory");
    const stage = document.getElementById("game-stage");
    dir.classList.add("hidden");
    stage.classList.remove("hidden");

    stage.style.setProperty("--active-game-accent", meta.accentVar);
    stage.style.setProperty("--active-game-bg", meta.bgVar);

    document.getElementById("gameStageBadge").textContent = `Trò ${meta.num} · ${meta.shortTag}`;
    document.getElementById("gameStageTitle").textContent = meta.title;
    document.getElementById("gameXpPill").textContent = "+0 XP";
    const timerPill = document.getElementById("gameTimerPill");
    timerPill.classList.add("hidden");
    timerPill.classList.remove("urgent");

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (gameId === "speaking") startSpeakingGame();
    else if (gameId === "upgrader") startUpgraderGame();
    else if (gameId === "match") startMatchGame();
    else if (gameId === "cloze") startClozeGame();
    else if (gameId === "scramble") startScrambleGame();
    else if (gameId === "spot") startSpotMistakeGame();
  }

  function recordGameCompleted(gameId, sessionXp, scoreLabel, recapItems) {
    clearGameTimer();
    stopActiveRecording();

    if (!state.dailyActivity.gamesPlayed.includes(gameId)) {
      state.dailyActivity.gamesPlayed.push(gameId);
    }
    saveState();
    updateTopStats();
    playTone("win");
    launchConfetti(48);

    document.getElementById("gameStageProgressFill").style.width = "100%";
    const body = document.getElementById("gameStageBody");
    body.innerHTML = `
      <div class="summary-screen">
        <div class="summary-trophy">🏆</div>
        <h3 style="font-size:1.45rem; font-weight:800; margin-bottom:6px;">Hoàn thành xuất sắc!</h3>
        <p style="color:var(--text-secondary); font-size:0.92rem;">Bạn vừa rèn luyện thêm một bước vững chắc trên hành trình B2 → C1.</p>

        <div class="summary-stats">
          <div class="summary-stat-box">
            <strong>+${sessionXp} XP</strong>
            <span>Điểm thưởng lượt này</span>
          </div>
          <div class="summary-stat-box">
            <strong>${escapeHtml(scoreLabel)}</strong>
            <span>Kết quả</span>
          </div>
          <div class="summary-stat-box">
            <strong>${state.xp} XP</strong>
            <span>Tổng XP hiện tại</span>
          </div>
        </div>

        ${
          recapItems && recapItems.length
            ? `
          <div style="text-align:left; margin-bottom:10px; font-weight:700; font-size:0.88rem; color:var(--text-secondary);">
            Lưu nhanh câu mẫu & cụm từ hay từ lượt chơi này:
          </div>
          <div class="summary-recap-list">
            ${recapItems
              .map(
                (rc) => `
              <div class="matched-row">
                <div class="matched-row-info">
                  <strong>${escapeHtml(rc.english)}</strong>
                  <span>${escapeHtml(rc.meaning || "")}</span>
                </div>
                <div class="fc-actions">
                  <button type="button" class="speaker-btn" data-action="speak" data-speak-text="${escapeHtml(rc.english)}" title="Nghe phát âm">
                    ${createSpeakerIconSvg()}
                  </button>
                  <button type="button" class="bookmark-btn ${isSavedInVault(rc.english) ? "saved" : ""}"
                    data-action="bookmark"
                    data-bookmark-en="${escapeHtml(rc.english)}"
                    data-bookmark-cat="${escapeHtml(rc.category || "Câu nói")}"
                    data-bookmark-meaning="${escapeHtml(rc.meaning || "")}"
                    data-bookmark-example="${escapeHtml(rc.example || "")}"
                    title="Lưu vào Sổ tay">
                    ${createBookmarkIconSvg()}
                  </button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>`
            : ""
        }

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-launch-game="${gameId}">Chơi lại lượt mới</button>
          <button type="button" class="btn btn-ghost" id="summaryBackHubBtn">Chọn trò chơi khác</button>
          <button type="button" class="btn btn-soft" id="summaryGoDashBtn">Về Dashboard</button>
        </div>
      </div>
    `;

    document.getElementById("summaryBackHubBtn")?.addEventListener("click", () => closeGameStage(true));
    document.getElementById("summaryGoDashBtn")?.addEventListener("click", () => switchView("dashboard"));
  }

  function updateStageMeta(current, total, sessionXp) {
    document.getElementById("gameProgressPill").textContent = `${Math.min(current, total)} / ${total}`;
    document.getElementById("gameXpPill").textContent = `+${sessionXp} XP`;
    const pct = total > 0 ? Math.round(((current - 1) / total) * 100) : 0;
    document.getElementById("gameStageProgressFill").style.width = `${pct}%`;
  }

  // =========================================================================
  // GAME 1: SPEAKING REFLEX (VIỆT -> ANH WITH WEB SPEECH RECOGNITION)
  // =========================================================================
  function normalizeSpeechTokens(text) {
    const cleaned = String(text || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\bcan't\b/g, "cannot")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bdon't\b/g, "do not")
      .replace(/\bdoesn't\b/g, "does not")
      .replace(/\bdidn't\b/g, "did not")
      .replace(/\bisn't\b/g, "is not")
      .replace(/\baren't\b/g, "are not")
      .replace(/\bwasn't\b/g, "was not")
      .replace(/\bweren't\b/g, "were not")
      .replace(/\bwe're\b/g, "we are")
      .replace(/\bi'm\b/g, "i am")
      .replace(/\bit's\b/g, "it is")
      .replace(/\bthat's\b/g, "that is")
      .replace(/\bthere's\b/g, "there is")
      .replace(/\blet's\b/g, "let us")
      .replace(/\bi'll\b/g, "i will")
      .replace(/\bwe'll\b/g, "we will")
      .replace(/\bi'd\b/g, "i would")
      .replace(/\bi've\b/g, "i have")
      .replace(/[^a-z0-9'\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned ? cleaned.split(" ") : [];
  }

  function evaluateSpokenAnswer(spokenText, modelEn, altEn) {
    const compareSingle = (targetStr) => {
      const spokenRaw = String(spokenText || "").trim().split(/\s+/).filter(Boolean);
      const targetRaw = String(targetStr || "").trim().split(/\s+/).filter(Boolean);
      const spokenNorm = normalizeSpeechTokens(spokenText);
      const targetNorm = normalizeSpeechTokens(targetStr);

      const spokenPool = [...spokenNorm];
      const targetResults = targetRaw.map((orig) => {
        const subTokens = normalizeSpeechTokens(orig);
        let matched = false;
        if (subTokens.length) {
          matched = subTokens.every((st) => {
            const idx = spokenPool.indexOf(st);
            if (idx !== -1) {
              spokenPool.splice(idx, 1);
              return true;
            }
            return false;
          });
        }
        return { word: orig, matched };
      });

      const targetPool = [...targetNorm];
      const spokenResults = spokenRaw.map((orig) => {
        const subTokens = normalizeSpeechTokens(orig);
        let matched = false;
        if (subTokens.length) {
          matched = subTokens.every((st) => {
            const idx = targetPool.indexOf(st);
            if (idx !== -1) {
              targetPool.splice(idx, 1);
              return true;
            }
            return false;
          });
        }
        return { word: orig, matched };
      });

      const matchedCount = targetResults.filter((t) => t.matched).length;
      const recall = targetResults.length ? matchedCount / targetResults.length : 0;
      const precision = spokenResults.length
        ? spokenResults.filter((s) => s.matched).length / spokenResults.length
        : 0;
      const score = Math.round(((recall * 0.72 + precision * 0.28) || 0) * 100);
      return { score, targetResults, spokenResults, targetStr };
    };

    const primary = compareSingle(modelEn);
    if (altEn) {
      const secondary = compareSingle(altEn);
      if (secondary.score > primary.score) return { ...secondary, usedAlt: true };
    }
    return { ...primary, usedAlt: false };
  }

  function startSpeakingGame(levelFilter = 0) {
    const day = getActiveDay();
    const allPrompts = [...day.speakingReflex].sort((a, b) => a.level - b.level);
    const items = levelFilter === 0 ? allPrompts : allPrompts.filter((p) => p.level === levelFilter);

    ui.activeGame = {
      id: "speaking",
      levelFilter,
      items,
      index: 0,
      sessionXp: 0,
      scores: [],
      hintShown: false,
      transcript: "",
      evaluated: null,
      showManualInput: false,
      recap: []
    };

    renderSpeakingQuestion();
  }

  function renderSpeakingQuestion() {
    const g = ui.activeGame;
    const item = g.items[g.index];
    updateStageMeta(g.index + 1, g.items.length, g.sessionXp);

    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    const isSupported = Boolean(SpeechRecognitionClass);
    const body = document.getElementById("gameStageBody");

    const diffText =
      item.level === 1
        ? "Cấp 1 · Ngắn (Giao tiếp nhanh)"
        : item.level === 2
        ? "Cấp 2 · Trung bình"
        : "Cấp 3 · Dài (Diễn đạt phức tạp B2–C1)";

    body.innerHTML = `
      <div class="sr-level-tabs" role="tablist" aria-label="Chọn cấp độ câu phản xạ">
        <button type="button" class="sr-level-pill ${g.levelFilter === 0 ? "active" : ""}" data-sr-level="0">Lộ trình 3 cấp (Ngắn → Dài)</button>
        <button type="button" class="sr-level-pill ${g.levelFilter === 1 ? "active" : ""}" data-sr-level="1">Cấp 1: Ngắn</button>
        <button type="button" class="sr-level-pill ${g.levelFilter === 2 ? "active" : ""}" data-sr-level="2">Cấp 2: Trung bình</button>
        <button type="button" class="sr-level-pill ${g.levelFilter === 3 ? "active" : ""}" data-sr-level="3">Cấp 3: Dài B2–C1</button>
      </div>

      ${
        !isSupported
          ? `
        <div class="browser-warning-banner" role="alert">
          <span style="font-size:1.2rem;">⚠️</span>
          <div>
            <strong>Trình duyệt này chưa hỗ trợ thu âm giọng nói (Web Speech API).</strong><br/>
            Hãy mở trang bằng <strong>Google Chrome</strong> hoặc <strong>Microsoft Edge</strong> để sử dụng nút Micro. Bạn vẫn có thể gõ câu tiếng Anh bên dưới để kiểm tra & so sánh ngay!
          </div>
        </div>`
          : ""
      }

      <div class="sr-prompt-card">
        <span class="sr-diff-badge lvl-${item.level}">${diffText}</span>
        <div class="sr-vi-prompt">“${escapeHtml(item.vi)}”</div>
        <div class="sr-hint-area">
          ${
            g.hintShown
              ? `<div class="keyword-chips">${item.keywords.map((kw) => `<span class="keyword-chip">💡 ${escapeHtml(kw)}</span>`).join("")}</div>`
              : `<button type="button" class="btn btn-soft btn-sm" id="srShowHintBtn">💡 Xem gợi ý từ khóa</button>`
          }
        </div>
      </div>

      <div class="mic-control-zone">
        <div class="mic-btn-wrapper ${ui.isRecording ? "recording" : ""}" id="micWrapper">
          <span class="mic-ring"></span>
          <span class="mic-ring"></span>
          <button type="button" class="mic-main-btn ${ui.isRecording ? "recording" : ""}" id="srMicBtn" aria-label="${ui.isRecording ? "Dừng ghi âm" : "Bấm để nói tiếng Anh"}">
            ${
              ui.isRecording
                ? `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>`
                : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`
            }
          </button>
        </div>

        <div class="mic-status-text ${ui.isRecording ? "live" : ""}" id="srMicStatus">
          ${
            ui.isRecording
              ? "Đang lắng nghe giọng nói tiếng Anh của bạn... Bấm lại để dừng & chấm điểm"
              : isSupported
              ? `Bấm nút Micro và nói câu tiếng Anh (Giọng nhận diện: ${state.settings.accent === "en-GB" ? "Anh-Anh UK" : "Anh-Mỹ US"})`
              : "Chế độ Micro yêu cầu Google Chrome hoặc Microsoft Edge"
          }
        </div>

        <div class="live-transcript-box ${g.transcript ? "" : "empty"}" id="srTranscriptBox">
          ${g.transcript ? `“${escapeHtml(g.transcript)}”` : "Lời nói tiếng Anh của bạn sẽ hiển thị trực tiếp tại đây..."}
        </div>

        <div class="sr-fallback-wrap">
          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
            ${
              g.transcript && !g.evaluated
                ? `<button type="button" class="btn btn-primary btn-sm" id="srCompareNowBtn">So sánh với câu mẫu ✓</button>`
                : ""
            }
            <button type="button" class="btn btn-ghost btn-xs" id="srToggleManualBtn">
              ${g.showManualInput || !isSupported ? "Ẩn ô nhập bàn phím" : "⌨️ Không tiện nói? Nhập câu bằng bàn phím"}
            </button>
            <button type="button" class="btn btn-ghost btn-xs" id="srPeekModelBtn">Xem ngay câu mẫu</button>
          </div>

          ${
            g.showManualInput || !isSupported
              ? `
            <div class="sr-manual-row">
              <input type="text" id="srManualInput" value="${escapeHtml(g.transcript)}" placeholder="Gõ câu trả lời tiếng Anh của bạn rồi bấm Kiểm tra..." />
              <button type="button" class="btn btn-primary btn-sm" id="srManualSubmitBtn">Kiểm tra</button>
            </div>`
              : ""
          }
        </div>
      </div>

      ${g.evaluated ? renderSpeakingResultHtml(item, g.evaluated) : ""}
    `;

    // Bind level tabs
    body.querySelectorAll("[data-sr-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopActiveRecording();
        startSpeakingGame(Number(btn.dataset.srLevel));
      });
    });

    // Hint button
    document.getElementById("srShowHintBtn")?.addEventListener("click", () => {
      g.hintShown = true;
      renderSpeakingQuestion();
    });

    // Mic button
    document.getElementById("srMicBtn")?.addEventListener("click", () => {
      if (!isSupported) {
        showToast("Vui lòng dùng Google Chrome hoặc Microsoft Edge để bật Micro!", "amber");
        g.showManualInput = true;
        renderSpeakingQuestion();
        return;
      }
      if (ui.isRecording) {
        stopAndEvaluateSpeaking();
      } else {
        beginSpeechRecognition();
      }
    });

    // Manual input toggle
    document.getElementById("srToggleManualBtn")?.addEventListener("click", () => {
      g.showManualInput = !g.showManualInput;
      renderSpeakingQuestion();
      document.getElementById("srManualInput")?.focus();
    });

    // Manual input submit
    const submitManual = () => {
      const inp = document.getElementById("srManualInput");
      if (!inp) return;
      const val = inp.value.trim();
      if (!val) {
        showToast("Hãy nhập câu tiếng Anh trước khi kiểm tra nhé!", "amber");
        return;
      }
      g.transcript = val;
      finalizeSpeakingEvaluation(val);
    };
    document.getElementById("srManualSubmitBtn")?.addEventListener("click", submitManual);
    document.getElementById("srManualInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitManual();
      }
    });

    document.getElementById("srCompareNowBtn")?.addEventListener("click", () => {
      finalizeSpeakingEvaluation(g.transcript);
    });

    document.getElementById("srPeekModelBtn")?.addEventListener("click", () => {
      stopActiveRecording();
      finalizeSpeakingEvaluation(g.transcript || "", true);
    });

    // Result panel action buttons
    document.getElementById("srShadowNormalBtn")?.addEventListener("click", (e) => {
      speakText(item.en, e.currentTarget, 0.96);
    });
    document.getElementById("srShadowSlowBtn")?.addEventListener("click", (e) => {
      speakText(item.en, e.currentTarget, 0.78);
    });
    document.getElementById("srRetryBtn")?.addEventListener("click", () => {
      g.transcript = "";
      g.evaluated = null;
      renderSpeakingQuestion();
    });
    document.getElementById("srNextBtn")?.addEventListener("click", () => {
      if (g.index + 1 < g.items.length) {
        g.index++;
        g.hintShown = false;
        g.transcript = "";
        g.evaluated = null;
        renderSpeakingQuestion();
      } else {
        const avg = g.scores.length
          ? Math.round(g.scores.reduce((a, b) => a + b, 0) / g.scores.length)
          : 0;
        recordGameCompleted("speaking", g.sessionXp, `Độ khớp TB ${avg}%`, g.recap);
      }
    });
  }

  function renderSpeakingResultHtml(item, evalRes) {
    const score = evalRes.score;
    const pillCls = score >= 75 ? "high" : score >= 45 ? "mid" : "low";
    const verdict = evalRes.peeked
      ? "Câu mẫu tham khảo (Hãy bấm nghe & nhại lại nhé!)"
      : score >= 80
      ? "Phản xạ C1 quá mượt! 🎉"
      : score >= 55
      ? "Khá tốt! Chú ý vài từ khóa màu đỏ để tự nhiên hơn"
      : "Cố lên! Nghe giọng mẫu và nhại lại (shadowing) 2 lần nhé";

    return `
      <div class="sr-result-card">
        <div class="sr-score-header">
          <div>
            <strong style="font-size:1rem;">${verdict}</strong>
          </div>
          ${!evalRes.peeked ? `<span class="accuracy-pill ${pillCls}">Độ khớp từ khóa: ${score}%</span>` : ""}
        </div>

        ${
          evalRes.spokenResults.length
            ? `
          <div class="sr-diff-block">
            <span class="sr-diff-label">Câu bạn vừa nói (Xanh: khớp mẫu · Vàng: cách diễn đạt khác)</span>
            <div class="diff-tokens">
              ${evalRes.spokenResults
                .map((t) => `<span class="diff-word ${t.matched ? "match" : "extra"}">${escapeHtml(t.word)}</span>`)
                .join("")}
            </div>
          </div>`
            : ""
        }

        <div class="sr-diff-block">
          <span class="sr-diff-label">Câu tiếng Anh mẫu tự nhiên nhất (Xanh: đã khớp · Đỏ nét đứt: từ nên bổ sung)</span>
          <div class="diff-tokens">
            ${evalRes.targetResults
              .map((t) => `<span class="diff-word ${t.matched ? "match" : "miss"}">${escapeHtml(t.word)}</span>`)
              .join("")}
          </div>
          ${
            item.altEn
              ? `<p style="font-size:0.82rem; color:var(--text-muted); margin-top:10px;"><strong>Cách diễn đạt khác cũng tự nhiên:</strong> <span class="serif-text">${escapeHtml(item.altEn)}</span></p>`
              : ""
          }
          <p style="font-size:0.84rem; color:var(--text-secondary); margin-top:8px;">✨ <strong>Mẹo C1:</strong> ${escapeHtml(item.note)}</p>
        </div>

        <div class="sr-shadow-toolbar">
          <div class="feedback-left-tools">
            <button type="button" class="btn btn-soft btn-sm" id="srShadowNormalBtn">🔊 Nghe mẫu (1.0x)</button>
            <button type="button" class="btn btn-ghost btn-sm" id="srShadowSlowBtn">🐢 Nghe chậm (0.8x)</button>
            ${renderBookmarkPillHtml({
              english: item.en,
              category: "Câu nói",
              meaning: `${item.vi} — ${item.note}`,
              example: item.altEn || ""
            })}
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-ghost btn-sm" id="srRetryBtn">🎙 Nói lại câu này</button>
            <button type="button" class="btn btn-primary btn-sm" id="srNextBtn">
              ${ui.activeGame.index + 1 < ui.activeGame.items.length ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function beginSpeechRecognition() {
    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionClass) return;

    const g = ui.activeGame;
    g.transcript = "";
    g.evaluated = null;

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.lang = state.settings.accent;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      ui.recognition = recognition;
      ui.isRecording = true;
      renderSpeakingQuestion();

      let finalTranscript = "";

      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += piece + " ";
          } else {
            interim += piece;
          }
        }
        const combined = (finalTranscript + interim).trim();
        g.transcript = combined;
        const box = document.getElementById("srTranscriptBox");
        if (box) {
          box.classList.remove("empty");
          box.textContent = `“${combined}”`;
        }
      };

      recognition.onerror = (event) => {
        ui.isRecording = false;
        ui.recognition = null;
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          showToast("Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro trên thanh địa chỉ hoặc dùng ô nhập phím.", "amber");
          g.showManualInput = true;
        } else if (event.error === "no-speech") {
          showToast("Chưa nghe rõ giọng nói. Hãy bấm Micro và nói lại gần mic hơn nhé!", "amber");
        } else if (event.error === "audio-capture") {
          showToast("Không tìm thấy thiết bị Micro trên máy. Bạn có thể gõ câu trả lời để test ngay!", "amber");
          g.showManualInput = true;
        } else if (event.error !== "aborted") {
          showToast(`Lỗi nhận diện giọng nói (${event.error}). Thử lại hoặc dùng ô nhập phím.`, "amber");
          g.showManualInput = true;
        }
        renderSpeakingQuestion();
      };

      recognition.onend = () => {
        const wasRecording = ui.isRecording;
        ui.isRecording = false;
        ui.recognition = null;
        if (wasRecording && g.transcript.trim()) {
          finalizeSpeakingEvaluation(g.transcript.trim());
        } else if (ui.activeGame && ui.activeGame.id === "speaking" && !g.evaluated) {
          renderSpeakingQuestion();
        }
      };

      recognition.start();
    } catch (err) {
      ui.isRecording = false;
      showToast("Không thể khởi động Micro. Vui lòng dùng Chrome/Edge hoặc nhập bàn phím.", "amber");
      g.showManualInput = true;
      renderSpeakingQuestion();
    }
  }

  function stopAndEvaluateSpeaking() {
    if (ui.recognition) {
      try {
        ui.recognition.stop();
      } catch {
        ui.isRecording = false;
        renderSpeakingQuestion();
      }
    }
  }

  function finalizeSpeakingEvaluation(spokenText, peeked = false) {
    const g = ui.activeGame;
    if (!g || g.id !== "speaking") return;
    const item = g.items[g.index];
    const evalRes = evaluateSpokenAnswer(spokenText, item.en, item.altEn);
    evalRes.peeked = peeked;

    // Award XP once per question
    if (!g.evaluated) {
      const gained = peeked ? 5 : evalRes.score >= 80 ? 35 : evalRes.score >= 55 ? 25 : 15;
      g.sessionXp += gained;
      addXP(gained);
      if (!peeked) g.scores.push(evalRes.score);
      if (!g.recap.some((r) => r.english === item.en)) {
        g.recap.push({ english: item.en, category: "Câu nói", meaning: item.vi, example: item.note });
      }
      if (!peeked && evalRes.score >= 70) {
        playTone("correct");
        launchConfetti(26);
      } else {
        playTone("save");
      }
    }

    g.evaluated = evalRes;
    renderSpeakingQuestion();
  }

  // =========================================================================
  // GAME 2: B2 -> C1 VOCABULARY UPGRADER
  // =========================================================================
  function startUpgraderGame() {
    const day = getActiveDay();
    ui.activeGame = {
      id: "upgrader",
      items: shuffleArray(day.upgrader),
      index: 0,
      correctCount: 0,
      sessionXp: 0,
      answered: null,
      recap: []
    };
    renderUpgraderQuestion();
  }

  function renderUpgraderQuestion() {
    const g = ui.activeGame;
    const item = g.items[g.index];
    updateStageMeta(g.index + 1, g.items.length, g.sessionXp);

    const body = document.getElementById("gameStageBody");
    const letters = ["A", "B", "C", "D"];
    const answered = g.answered !== null;
    const isCorrect = g.answered === item.correctIndex;

    body.innerHTML = `
      <div class="question-prompt-box">
        <span class="question-context-tag">Chọn từ/cụm C1 tự nhiên thay thế cho phần tô sáng</span>
        <p class="sentence-display">
          ${escapeHtml(item.sentenceBefore)}<span class="${answered ? "upgraded-highlight" : "weak-highlight"}">${escapeHtml(answered ? item.c1Phrase : item.weakPhrase)}</span>${escapeHtml(item.sentenceAfter)}
        </p>
      </div>

      <div class="options-grid">
        ${item.options
          .map((opt, idx) => {
            let cls = "";
            if (answered) {
              if (idx === item.correctIndex) cls = "correct";
              else if (idx === g.answered) cls = "wrong";
            }
            return `
              <button type="button" class="option-btn ${cls}" data-opt-idx="${idx}" ${answered ? "disabled" : ""}>
                <span class="option-letter">${letters[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join("")}
      </div>

      ${
        answered
          ? `
        <div class="feedback-card ${isCorrect ? "is-correct" : "is-wrong"}">
          <div class="feedback-title">${isCorrect ? "✓ Nâng cấp C1 chuẩn xác! (+15 XP)" : `✗ Đáp án C1 chuẩn là: “${escapeHtml(item.c1Phrase)}”`}</div>
          <div class="feedback-sentence">“${escapeHtml(item.upgradedSentence)}”</div>
          <div class="feedback-explain">${escapeHtml(item.explanation)}</div>
          <div class="feedback-actions">
            <div class="feedback-left-tools">
              <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-speak-text="${escapeHtml(item.upgradedSentence)}">🔊 Nghe câu C1</button>
              ${renderBookmarkPillHtml({
                english: item.c1Phrase,
                category: "Từ vựng",
                meaning: `Nâng cấp từ “${item.weakPhrase}” — ${item.explanation}`,
                example: item.upgradedSentence
              })}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="upgraderNextBtn">
              ${g.index + 1 < g.items.length ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
            </button>
          </div>
        </div>`
          : ""
      }
    `;

    body.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (g.answered !== null) return;
        const idx = Number(btn.dataset.optIdx);
        g.answered = idx;
        if (idx === item.correctIndex) {
          g.correctCount++;
          g.sessionXp += 15;
          addXP(15);
          playTone("correct");
        } else {
          playTone("wrong");
        }
        g.recap.push({
          english: item.c1Phrase,
          category: "Từ vựng",
          meaning: `Nâng cấp từ “${item.weakPhrase}”`,
          example: item.upgradedSentence
        });
        renderUpgraderQuestion();
      });
    });

    document.getElementById("upgraderNextBtn")?.addEventListener("click", () => {
      if (g.index + 1 < g.items.length) {
        g.index++;
        g.answered = null;
        renderUpgraderQuestion();
      } else {
        recordGameCompleted("upgrader", g.sessionXp, `${g.correctCount}/${g.items.length} câu đúng`, g.recap);
      }
    });
  }

  // =========================================================================
  // GAME 3: COLLOCATIONS & IDIOMS SPEED MATCH (60s TIMER)
  // =========================================================================
  function startMatchGame() {
    const day = getActiveDay();
    const pairs = shuffleArray(day.collocations);
    ui.activeGame = {
      id: "match",
      pairs,
      leftOrder: shuffleArray(pairs.map((p) => p.id)),
      rightOrder: shuffleArray(pairs.map((p) => p.id)),
      selectedLeft: null,
      selectedRight: null,
      matchedIds: [],
      wrongPair: null,
      secondsLeft: 60,
      sessionXp: 0,
      mistakes: 0
    };

    const timerPill = document.getElementById("gameTimerPill");
    timerPill.classList.remove("hidden", "urgent");
    timerPill.textContent = "01:00";

    clearGameTimer();
    ui.gameTimerId = setInterval(() => {
      const g = ui.activeGame;
      if (!g || g.id !== "match") {
        clearGameTimer();
        return;
      }
      g.secondsLeft--;
      const sec = Math.max(0, g.secondsLeft);
      timerPill.textContent = `00:${String(sec).padStart(2, "0")}`;
      timerPill.classList.toggle("urgent", sec <= 12);
      if (sec <= 0) {
        clearGameTimer();
        const recap = g.pairs.map((p) => ({
          english: p.full,
          category: "Idiom",
          meaning: p.meaning,
          example: p.example
        }));
        recordGameCompleted(
          "match",
          g.sessionXp,
          `Ghép được ${g.matchedIds.length}/${g.pairs.length} cặp`,
          recap
        );
      }
    }, 1000);

    renderMatchBoard();
  }

  function renderMatchBoard() {
    const g = ui.activeGame;
    const total = g.pairs.length;
    document.getElementById("gameProgressPill").textContent = `${g.matchedIds.length} / ${total} cặp`;
    document.getElementById("gameXpPill").textContent = `+${g.sessionXp} XP`;
    document.getElementById("gameStageProgressFill").style.width = `${Math.round((g.matchedIds.length / total) * 100)}%`;

    const pairById = Object.fromEntries(g.pairs.map((p) => [p.id, p]));
    const body = document.getElementById("gameStageBody");

    body.innerHTML = `
      <p style="text-align:center; font-size:0.9rem; color:var(--text-secondary); margin-bottom:16px;">
        Bấm chọn 1 thẻ ở <strong>Cột trái</strong> và 1 thẻ tương ứng ở <strong>Cột phải</strong> để ghép thành cụm chuẩn bản xứ!
      </p>

      <div class="match-board">
        <div class="match-col">
          <div class="match-col-title">Động từ / Phần đầu</div>
          ${g.leftOrder
            .map((id) => {
              const p = pairById[id];
              const isMatched = g.matchedIds.includes(id);
              const isSelected = g.selectedLeft === id;
              const isWrong = g.wrongPair && g.wrongPair.left === id;
              return `<button type="button" class="match-card ${isMatched ? "matched" : ""} ${isSelected ? "selected" : ""} ${isWrong ? "wrong-flash" : ""}" data-match-left="${id}" ${isMatched ? "disabled" : ""}>${escapeHtml(p.left)}</button>`;
            })
            .join("")}
        </div>

        <div class="match-col">
          <div class="match-col-title">Danh từ / Phần sau</div>
          ${g.rightOrder
            .map((id) => {
              const p = pairById[id];
              const isMatched = g.matchedIds.includes(id);
              const isSelected = g.selectedRight === id;
              const isWrong = g.wrongPair && g.wrongPair.right === id;
              return `<button type="button" class="match-card ${isMatched ? "matched" : ""} ${isSelected ? "selected" : ""} ${isWrong ? "wrong-flash" : ""}" data-match-right="${id}" ${isMatched ? "disabled" : ""}>${escapeHtml(p.right)}</button>`;
            })
            .join("")}
        </div>
      </div>

      ${
        g.matchedIds.length
          ? `
        <div>
          <span class="word-bank-label">Các cụm đã ghép thành công (bấm loa nghe hoặc lưu vào Sổ tay):</span>
          <div class="matched-list">
            ${g.matchedIds
              .slice()
              .reverse()
              .map((id) => {
                const p = pairById[id];
                return `
                  <div class="matched-row">
                    <div class="matched-row-info">
                      <strong>${escapeHtml(p.full)}</strong>
                      <span>${escapeHtml(p.meaning)} — <em class="serif-text">${escapeHtml(p.example)}</em></span>
                    </div>
                    <div class="fc-actions">
                      <button type="button" class="speaker-btn" data-action="speak" data-speak-text="${escapeHtml(p.full)}" title="Nghe cụm từ">
                        ${createSpeakerIconSvg()}
                      </button>
                      <button type="button" class="bookmark-btn ${isSavedInVault(p.full) ? "saved" : ""}"
                        data-action="bookmark"
                        data-bookmark-en="${escapeHtml(p.full)}"
                        data-bookmark-cat="Idiom"
                        data-bookmark-meaning="${escapeHtml(p.meaning)}"
                        data-bookmark-example="${escapeHtml(p.example)}"
                        title="Lưu vào Sổ tay">
                        ${createBookmarkIconSvg()}
                      </button>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>`
          : ""
      }
    `;

    body.querySelectorAll("[data-match-left]").forEach((btn) => {
      btn.addEventListener("click", () => {
        g.selectedLeft = btn.dataset.matchLeft;
        checkMatchSelection();
      });
    });

    body.querySelectorAll("[data-match-right]").forEach((btn) => {
      btn.addEventListener("click", () => {
        g.selectedRight = btn.dataset.matchRight;
        checkMatchSelection();
      });
    });
  }

  function checkMatchSelection() {
    const g = ui.activeGame;
    if (!g || g.id !== "match") return;

    if (g.selectedLeft && g.selectedRight) {
      if (g.selectedLeft === g.selectedRight) {
        g.matchedIds.push(g.selectedLeft);
        g.selectedLeft = null;
        g.selectedRight = null;
        g.sessionXp += 10;
        addXP(10);
        playTone("correct");

        if (g.matchedIds.length === g.pairs.length) {
          const speedBonus = Math.min(25, Math.floor(g.secondsLeft / 2));
          if (speedBonus > 0) {
            g.sessionXp += speedBonus;
            addXP(speedBonus);
          }
          const recap = g.pairs.map((p) => ({
            english: p.full,
            category: "Idiom",
            meaning: p.meaning,
            example: p.example
          }));
          recordGameCompleted(
            "match",
            g.sessionXp,
            `Hoàn thành 100% (còn ${g.secondsLeft}s)`,
            recap
          );
          return;
        }
        renderMatchBoard();
      } else {
        g.mistakes++;
        playTone("wrong");
        g.wrongPair = { left: g.selectedLeft, right: g.selectedRight };
        renderMatchBoard();
        setTimeout(() => {
          if (ui.activeGame && ui.activeGame.id === "match") {
            g.wrongPair = null;
            g.selectedLeft = null;
            g.selectedRight = null;
            renderMatchBoard();
          }
        }, 420);
      }
    } else {
      renderMatchBoard();
    }
  }

  // =========================================================================
  // GAME 4: CONTEXT CLOZE (USES TODAY'S 10 VOCABULARY WORDS)
  // =========================================================================
  function startClozeGame(fullTen = false) {
    const day = getActiveDay();
    const shuffled = shuffleArray(day.cloze);
    const items = fullTen ? shuffled : shuffled.slice(0, 5);

    ui.activeGame = {
      id: "cloze",
      fullTen,
      items,
      wordBank: shuffleArray(day.vocab.map((v) => v.word)),
      index: 0,
      correctCount: 0,
      sessionXp: 0,
      chosenWord: null,
      recap: []
    };
    renderClozeQuestion();
  }

  function renderClozeQuestion() {
    const g = ui.activeGame;
    const day = getActiveDay();
    const item = g.items[g.index];
    updateStageMeta(g.index + 1, g.items.length, g.sessionXp);

    const answered = g.chosenWord !== null;
    const isCorrect = answered && normalizeKey(g.chosenWord) === normalizeKey(item.answer);
    const fullSentence = `${item.before}${item.answer}${item.after}`;
    const vocabMeta = day.vocab.find((v) => normalizeKey(v.word) === normalizeKey(item.answer));

    const body = document.getElementById("gameStageBody");
    body.innerHTML = `
      <div style="display:flex; justify-content:center; gap:8px; margin-bottom:16px;">
        <button type="button" class="filter-pill ${!g.fullTen ? "active" : ""}" id="clozeQuick5Btn">Vòng nhanh (5 câu)</button>
        <button type="button" class="filter-pill ${g.fullTen ? "active" : ""}" id="clozeFull10Btn">Luyện trọn bộ 10 từ hôm nay</button>
      </div>

      <div class="question-prompt-box">
        <span class="question-context-tag">Ngữ cảnh: ${escapeHtml(item.context)}</span>
        <p class="sentence-display">
          ${escapeHtml(item.before)}<span class="cloze-blank ${answered && !isCorrect ? "wrong" : ""}">${answered ? escapeHtml(g.chosenWord) : "________"}</span>${escapeHtml(item.after)}
        </p>
      </div>

      <span class="word-bank-label">Chọn 1 từ trong danh sách 10 từ vựng B2–C1 của ${escapeHtml(day.isSrsMix ? "Bộ Trộn ôn SRS" : day.isCustom ? day.shortLabel || "Bài AI" : `Ngày ${day.day}`)}:</span>
      <div class="word-bank-grid">
        ${g.wordBank
          .map((w) => {
            const isAnswer = normalizeKey(w) === normalizeKey(item.answer);
            const isPicked = answered && normalizeKey(w) === normalizeKey(g.chosenWord);
            let extraStyle = "";
            if (answered && isAnswer) {
              extraStyle = "border-color:var(--success); background:var(--success-soft); color:var(--success);";
            } else if (isPicked && !isCorrect) {
              extraStyle = "border-color:var(--danger); background:var(--danger-soft); color:var(--danger);";
            }
            return `<button type="button" class="bank-chip" data-cloze-word="${escapeHtml(w)}" style="${extraStyle}" ${answered ? "disabled" : ""}>${escapeHtml(w)}</button>`;
          })
          .join("")}
      </div>

      ${
        answered
          ? `
        <div class="feedback-card ${isCorrect ? "is-correct" : "is-wrong"}">
          <div class="feedback-title">${isCorrect ? "✓ Điền từ chuẩn ngữ cảnh! (+15 XP)" : `✗ Từ phù hợp nhất là: “${escapeHtml(item.answer)}”`}</div>
          <div class="feedback-sentence">“${escapeHtml(fullSentence)}”</div>
          <div class="feedback-explain">${escapeHtml(item.explanation)}${vocabMeta ? ` · Nghĩa: <strong>${escapeHtml(vocabMeta.meaning)}</strong> (${escapeHtml(vocabMeta.ipa)})` : ""}</div>
          <div class="feedback-actions">
            <div class="feedback-left-tools">
              <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-speak-text="${escapeHtml(fullSentence)}">🔊 Nghe cả câu</button>
              ${renderBookmarkPillHtml({
                english: item.answer,
                category: "Từ vựng",
                meaning: vocabMeta ? `${vocabMeta.meaning} (${vocabMeta.ipa})` : item.explanation,
                example: fullSentence
              })}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="clozeNextBtn">
              ${g.index + 1 < g.items.length ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
            </button>
          </div>
        </div>`
          : ""
      }
    `;

    document.getElementById("clozeQuick5Btn")?.addEventListener("click", () => {
      if (g.fullTen) startClozeGame(false);
    });
    document.getElementById("clozeFull10Btn")?.addEventListener("click", () => {
      if (!g.fullTen) startClozeGame(true);
    });

    body.querySelectorAll("[data-cloze-word]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (g.chosenWord !== null) return;
        const picked = btn.dataset.clozeWord;
        g.chosenWord = picked;
        if (normalizeKey(picked) === normalizeKey(item.answer)) {
          g.correctCount++;
          g.sessionXp += 15;
          addXP(15);
          playTone("correct");
        } else {
          playTone("wrong");
        }
        g.recap.push({
          english: item.answer,
          category: "Từ vựng",
          meaning: vocabMeta ? vocabMeta.meaning : item.explanation,
          example: fullSentence
        });
        renderClozeQuestion();
      });
    });

    document.getElementById("clozeNextBtn")?.addEventListener("click", () => {
      if (g.index + 1 < g.items.length) {
        g.index++;
        g.chosenWord = null;
        renderClozeQuestion();
      } else {
        recordGameCompleted("cloze", g.sessionXp, `${g.correctCount}/${g.items.length} câu đúng`, g.recap);
      }
    });
  }

  // =========================================================================
  // GAME 5: SENTENCE SCRAMBLE (SPEED ORDERING)
  // =========================================================================
  function startScrambleGame() {
    const day = getActiveDay();
    const items = shuffleArray(day.scramble);
    ui.activeGame = {
      id: "scramble",
      items,
      index: 0,
      correctCount: 0,
      sessionXp: 0,
      pool: [],
      placed: [],
      checked: null,
      elapsedSeconds: 0,
      recap: []
    };

    const timerPill = document.getElementById("gameTimerPill");
    timerPill.classList.remove("hidden", "urgent");
    timerPill.textContent = "00:00";
    clearGameTimer();
    ui.gameTimerId = setInterval(() => {
      const g = ui.activeGame;
      if (!g || g.id !== "scramble") {
        clearGameTimer();
        return;
      }
      g.elapsedSeconds++;
      const m = String(Math.floor(g.elapsedSeconds / 60)).padStart(2, "0");
      const s = String(g.elapsedSeconds % 60).padStart(2, "0");
      timerPill.textContent = `${m}:${s}`;
    }, 1000);

    prepareScrambleRound();
  }

  function prepareScrambleRound() {
    const g = ui.activeGame;
    const item = g.items[g.index];
    let indexed = item.chunks.map((text, idx) => ({ id: idx, text }));
    // Ensure shuffled order differs from exact answer
    for (let attempt = 0; attempt < 5; attempt++) {
      indexed = shuffleArray(indexed);
      if (indexed.some((c, i) => c.id !== i)) break;
    }
    g.pool = indexed;
    g.placed = [];
    g.checked = null;
    renderScrambleQuestion();
  }

  function renderScrambleQuestion() {
    const g = ui.activeGame;
    const item = g.items[g.index];
    updateStageMeta(g.index + 1, g.items.length, g.sessionXp);

    const body = document.getElementById("gameStageBody");
    const isChecked = g.checked !== null;

    body.innerHTML = `
      <div class="question-prompt-box" style="padding:18px 20px;">
        <span class="question-context-tag">${escapeHtml(item.context)}</span>
        <p style="font-size:1.05rem; font-weight:700; color:var(--text);">Nghĩa tiếng Việt: “${escapeHtml(item.meaning)}”</p>
      </div>

      <span class="word-bank-label">Câu bạn đang sắp xếp (bấm vào cụm từ để bỏ ra nếu muốn đổi):</span>
      <div class="scramble-answer-zone" id="scrambleAnswerZone">
        ${
          g.placed.length
            ? g.placed
                .map(
                  (chunk, pos) =>
                    `<button type="button" class="chunk-chip placed" data-remove-pos="${pos}" ${isChecked ? "disabled" : ""}>${escapeHtml(chunk.text)}</button>`
                )
                .join("")
            : `<span class="scramble-placeholder">Bấm chọn các cụm từ bên dưới theo đúng thứ tự ngữ pháp...</span>`
        }
      </div>

      <div class="scramble-pool">
        ${g.pool
          .map(
            (chunk, pos) =>
              `<button type="button" class="chunk-chip" data-add-pos="${pos}" ${isChecked ? "disabled" : ""}>${escapeHtml(chunk.text)}</button>`
          )
          .join("")}
      </div>

      ${
        !isChecked
          ? `
        <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-ghost btn-sm" id="scrambleResetBtn" ${g.placed.length ? "" : "disabled"}>↺ Xếp lại</button>
            <button type="button" class="btn btn-soft btn-sm" id="scrambleHintBtn">💡 Gợi ý cụm tiếp theo</button>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="scrambleCheckBtn" ${g.pool.length === 0 ? "" : "disabled"}>Kiểm tra câu ✓</button>
        </div>`
          : `
        <div class="feedback-card ${g.checked ? "is-correct" : "is-wrong"}">
          <div class="feedback-title">${g.checked ? "✓ Trật tự câu hoàn hảo! (+15 XP)" : "✗ Chưa đúng trật tự chuẩn — Hãy xem câu mẫu bên dưới:"}</div>
          <div class="feedback-sentence">“${escapeHtml(item.sentence)}”</div>
          <div class="feedback-explain">${escapeHtml(item.meaning)}</div>
          <div class="feedback-actions">
            <div class="feedback-left-tools">
              <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-speak-text="${escapeHtml(item.sentence)}">🔊 Nghe câu mẫu</button>
              ${renderBookmarkPillHtml({
                english: item.sentence,
                category: "Câu nói",
                meaning: `${item.meaning} (${item.context})`,
                example: ""
              })}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="scrambleNextBtn">
              ${g.index + 1 < g.items.length ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
            </button>
          </div>
        </div>`
      }
    `;

    body.querySelectorAll("[data-add-pos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pos = Number(btn.dataset.addPos);
        const [chunk] = g.pool.splice(pos, 1);
        if (chunk) g.placed.push(chunk);
        renderScrambleQuestion();
      });
    });

    body.querySelectorAll("[data-remove-pos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pos = Number(btn.dataset.removePos);
        const [chunk] = g.placed.splice(pos, 1);
        if (chunk) g.pool.push(chunk);
        renderScrambleQuestion();
      });
    });

    document.getElementById("scrambleResetBtn")?.addEventListener("click", () => {
      g.pool = shuffleArray([...g.pool, ...g.placed]);
      g.placed = [];
      renderScrambleQuestion();
    });

    document.getElementById("scrambleHintBtn")?.addEventListener("click", () => {
      // Find first index where placed doesn't match expected chunk id
      let nextExpectedId = 0;
      while (nextExpectedId < g.placed.length && g.placed[nextExpectedId].id === nextExpectedId) {
        nextExpectedId++;
      }
      // Return misplaced tail chunks back to pool
      if (nextExpectedId < g.placed.length) {
        const removed = g.placed.splice(nextExpectedId);
        g.pool.push(...removed);
      }
      const poolIdx = g.pool.findIndex((c) => c.id === nextExpectedId);
      if (poolIdx !== -1) {
        const [chunk] = g.pool.splice(poolIdx, 1);
        g.placed.push(chunk);
      }
      renderScrambleQuestion();
    });

    document.getElementById("scrambleCheckBtn")?.addEventListener("click", () => {
      const built = g.placed.map((c) => c.text).join(" ");
      const ok = normalizeKey(built) === normalizeKey(item.sentence);
      g.checked = ok;
      if (ok) {
        g.correctCount++;
        g.sessionXp += 15;
        addXP(15);
        playTone("correct");
      } else {
        playTone("wrong");
      }
      g.recap.push({
        english: item.sentence,
        category: "Câu nói",
        meaning: item.meaning,
        example: item.context
      });
      renderScrambleQuestion();
    });

    document.getElementById("scrambleNextBtn")?.addEventListener("click", () => {
      if (g.index + 1 < g.items.length) {
        g.index++;
        prepareScrambleRound();
      } else {
        const bonus = g.elapsedSeconds <= 75 && g.correctCount >= 4 ? 15 : 0;
        if (bonus > 0) {
          g.sessionXp += bonus;
          addXP(bonus);
        }
        recordGameCompleted(
          "scramble",
          g.sessionXp,
          `${g.correctCount}/${g.items.length} câu (${g.elapsedSeconds}s)`,
          g.recap
        );
      }
    });
  }

  // =========================================================================
  // GAME 6: SPOT THE B2 MISTAKE (2-STEP: CLICK WRONG WORD -> CHOOSE FIX)
  // =========================================================================
  function startSpotMistakeGame() {
    const day = getActiveDay();
    ui.activeGame = {
      id: "spot",
      items: shuffleArray(day.spotMistake),
      index: 0,
      correctCount: 0,
      sessionXp: 0,
      spotted: false,
      wrongClicks: [],
      chosenFix: null,
      shuffledOptions: [],
      recap: []
    };
    prepareSpotRound();
  }

  function prepareSpotRound() {
    const g = ui.activeGame;
    const item = g.items[g.index];
    g.spotted = false;
    g.wrongClicks = [];
    g.chosenFix = null;
    g.shuffledOptions = shuffleArray(item.options);
    renderSpotQuestion();
  }

  function renderSpotQuestion() {
    const g = ui.activeGame;
    const item = g.items[g.index];
    updateStageMeta(g.index + 1, g.items.length, g.sessionXp);

    const resolved = g.chosenFix !== null;
    const isCorrectFix = resolved && g.chosenFix === item.correctOption;
    const body = document.getElementById("gameStageBody");

    body.innerHTML = `
      <div class="question-prompt-box">
        <span class="question-context-tag">
          ${!g.spotted ? "Bước 1: Bấm trực tiếp vào từ/cụm bị SAI trong câu dưới đây" : `Bước 2: Chọn cách sửa chuẩn cho lỗi “${escapeHtml(item.wrongText)}” (${escapeHtml(item.category)})`}
        </span>

        <div class="spot-segments">
          ${item.segments
            .map((seg, idx) => {
              let cls = "";
              let label = seg;
              if (resolved && idx === item.errorIndex) {
                cls = "fixed";
                label = item.correctOption;
              } else if (g.spotted && idx === item.errorIndex) {
                cls = "spotted";
              } else if (g.wrongClicks.includes(idx)) {
                cls = "wrong-spot";
              }
              return `<button type="button" class="segment-btn ${cls}" data-seg-idx="${idx}" ${g.spotted || resolved ? "disabled" : ""}>${escapeHtml(label)}</button>`;
            })
            .join("")}
        </div>
      </div>

      ${
        !g.spotted
          ? `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <span style="font-size:0.86rem; color:var(--text-muted);">
            ${g.wrongClicks.length ? "Chưa đúng chỗ sai rồi — hãy chú ý giới từ, thì động từ hoặc collocation nhé!" : "Mỗi câu chứa đúng 1 lỗi tinh tế mà người học B2 rất hay mắc."}
          </span>
          <button type="button" class="btn btn-soft btn-sm" id="spotHintBtn">💡 Gợi ý loại lỗi (${escapeHtml(item.category)})</button>
        </div>`
          : `
        <span class="word-bank-label">Chọn cách sửa chính xác nhất:</span>
        <div class="options-grid">
          ${g.shuffledOptions
            .map((opt, idx) => {
              const letters = ["A", "B", "C", "D"];
              let cls = "";
              if (resolved) {
                if (opt === item.correctOption) cls = "correct";
                else if (opt === g.chosenFix) cls = "wrong";
              }
              return `
                <button type="button" class="option-btn ${cls}" data-fix-opt="${escapeHtml(opt)}" ${resolved ? "disabled" : ""}>
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            })
            .join("")}
        </div>`
      }

      ${
        resolved
          ? `
        <div class="feedback-card ${isCorrectFix ? "is-correct" : "is-wrong"}">
          <div class="feedback-title">${isCorrectFix ? "✓ Bắt lỗi và sửa cực kỳ sắc bén! (+20 XP)" : `✗ Cách sửa chuẩn là: “${escapeHtml(item.correctOption)}”`}</div>
          <div class="feedback-sentence">✅ ${escapeHtml(item.correctedSentence)}</div>
          <div class="feedback-explain"><strong>Giải thích (${escapeHtml(item.category)}):</strong> ${escapeHtml(item.explanation)}</div>
          <div class="feedback-actions">
            <div class="feedback-left-tools">
              <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-speak-text="${escapeHtml(item.correctedSentence)}">🔊 Nghe câu chuẩn</button>
              ${renderBookmarkPillHtml({
                english: item.correctedSentence,
                category: "Câu nói",
                meaning: `[Lỗi B2 · ${item.category}] Tránh “${item.wrongText}” → dùng “${item.correctOption}”. ${item.explanation}`,
                example: ""
              })}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="spotNextBtn">
              ${g.index + 1 < g.items.length ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
            </button>
          </div>
        </div>`
          : ""
      }
    `;

    body.querySelectorAll("[data-seg-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (g.spotted) return;
        const idx = Number(btn.dataset.segIdx);
        if (idx === item.errorIndex) {
          g.spotted = true;
          playTone("save");
          renderSpotQuestion();
        } else {
          if (!g.wrongClicks.includes(idx)) g.wrongClicks.push(idx);
          playTone("wrong");
          renderSpotQuestion();
        }
      });
    });

    document.getElementById("spotHintBtn")?.addEventListener("click", () => {
      g.spotted = true;
      showToast(`Đã chỉ ra chỗ sai: “${item.wrongText}”. Giờ hãy chọn cách sửa nhé!`, "amber");
      renderSpotQuestion();
    });

    body.querySelectorAll("[data-fix-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (g.chosenFix !== null) return;
        const opt = btn.dataset.fixOpt;
        g.chosenFix = opt;
        if (opt === item.correctOption) {
          g.correctCount++;
          const earned = g.wrongClicks.length === 0 ? 20 : 15;
          g.sessionXp += earned;
          addXP(earned);
          playTone("correct");
        } else {
          playTone("wrong");
        }
        g.recap.push({
          english: item.correctedSentence,
          category: "Câu nói",
          meaning: `Tránh “${item.wrongText}” → “${item.correctOption}”`,
          example: item.explanation
        });
        renderSpotQuestion();
      });
    });

    document.getElementById("spotNextBtn")?.addEventListener("click", () => {
      if (g.index + 1 < g.items.length) {
        g.index++;
        prepareSpotRound();
      } else {
        recordGameCompleted("spot", g.sessionXp, `${g.correctCount}/${g.items.length} lỗi sửa chuẩn`, g.recap);
      }
    });
  }

  // =========================================================================
  // 9. MY SAVED VAULT (SỔ TAY LƯU TRỮ CÁ NHÂN)
  // =========================================================================
  function renderVaultView() {
    const total = state.vault.length;
    const mastered = state.vault.filter((i) => i.mastered).length;
    const unmastered = total - mastered;

    document.getElementById("vaultTotalCount").textContent = total;
    document.getElementById("vaultUnmasteredCount").textContent = unmastered;
    document.getElementById("vaultMasteredCount").textContent = mastered;

    const reviewBtn = document.getElementById("startVaultReviewBtn");
    if (reviewBtn) {
      reviewBtn.querySelector("span").textContent =
        unmastered > 0 ? `Ôn tập nhanh (${unmastered} thẻ chưa thuộc)` : "Ôn tập nhanh (Flashcard)";
    }

    const q = ui.vaultSearch.trim().toLowerCase();
    const filtered = state.vault.filter((item) => {
      if (ui.vaultFilter === "unmastered" && item.mastered) return false;
      if (ui.vaultFilter === "mastered" && !item.mastered) return false;
      if (["Từ vựng", "Câu nói", "Idiom"].includes(ui.vaultFilter) && item.category !== ui.vaultFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.english} ${item.meaning} ${item.example} ${item.category}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    const grid = document.getElementById("vaultListGrid");
    if (!grid) return;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="vault-empty-state">
          <div class="vault-empty-icon">
            ${createBookmarkIconSvg()}
          </div>
          <h3>${total === 0 ? "Sổ tay cá nhân của bạn đang trống" : "Không tìm thấy mục nào khớp bộ lọc"}</h3>
          <p>
            ${
              total === 0
                ? "Bấm biểu tượng ngôi sao ★ ở bất kỳ từ vựng, câu nói hay màn hình đáp án 6 trò chơi nào để lưu nhanh, hoặc tự thêm mục mới bạn bắt gặp bên ngoài."
                : "Thử xóa từ khóa tìm kiếm hoặc chuyển sang bộ lọc 'Tất cả'."
            }
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyAddVaultBtn">+ Thêm từ/câu mới ngay</button>
        </div>
      `;
      document.getElementById("emptyAddVaultBtn")?.addEventListener("click", () => openVaultModal());
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const catCls = item.category === "Từ vựng" ? "vocab" : item.category === "Idiom" ? "idiom" : "phrase";
        const isLong = item.english.length > 34;

        return `
          <article class="vault-item-card ${item.mastered ? "is-mastered" : ""}">
            <div style="display:flex; flex-direction:column; gap:9px;">
              <div class="fc-top">
                <span class="vault-cat-badge ${catCls}">${escapeHtml(item.category)}</span>
                <div class="fc-actions">
                  <button type="button" class="speaker-btn" data-action="speak" data-speak-text="${escapeHtml(item.english)}" title="Nghe phát âm" aria-label="Nghe ${escapeHtml(item.english)}">
                    ${createSpeakerIconSvg()}
                  </button>
                  <button type="button" class="master-btn ${item.mastered ? "mastered" : ""}" data-vault-master="${item.id}" title="${item.mastered ? "Đã thuộc" : "Đánh dấu Đã thuộc"}">
                    ${createCheckIconSvg()}
                  </button>
                </div>
              </div>

              <div class="vault-item-en ${isLong ? "long-sentence" : ""}">${escapeHtml(item.english)}</div>

              ${item.meaning ? `<div class="vault-item-meaning">${escapeHtml(item.meaning)}</div>` : ""}
              ${
                item.example
                  ? `<div class="vault-item-example">“${escapeHtml(item.example)}”</div>`
                  : ""
              }
            </div>

            <div class="vault-item-footer">
              <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">
                ${item.mastered ? "✓ Đã thuộc" : "● Chưa thuộc"}
              </span>
              <div class="vault-card-btns">
                ${
                  item.example
                    ? `<button type="button" class="btn btn-ghost btn-xs" data-action="speak" data-speak-text="${escapeHtml(item.example)}" title="Nghe ví dụ">🔊 Ví dụ</button>`
                    : ""
                }
                <button type="button" class="btn btn-ghost btn-xs" data-vault-edit="${item.id}">Sửa</button>
                <button type="button" class="btn btn-ghost btn-xs" style="color:var(--danger);" data-vault-delete="${item.id}">Xóa</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ---- Add / Edit Vault Modal ----
  function openVaultModal(editItem = null) {
    const modal = document.getElementById("vaultModal");
    document.getElementById("vaultModalTitle").textContent = editItem
      ? "Chỉnh sửa mục trong Sổ tay"
      : "Thêm từ / câu mới vào Sổ tay";
    document.getElementById("saveVaultSubmitBtn").textContent = editItem ? "Cập nhật thay đổi" : "Lưu vào Sổ tay";

    document.getElementById("vaultEditId").value = editItem ? editItem.id : "";
    document.getElementById("vaultEnglishInput").value = editItem ? editItem.english : "";
    document.getElementById("vaultMeaningInput").value = editItem ? editItem.meaning || "" : "";
    document.getElementById("vaultExampleInput").value = editItem ? editItem.example || "" : "";

    const catValue = editItem ? editItem.category : "Từ vựng";
    document.querySelectorAll('input[name="vaultCategory"]').forEach((r) => {
      r.checked = r.value === catValue;
    });

    modal.classList.remove("hidden");
    setTimeout(() => document.getElementById("vaultEnglishInput").focus(), 40);
  }

  function closeVaultModal() {
    document.getElementById("vaultModal").classList.add("hidden");
  }

  function handleVaultFormSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById("vaultEditId").value.trim();
    const english = document.getElementById("vaultEnglishInput").value.trim();
    const meaning = document.getElementById("vaultMeaningInput").value.trim();
    const example = document.getElementById("vaultExampleInput").value.trim();
    const catEl = document.querySelector('input[name="vaultCategory"]:checked');
    const category = catEl ? catEl.value : "Từ vựng";

    if (!english) {
      showToast("Vui lòng nhập từ, câu hoặc idiom tiếng Anh!", "amber");
      return;
    }

    const norm = normalizeKey(english);
    if (editId) {
      const target = state.vault.find((i) => i.id === editId);
      if (target) {
        const dup = state.vault.find((i) => i.id !== editId && normalizeKey(i.english) === norm);
        if (dup) {
          showToast("Mục tiếng Anh này đã tồn tại trong Sổ tay rồi!", "amber");
          return;
        }
        target.english = english;
        target.category = category;
        target.meaning = meaning;
        target.example = example;
        saveState();
        updateVaultBadges();
        renderVaultView();
        closeVaultModal();
        showToast("✓ Đã cập nhật mục trong Sổ tay!", "success");
      }
    } else {
      if (isSavedInVault(english)) {
        showToast("Mục này đã có sẵn trong Sổ tay (tự động chống trùng lặp)!", "amber");
        return;
      }
      state.vault.unshift({
        id: "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        english,
        category,
        meaning,
        example,
        mastered: false,
        createdAt: new Date().toISOString()
      });
      saveState();
      playTone("save");
      updateVaultBadges();
      renderVaultView();
      closeVaultModal();
      showToast("★ Đã thêm vào Sổ tay cá nhân!", "success");
    }
  }

  // ---- Export & Import JSON ----
  function exportVaultJson() {
    const payload = {
      app: "ElevaC1 Saved Vault",
      exportedAt: new Date().toISOString(),
      count: state.vault.length,
      vault: state.vault
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `elevac1-vault-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`✓ Đã xuất ${state.vault.length} mục Sổ tay ra file JSON!`, "success");
  }

  function importVaultJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const incoming = Array.isArray(parsed) ? parsed : Array.isArray(parsed.vault) ? parsed.vault : null;
        if (!incoming) {
          showToast("File JSON không đúng định dạng Sổ tay ElevaC1.", "amber");
          return;
        }
        let added = 0;
        for (const raw of incoming) {
          if (!raw || !raw.english || typeof raw.english !== "string") continue;
          const cleanEn = raw.english.trim();
          if (!cleanEn || isSavedInVault(cleanEn)) continue;
          state.vault.push({
            id: raw.id || "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
            english: cleanEn,
            category: ["Từ vựng", "Câu nói", "Idiom"].includes(raw.category) ? raw.category : "Câu nói",
            meaning: String(raw.meaning || "").trim(),
            example: String(raw.example || "").trim(),
            mastered: Boolean(raw.mastered),
            createdAt: raw.createdAt || new Date().toISOString()
          });
          added++;
        }
        saveState();
        updateVaultBadges();
        renderVaultView();
        showToast(
          added > 0
            ? `✓ Đã nhập thành công ${added} mục mới vào Sổ tay!`
            : "Tất cả các mục trong file đã tồn tại trong Sổ tay.",
          "success"
        );
      } catch {
        showToast("Không thể đọc file JSON. Vui lòng kiểm tra lại file sao lưu!", "amber");
      }
    };
    reader.readAsText(file);
  }

  // ---- Vault Quick Review Mode (2-Minute Random Flashcards) ----
  function startVaultReviewMode() {
    const unmastered = state.vault.filter((i) => !i.mastered);
    if (!state.vault.length) {
      showToast("Hãy lưu ít nhất 1 mục vào Sổ tay trước khi bắt đầu Ôn tập nhanh!", "amber");
      return;
    }
    const deck = shuffleArray(unmastered.length ? unmastered : state.vault);
    if (!unmastered.length) {
      showToast("Bạn đã thuộc toàn bộ Sổ tay — đang mở chế độ ôn củng cố tất cả thẻ!", "success");
    }

    ui.reviewSession = {
      deck,
      index: 0,
      flipped: false,
      masteredThisRun: 0,
      secondsLeft: 120
    };

    document.getElementById("reviewModal").classList.remove("hidden");
    clearReviewTimer();
    updateReviewTimerDisplay();
    ui.reviewTimerId = setInterval(() => {
      if (!ui.reviewSession) {
        clearReviewTimer();
        return;
      }
      ui.reviewSession.secondsLeft--;
      updateReviewTimerDisplay();
      if (ui.reviewSession.secondsLeft <= 0) {
        clearReviewTimer();
        renderReviewComplete(true);
      }
    }, 1000);

    renderReviewCard();
  }

  function clearReviewTimer() {
    if (ui.reviewTimerId) {
      clearInterval(ui.reviewTimerId);
      ui.reviewTimerId = null;
    }
  }

  function closeReviewModal() {
    clearReviewTimer();
    ui.reviewSession = null;
    document.getElementById("reviewModal").classList.add("hidden");
    renderVaultView();
  }

  function updateReviewTimerDisplay() {
    const pill = document.getElementById("reviewTimerPill");
    if (!pill || !ui.reviewSession) return;
    const sec = Math.max(0, ui.reviewSession.secondsLeft);
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    pill.textContent = `${m}:${s}`;
    pill.classList.toggle("urgent", sec <= 15);
  }

  function renderReviewCard() {
    const rs = ui.reviewSession;
    if (!rs) return;
    const item = rs.deck[rs.index];
    document.getElementById("reviewCounterPill").textContent = `${rs.index + 1} / ${rs.deck.length}`;

    const stage = document.getElementById("reviewStage");
    const catCls = item.category === "Từ vựng" ? "vocab" : item.category === "Idiom" ? "idiom" : "phrase";

    stage.innerHTML = `
      <div class="review-card-scene">
        <div class="review-card-inner ${rs.flipped ? "is-flipped" : ""}" id="reviewCardFlip">
          <div class="review-face review-front">
            <span class="vault-cat-badge ${catCls}">${escapeHtml(item.category)}</span>
            <div style="font-size:${item.english.length > 36 ? "1.22rem" : "1.65rem"}; font-weight:800; line-height:1.38;" class="${item.english.length > 36 ? "serif-text" : ""}">
              ${escapeHtml(item.english)}
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="speak" data-speak-text="${escapeHtml(item.english)}">
              🔊 Nghe phát âm
            </button>
            <span class="flip-hint">Chạm vào thẻ (hoặc phím Space) để lật xem nghĩa & ví dụ</span>
          </div>

          <div class="review-face review-back">
            <span class="vault-cat-badge ${catCls}">${escapeHtml(item.category)}</span>
            <div style="font-size:1.14rem; font-weight:800; color:var(--text);">
              ${escapeHtml(item.meaning || "(Chưa ghi nghĩa tiếng Việt)")}
            </div>
            ${
              item.example
                ? `<div class="serif-text" style="font-size:0.94rem; color:var(--text-secondary); max-width:480px;">“${escapeHtml(item.example)}”</div>
                   <button type="button" class="btn btn-soft btn-xs" data-action="speak" data-speak-text="${escapeHtml(item.example)}">🔊 Nghe câu ví dụ</button>`
                : ""
            }
          </div>
        </div>
      </div>

      <div class="review-actions">
        <button type="button" class="btn btn-ghost" id="reviewStillLearningBtn">↻ Chưa nhớ · Ôn lại sau</button>
        <button type="button" class="btn btn-success" id="reviewMasteredBtn">✓ Đã thuộc rồi! (+10 XP)</button>
      </div>
    `;

    document.getElementById("reviewCardFlip")?.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      rs.flipped = !rs.flipped;
      e.currentTarget.classList.toggle("is-flipped", rs.flipped);
    });

    document.getElementById("reviewStillLearningBtn")?.addEventListener("click", () => {
      recordSrsReview(item.id, false);
      advanceReviewCard(false);
    });

    document.getElementById("reviewMasteredBtn")?.addEventListener("click", () => {
      const target = state.vault.find((v) => v.id === item.id);
      if (target && !target.mastered) {
        target.mastered = true;
        saveState();
      }
      recordSrsReview(item.id, true);
      rs.masteredThisRun++;
      addXP(10);
      playTone("correct");
      advanceReviewCard(true);
    });
  }

  function advanceReviewCard() {
    const rs = ui.reviewSession;
    if (!rs) return;
    if (rs.index + 1 < rs.deck.length) {
      rs.index++;
      rs.flipped = false;
      renderReviewCard();
    } else {
      clearReviewTimer();
      renderReviewComplete(false);
    }
  }

  function renderReviewComplete(timeUp) {
    const rs = ui.reviewSession;
    playTone("win");
    launchConfetti(36);
    const stage = document.getElementById("reviewStage");
    stage.innerHTML = `
      <div class="summary-screen" style="padding:18px 6px;">
        <div class="summary-trophy">✨</div>
        <h3 style="font-size:1.35rem; font-weight:800; margin-bottom:6px;">
          ${timeUp ? "Hết 2 phút ôn tập siêu tốc!" : "Hoàn thành phiên Ôn tập Sổ tay!"}
        </h3>
        <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:18px;">
          Bạn vừa đánh dấu thuộc thêm <strong>${rs.masteredThisRun}</strong> mục và tích lũy <strong>+${rs.masteredThisRun * 10} XP</strong>.
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-amber" id="reviewAgainBtn">Ôn thêm lượt mới</button>
          <button type="button" class="btn btn-primary" id="reviewFinishBtn">Quay về Sổ tay</button>
        </div>
      </div>
    `;
    document.getElementById("reviewAgainBtn")?.addEventListener("click", () => startVaultReviewMode());
    document.getElementById("reviewFinishBtn")?.addEventListener("click", () => closeReviewModal());
  }

  // =========================================================================
  // 10. 30+ DAY PACK SWITCHER, SRS MODE & JSON PACK IMPORT/EXPORT
  // =========================================================================
  function activateSource(sourceObj, toastMsg) {
    state.activeSource = sourceObj;
    state.manualDayIndex = sourceObj.type === "builtin" ? sourceObj.index : null;
    ui.cachedSrsPack = null;
    ui.allVocabFlipped = false;
    saveState();
    renderDashboard();
    if (ui.activeView === "games") {
      closeGameStage(true);
    }
    if (toastMsg) showToast(toastMsg, "success");
  }

  function toggleSrsSmartMode() {
    if (state.activeSource && state.activeSource.type === "srs") {
      activateSource({ type: "auto" }, "Đã quay lại bộ bài học tự động theo ngày hôm nay!");
    } else {
      activateSource(
        { type: "srs", seed: 0 },
        "🧠 Đã bật Trộn ôn thông minh (SRS) từ kho 30+ ngày & Sổ tay!"
      );
    }
  }

  function reshuffleSrsMix() {
    const prevSeed = (state.activeSource && state.activeSource.seed) || 0;
    activateSource(
      { type: "srs", seed: prevSeed + 1 },
      "🔀 Đã trộn bộ câu từ & trò chơi SRS hoàn toàn mới!"
    );
  }

  function openDayModal(initialTab = null) {
    if (initialTab) ui.dayModalTab = initialTab;
    ui.dayModalSearch = "";
    const searchInput = document.getElementById("daySearchInput");
    if (searchInput) searchInput.value = "";
    renderDayModalContent();
    document.getElementById("dayModal").classList.remove("hidden");
  }

  function closeDayModal() {
    document.getElementById("dayModal").classList.add("hidden");
  }

  function renderDayModalContent() {
    const customCountEl = document.getElementById("customDaysTabCount");
    if (customCountEl) customCountEl.textContent = (state.customDays || []).length;

    document.querySelectorAll("[data-day-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.dayTab === ui.dayModalTab);
    });

    const searchWrap = document.getElementById("daySearchWrap");
    if (searchWrap) searchWrap.classList.toggle("hidden", ui.dayModalTab === "srs");

    const list = document.getElementById("dayPickerList");
    const src = state.activeSource || { type: "auto" };
    const autoIdx = getAutoDayIndex();
    const q = ui.dayModalSearch.trim().toLowerCase();

    if (ui.dayModalTab === "builtin") {
      const filtered = DAYS.map((d, idx) => ({ d, idx })).filter(({ d }) => {
        if (!q) return true;
        return `ngày ${d.day} day ${d.day} ${d.themeVi} ${d.themeEn}`.toLowerCase().includes(q);
      });

      if (!filtered.length) {
        list.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:24px;">Không tìm thấy chủ đề phù hợp với “${escapeHtml(ui.dayModalSearch)}”.</p>`;
        return;
      }

      list.innerHTML = filtered
        .map(({ d, idx }) => {
          const mCount = d.vocab.filter((v) => state.masteredVocab.includes(v.id)).length;
          const isActive =
            (src.type === "builtin" && src.index === idx) || (src.type === "auto" && idx === autoIdx);
          return `
            <button type="button" class="day-option-btn ${isActive ? "active" : ""}" data-pick-day="${idx}">
              <div>
                <span class="day-option-title">Ngày ${d.day}: ${escapeHtml(d.themeVi)}</span>
                <span class="day-option-sub">${escapeHtml(d.themeEn)} · ${mCount}/${d.vocab.length} từ đã thuộc</span>
              </div>
              ${idx === autoIdx ? `<span class="day-chip">Hôm nay</span>` : ""}
            </button>
          `;
        })
        .join("");

      list.querySelectorAll("[data-pick-day]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.pickDay);
          const nextSrc = idx === autoIdx ? { type: "auto" } : { type: "builtin", index: idx };
          closeDayModal();
          activateSource(nextSrc, `Đã chuyển sang Ngày ${DAYS[idx].day}: ${DAYS[idx].themeVi}`);
        });
      });
    } else if (ui.dayModalTab === "custom") {
      const customs = (state.customDays || []).filter((d) => {
        if (!q) return true;
        return `${d.shortLabel || ""} ${d.themeVi} ${d.themeEn}`.toLowerCase().includes(q);
      });

      if (!customs.length) {
        list.innerHTML = `
          <div style="text-align:center; padding:28px 16px;">
            <p style="color:var(--text-secondary); margin-bottom:14px;">
              ${state.customDays.length === 0 ? "Bạn chưa tạo bài học AI hoặc nhập gói ngày nào." : "Không có bài AI nào khớp từ khóa tìm kiếm."}
            </p>
            <button type="button" class="btn btn-ai btn-sm" id="modalOpenAiFromEmptyBtn">✨ Tạo bộ bài mới bằng Gemini AI ngay</button>
          </div>
        `;
        document.getElementById("modalOpenAiFromEmptyBtn")?.addEventListener("click", () => {
          closeDayModal();
          openAiModal();
        });
        return;
      }

      list.innerHTML = customs
        .map((d) => {
          const mCount = (d.vocab || []).filter((v) => state.masteredVocab.includes(v.id)).length;
          const isActive = src.type === "custom" && src.id === d.id;
          return `
            <div class="day-option-row">
              <button type="button" class="day-option-btn ${isActive ? "active" : ""}" data-pick-custom="${escapeHtml(d.id)}">
                <div>
                  <span class="day-option-title">✨ ${escapeHtml(d.shortLabel || "Bài AI")}: ${escapeHtml(d.themeVi)}</span>
                  <span class="day-option-sub">${escapeHtml(d.themeEn || "")} · ${mCount}/${(d.vocab || []).length} từ đã thuộc · ${escapeHtml(d.createdDate || "")}</span>
                </div>
                <span class="day-chip ai-chip">AI</span>
              </button>
              <button type="button" class="icon-btn" style="color:var(--danger);" data-delete-custom="${escapeHtml(d.id)}" title="Xóa bộ bài này">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
              </button>
            </div>
          `;
        })
        .join("");

      list.querySelectorAll("[data-pick-custom]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.pickCustom;
          const target = state.customDays.find((c) => c.id === id);
          closeDayModal();
          if (target) {
            activateSource({ type: "custom", id }, `Đã mở bộ bài ✨ ${target.themeVi}`);
          }
        });
      });

      list.querySelectorAll("[data-delete-custom]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.deleteCustom;
          state.customDays = state.customDays.filter((c) => c.id !== id);
          if (state.activeSource && state.activeSource.type === "custom" && state.activeSource.id === id) {
            state.activeSource = { type: "auto" };
          }
          saveState();
          renderDayModalContent();
          renderDashboard();
          showToast("Đã xóa bộ bài tùy chỉnh.");
        });
      });
    } else if (ui.dayModalTab === "srs") {
      const srs = getSrsStats();
      const isSrsActive = src.type === "srs";
      list.innerHTML = `
        <div class="srs-overview-card">
          <div>
            <strong style="font-size:1rem;">🧠 Chế độ Trộn ôn thông minh (Spaced Repetition)</strong>
            <p style="font-size:0.84rem; color:var(--text-secondary); margin-top:4px;">
              Hệ thống tự động lên lịch ôn lại theo chu kỳ khoa học <strong>1 → 3 → 7 → 14 → 30 ngày</strong>, ưu tiên chọn các từ đến hạn ôn, các mục chưa thuộc trong <strong>Sổ tay cá nhân</strong> và từ mới từ toàn kho ${getAllLibraryDays().length} ngày để sinh ra bộ bài & 6 trò chơi hoàn toàn mới mỗi ngày!
            </p>
          </div>
          <div class="srs-stats-grid">
            <div class="srs-stat-pill">
              <strong>${srs.totalVocab}</strong>
              <span>Tổng từ trong kho</span>
            </div>
            <div class="srs-stat-pill">
              <strong>${srs.dueVocab + srs.dueExpr}</strong>
              <span>Mục đến hạn SRS</span>
            </div>
            <div class="srs-stat-pill">
              <strong>${srs.unmasteredVault}</strong>
              <span>Sổ tay chưa thuộc</span>
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-success btn-sm" id="modalStartSrsBtn">
              ${isSrsActive ? "✓ Đang bật Trộn ôn SRS · Xem ngay" : "🧠 Bật Trộn ôn SRS hôm nay"}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="modalReshuffleSrsBtn">🔀 Trộn ngẫu nhiên bộ đề mới</button>
          </div>
        </div>
      `;

      document.getElementById("modalStartSrsBtn")?.addEventListener("click", () => {
        closeDayModal();
        if (!isSrsActive) {
          activateSource({ type: "srs", seed: 0 }, "🧠 Đã bật chế độ Trộn ôn thông minh (SRS)!");
        }
      });
      document.getElementById("modalReshuffleSrsBtn")?.addEventListener("click", () => {
        closeDayModal();
        reshuffleSrsMix();
      });
    }
  }

  // ---- Export / Import Custom Day Packs (.json) ----
  function exportCustomDaysJson() {
    if (!state.customDays.length) {
      showToast("Bạn chưa có bộ bài AI / tùy chỉnh nào để xuất.", "amber");
      return;
    }
    const payload = {
      app: "ElevaC1 Day Packs",
      exportedAt: new Date().toISOString(),
      count: state.customDays.length,
      days: state.customDays
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `elevac1-day-packs-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`✓ Đã xuất ${state.customDays.length} bộ ngày học ra file JSON!`, "success");
  }

  function importDayPacksJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const arr = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.days)
          ? parsed.days
          : parsed && parsed.vocab
          ? [parsed]
          : null;
        if (!arr || !arr.length) {
          showToast("File JSON không đúng cấu trúc gói ngày học ElevaC1.", "amber");
          return;
        }
        let added = 0;
        let lastId = null;
        for (const raw of arr) {
          if (!raw || !Array.isArray(raw.vocab) || raw.vocab.length < 3) continue;
          const pack = normalizeCustomDayPack(raw, state.customDays.length + 1);
          state.customDays.unshift(pack);
          lastId = pack.id;
          added++;
        }
        if (added > 0) {
          saveState();
          ui.dayModalTab = "custom";
          renderDayModalContent();
          if (lastId) activateSource({ type: "custom", id: lastId });
          showToast(`✓ Đã nhập thành công ${added} bộ ngày học mới!`, "success");
        } else {
          showToast("Không tìm thấy bộ ngày học hợp lệ nào trong file.", "amber");
        }
      } catch {
        showToast("Không thể đọc file JSON gói ngày học.", "amber");
      }
    };
    reader.readAsText(file);
  }

  // =========================================================================
  // 10B. GEMINI AI DAILY PACK GENERATOR (BYOK — CLIENT-SIDE ONLY)
  // =========================================================================
  function getStoredGeminiKey() {
    try {
      return localStorage.getItem(GEMINI_KEY_STORAGE) || "";
    } catch {
      return "";
    }
  }

  function getStoredGeminiModel() {
    try {
      return localStorage.getItem(GEMINI_MODEL_STORAGE) || "gemini-2.5-flash";
    } catch {
      return "gemini-2.5-flash";
    }
  }

  function updateAiKeyUI() {
    const key = getStoredGeminiKey();
    const model = getStoredGeminiModel();
    const inp = document.getElementById("geminiKeyInput");
    const sel = document.getElementById("geminiModelSelect");
    const pill = document.getElementById("aiKeyStatusPill");
    if (inp && !inp.value && key) inp.value = key;
    if (sel) sel.value = model;
    if (pill) {
      pill.textContent = key ? "✓ Đã lưu Key cục bộ" : "Chưa cài Key";
      pill.classList.toggle("ready", Boolean(key));
    }
  }

  function openAiModal() {
    updateAiKeyUI();
    const errBox = document.getElementById("aiErrorBox");
    if (errBox) {
      errBox.classList.add("hidden");
      errBox.textContent = "";
    }
    document.getElementById("aiModal").classList.remove("hidden");
  }

  function closeAiModal() {
    if (ui.aiGenerating) return;
    document.getElementById("aiModal").classList.add("hidden");
  }

  function normalizeCustomDayPack(raw, num) {
    const uid = `ai_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const safeArr = (val) => (Array.isArray(val) ? val : []);

    const vocab = safeArr(raw.vocab).slice(0, 10).map((v, i) => ({
      id: `${uid}_v${i + 1}`,
      word: String(v.word || `term_${i + 1}`).trim(),
      ipa: String(v.ipa || "/.../").trim(),
      pos: String(v.pos || "noun").trim(),
      level: v.level === "B2" ? "B2" : "C1",
      meaning: String(v.meaning || "").trim(),
      nuance: String(v.nuance || "Từ vựng B2–C1 giàu sắc thái.").trim(),
      example: String(v.example || "").trim(),
      exampleVi: String(v.exampleVi || "").trim()
    }));

    const expressions = safeArr(raw.expressions).slice(0, 10).map((e, i) => ({
      id: `${uid}_e${i + 1}`,
      phrase: String(e.phrase || "").trim(),
      type: ["Idiom", "Phrasal Verb", "Expression"].includes(e.type) ? e.type : "Expression",
      meaning: String(e.meaning || "").trim(),
      context: String(e.context || "Giao tiếp tự nhiên B2–C1.").trim(),
      example: String(e.example || "").trim(),
      exampleVi: String(e.exampleVi || "").trim()
    }));

    const speakingReflex = safeArr(raw.speakingReflex).slice(0, 6).map((s, i) => {
      const lvl = [1, 2, 3].includes(Number(s.level)) ? Number(s.level) : i < 2 ? 1 : i < 4 ? 2 : 3;
      return {
        id: `${uid}_s${i + 1}`,
        level: lvl,
        levelLabel: lvl === 1 ? "Ngắn" : lvl === 2 ? "Trung bình" : "Dài",
        vi: String(s.vi || "").trim(),
        en: String(s.en || "").trim(),
        altEn: String(s.altEn || "").trim(),
        keywords: safeArr(s.keywords).map((k) => String(k)),
        note: String(s.note || "Diễn đạt tự nhiên chuẩn C1.").trim()
      };
    });

    const upgrader = safeArr(raw.upgrader).slice(0, 5).map((u, i) => {
      const opts = safeArr(u.options).map((o) => String(o));
      while (opts.length < 4) opts.push("alternative");
      const ci = Math.max(0, Math.min(opts.length - 1, Number(u.correctIndex) || 0));
      const c1Phrase = String(u.c1Phrase || opts[ci]).trim();
      const before = String(u.sentenceBefore || "");
      const after = String(u.sentenceAfter || "");
      return {
        id: `${uid}_u${i + 1}`,
        sentenceBefore: before,
        weakPhrase: String(u.weakPhrase || "").trim(),
        sentenceAfter: after,
        options: opts.slice(0, 4),
        correctIndex: ci,
        c1Phrase,
        upgradedSentence: String(u.upgradedSentence || `${before}${c1Phrase}${after}`).trim(),
        explanation: String(u.explanation || "Cách diễn đạt C1 tự nhiên và trang trọng hơn.").trim()
      };
    });

    const collocations = safeArr(raw.collocations).slice(0, 6).map((c, i) => {
      const left = String(c.left || "").trim();
      const right = String(c.right || "").trim();
      return {
        id: `${uid}_c${i + 1}`,
        left,
        right,
        full: String(c.full || `${left} ${right}`).trim(),
        meaning: String(c.meaning || "").trim(),
        example: String(c.example || "").trim()
      };
    });

    const rawCloze = safeArr(raw.cloze);
    const clozeMap = {};
    for (const cl of rawCloze) {
      if (cl && cl.answer) clozeMap[normalizeKey(cl.answer)] = cl;
    }
    const cloze = vocab.map((v, i) => {
      const matched = clozeMap[normalizeKey(v.word)] || rawCloze[i];
      if (matched && matched.before !== undefined && matched.after !== undefined) {
        return {
          id: `${uid}_cl${i + 1}`,
          answer: v.word,
          context: String(matched.context || "Ngữ cảnh thực tế").trim(),
          before: String(matched.before),
          after: String(matched.after),
          explanation: String(matched.explanation || v.meaning).trim()
        };
      }
      return makeClozeForVocabItem(v, {});
    });

    const scramble = safeArr(raw.scramble).slice(0, 5).map((sc, i) => {
      const chunks = safeArr(sc.chunks).map((ch) => String(ch).trim()).filter(Boolean);
      const sentence = String(sc.sentence || chunks.join(" ")).trim();
      const finalChunks = chunks.length >= 3 ? chunks : sentence.split(/\s+/);
      return {
        id: `${uid}_sc${i + 1}`,
        sentence: finalChunks.join(" "),
        chunks: finalChunks,
        meaning: String(sc.meaning || "").trim(),
        context: String(sc.context || "Câu hay trong ngày").trim()
      };
    });

    const spotMistake = safeArr(raw.spotMistake).slice(0, 5).map((m, i) => {
      const segments = safeArr(m.segments).map((seg) => String(seg)).filter(Boolean);
      const errIdx = Math.max(0, Math.min(Math.max(0, segments.length - 1), Number(m.errorIndex) || 0));
      const opts = safeArr(m.options).map((o) => String(o));
      const correctOption = String(m.correctOption || opts[0] || "").trim();
      if (!opts.includes(correctOption) && correctOption) opts.unshift(correctOption);
      while (opts.length < 4) opts.push("other");
      return {
        id: `${uid}_m${i + 1}`,
        category: String(m.category || "Ngữ pháp B2").trim(),
        segments: segments.length ? segments : ["Check", "this", "sentence."],
        errorIndex: errIdx,
        wrongText: String(m.wrongText || segments[errIdx] || ""),
        options: opts.slice(0, 4),
        correctOption,
        correctedSentence: String(m.correctedSentence || "").trim(),
        explanation: String(m.explanation || "").trim()
      };
    });

    const fallbackDay = DAYS[0];
    return {
      id: uid,
      day: `AI-${num}`,
      isCustom: true,
      shortLabel: `Ngày AI #${num}`,
      createdDate: getTodayKey(),
      themeVi: String(raw.themeVi || `Chủ đề AI #${num}`).trim(),
      themeEn: String(raw.themeEn || "AI Generated B2 → C1 Pack").trim(),
      quote: {
        en: String(raw.quote?.en || fallbackDay.quote.en).trim(),
        author: String(raw.quote?.author || "Wisdom").trim(),
        vi: String(raw.quote?.vi || "").trim()
      },
      vocab: vocab.length ? vocab : fallbackDay.vocab,
      expressions: expressions.length ? expressions : fallbackDay.expressions,
      speakingReflex: speakingReflex.length ? speakingReflex : fallbackDay.speakingReflex,
      upgrader: upgrader.length ? upgrader : fallbackDay.upgrader,
      collocations: collocations.length ? collocations : fallbackDay.collocations,
      cloze: cloze.length ? cloze : fallbackDay.cloze,
      scramble: scramble.length ? scramble : fallbackDay.scramble,
      spotMistake: spotMistake.length ? spotMistake : fallbackDay.spotMistake
    };
  }

  async function generateAiDayPack() {
    const keyInput = document.getElementById("geminiKeyInput");
    const modelSelect = document.getElementById("geminiModelSelect");
    const customTopicInp = document.getElementById("aiCustomTopicInput");
    const avoidDup = document.getElementById("aiAvoidDuplicatesChk")?.checked;
    const errBox = document.getElementById("aiErrorBox");
    const loadingBox = document.getElementById("aiLoadingBox");
    const genBtn = document.getElementById("generateAiDayBtn");

    const apiKey = (keyInput?.value || getStoredGeminiKey()).trim();
    const model = modelSelect?.value || getStoredGeminiModel();

    if (!apiKey) {
      errBox.textContent = "⚠️ Vui lòng dán Gemini API Key cá nhân (miễn phí từ Google AI Studio) vào ô bước 1 trước khi tạo bài.";
      errBox.classList.remove("hidden");
      keyInput?.focus();
      return;
    }

    // Persist key & model locally
    try {
      localStorage.setItem(GEMINI_KEY_STORAGE, apiKey);
      localStorage.setItem(GEMINI_MODEL_STORAGE, model);
    } catch {
      // ignore
    }
    updateAiKeyUI();

    const topic = (customTopicInp?.value || "").trim() || ui.aiSelectedTopic;
    let avoidListText = "";
    if (avoidDup) {
      const existingWords = [];
      for (const d of getAllLibraryDays()) {
        for (const v of d.vocab || []) existingWords.push(v.word);
      }
      for (const it of state.vault || []) existingWords.push(it.english);
      const sample = shuffleArray([...new Set(existingWords)]).slice(0, 80);
      avoidListText = `\nAvoid reusing any of these words already in the learner's library: ${sample.join(", ")}.`;
    }

    const prompt = `You are a senior C1 English curriculum designer creating a fresh daily 15-minute self-study lesson for a Vietnamese learner upgrading from B2 to C1.
Topic requested: "${topic}".${avoidListText}

Return ONLY a valid JSON object (no markdown fences) matching this exact schema:
{
  "themeVi": "Vietnamese theme title",
  "themeEn": "English theme title",
  "quote": { "en": "Inspiring real English quote", "author": "Author name", "vi": "Natural Vietnamese translation" },
  "vocab": [
    // Exactly 10 high-value B2-C1 vocabulary words (unique, authentic, with accurate IPA)
    { "word": "string", "ipa": "/.../", "pos": "noun|verb|adj|adv", "level": "B2|C1", "meaning": "Vietnamese meaning", "nuance": "Short Vietnamese usage tip", "example": "Natural C1 sentence containing the word", "exampleVi": "Vietnamese translation" }
  ],
  "expressions": [
    // Exactly 10 natural idioms, phrasal verbs, or daily expressions
    { "phrase": "string", "type": "Idiom|Phrasal Verb|Expression", "meaning": "Vietnamese meaning", "context": "Vietnamese usage context", "example": "Natural sentence", "exampleVi": "Vietnamese translation" }
  ],
  "speakingReflex": [
    // Exactly 6 prompts: 2 with level 1 (short), 2 with level 2 (medium), 2 with level 3 (complex B2-C1)
    { "level": 1, "vi": "Vietnamese sentence to translate aloud", "en": "Most natural B2-C1 English model sentence", "altEn": "Alternative natural English phrasing", "keywords": ["key1", "key2"], "note": "Short Vietnamese C1 tip" }
  ],
  "upgrader": [
    // Exactly 5 B2->C1 upgrade questions
    { "sentenceBefore": "Text before weak phrase (keep trailing space if needed) ", "weakPhrase": "basic phrase", "sentenceAfter": " text after.", "options": ["opt0", "opt1", "opt2", "opt3"], "correctIndex": 0, "c1Phrase": "exact winning option", "upgradedSentence": "Full upgraded sentence", "explanation": "Short Vietnamese explanation" }
  ],
  "collocations": [
    // Exactly 6 native collocations/idioms split into left + right halves
    { "left": "verb/first half", "right": "noun/second half", "full": "left right", "meaning": "Vietnamese meaning", "example": "Natural example sentence" }
  ],
  "cloze": [
    // Exactly 10 contextual fill-in-the-blank items — ONE for EACH exact word in vocab[0..9] (exact base spelling in answer!)
    { "answer": "exact word from vocab", "context": "Short Vietnamese context label", "before": "Sentence text before blank (include trailing space) ", "after": " text after blank.", "explanation": "Short Vietnamese explanation" }
  ],
  "scramble": [
    // Exactly 5 natural B2-C1 sentences split into 5-6 meaningful phrase chunks
    { "sentence": "Full English sentence.", "chunks": ["Chunk 1", "Chunk 2", "Chunk 3", "Chunk 4", "Chunk 5."], "meaning": "Vietnamese meaning", "context": "Short Vietnamese context" }
  ],
  "spotMistake": [
    // Exactly 5 subtle B2 grammar/preposition/collocation mistakes
    { "category": "Vietnamese error category", "segments": ["Word", "by", "word", "wrong segment", "rest."], "errorIndex": 3, "wrongText": "wrong segment", "options": ["correct fix", "distractor1", "distractor2", "distractor3"], "correctOption": "correct fix", "correctedSentence": "Full corrected English sentence.", "explanation": "Short Vietnamese grammar explanation" }
  ]
}`;

    ui.aiGenerating = true;
    errBox.classList.add("hidden");
    loadingBox.classList.remove("hidden");
    if (genBtn) {
      genBtn.disabled = true;
      genBtn.textContent = "Đang tạo bài học mới...";
    }

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.75,
            responseMimeType: "application/json"
          }
        })
      });

      const data = await res.json();
      if (!res.ok) {
        const apiMsg = data?.error?.message || `HTTP ${res.status}`;
        throw new Error(apiMsg);
      }

      const textOut = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!textOut) throw new Error("Gemini không trả về nội dung JSON hợp lệ.");

      const cleanedJson = textOut.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
      const parsed = JSON.parse(cleanedJson);
      const newPack = normalizeCustomDayPack(parsed, (state.customDays || []).length + 1);

      state.customDays.unshift(newPack);
      saveState();

      ui.aiGenerating = false;
      loadingBox.classList.add("hidden");
      if (genBtn) {
        genBtn.disabled = false;
        genBtn.textContent = "✨ Tạo trọn bộ bài học mới ngay";
      }

      closeAiModal();
      activateSource(
        { type: "custom", id: newPack.id },
        `✨ Đã tạo xong ${newPack.shortLabel}: ${newPack.themeVi}!`
      );
      playTone("win");
      launchConfetti(48);
    } catch (err) {
      ui.aiGenerating = false;
      loadingBox.classList.add("hidden");
      if (genBtn) {
        genBtn.disabled = false;
        genBtn.textContent = "✨ Tạo trọn bộ bài học mới ngay";
      }
      errBox.innerHTML = `<strong>⚠️ Không thể tạo bài học lúc này:</strong> ${escapeHtml(err.message || "Lỗi kết nối")}.<br/>Hãy kiểm tra lại Gemini API Key, kết nối mạng hoặc thử chọn model <code>gemini-2.5-flash-lite</code>.`;
      errBox.classList.remove("hidden");
    }
  }

  // =========================================================================
  // 11. SETTINGS (ACCENT, SOUND, THEME) & GLOBAL EVENT DELEGATION
  // =========================================================================
  function applySettingsToUI() {
    document.documentElement.setAttribute("data-theme", state.settings.theme);
    const isDark = state.settings.theme === "dark";
    document.getElementById("themeMoonIcon").classList.toggle("hidden", isDark);
    document.getElementById("themeSunIcon").classList.toggle("hidden", !isDark);

    document.getElementById("soundOnIcon").classList.toggle("hidden", !state.settings.soundFx);
    document.getElementById("soundOffIcon").classList.toggle("hidden", state.settings.soundFx);

    document.getElementById("accentUsBtn").classList.toggle("active", state.settings.accent === "en-US");
    document.getElementById("accentUkBtn").classList.toggle("active", state.settings.accent === "en-GB");
  }

  function bindEvents() {
    // Brand home click
    document.getElementById("brandHomeBtn")?.addEventListener("click", () => switchView("dashboard"));

    // Main & Mobile Navigation
    document.querySelectorAll(".nav-pill, .mobile-nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Accent Switcher (US / UK)
    document.querySelectorAll(".accent-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.accent = btn.dataset.accent;
        saveState();
        applySettingsToUI();
        showToast(`Đã chuyển giọng đọc sang ${state.settings.accent === "en-GB" ? "Anh-Anh (UK)" : "Anh-Mỹ (US)"}`);
        if (ui.activeGame && ui.activeGame.id === "speaking" && !ui.isRecording) {
          renderSpeakingQuestion();
        }
      });
    });

    // Sound FX Toggle
    document.getElementById("soundToggleBtn")?.addEventListener("click", () => {
      state.settings.soundFx = !state.settings.soundFx;
      saveState();
      applySettingsToUI();
      if (state.settings.soundFx) playTone("save");
      showToast(state.settings.soundFx ? "Đã bật hiệu ứng âm thanh" : "Đã tắt hiệu ứng âm thanh");
    });

    // Theme Toggle
    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      saveState();
      applySettingsToUI();
    });

    // Daily Quote TTS
    document.getElementById("speakQuoteBtn")?.addEventListener("click", (e) => {
      speakText(getActiveDay().quote.en, e.currentTarget);
    });

    // Day Switcher, SRS Smart Mix & AI Studio buttons
    document.getElementById("changeDayBtn")?.addEventListener("click", () => openDayModal("builtin"));
    document.getElementById("hubChangeDayBtn")?.addEventListener("click", () => openDayModal("builtin"));
    document.getElementById("closeDayModalBtn")?.addEventListener("click", closeDayModal);
    document.getElementById("toggleSrsMixBtn")?.addEventListener("click", toggleSrsSmartMode);
    document.getElementById("reshuffleSrsBtn")?.addEventListener("click", reshuffleSrsMix);
    document.getElementById("resetTodayAutoBtn")?.addEventListener("click", () => {
      closeDayModal();
      activateSource({ type: "auto" }, "Đã quay về bộ bài học tự động theo ngày hôm nay!");
    });

    document.querySelectorAll("[data-day-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        ui.dayModalTab = tab.dataset.dayTab;
        renderDayModalContent();
      });
    });

    document.getElementById("daySearchInput")?.addEventListener("input", (e) => {
      ui.dayModalSearch = e.target.value;
      renderDayModalContent();
    });

    document.getElementById("exportCustomDaysBtn")?.addEventListener("click", exportCustomDaysJson);
    document.getElementById("importDayPackBtn")?.addEventListener("click", () => {
      document.getElementById("importDayPackFile")?.click();
    });
    document.getElementById("importDayPackFile")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importDayPacksJson(file);
      e.target.value = "";
    });

    // AI Studio Modal Controls
    document.getElementById("openAiModalBtn")?.addEventListener("click", openAiModal);
    document.getElementById("heroAiGenBtn")?.addEventListener("click", openAiModal);
    document.getElementById("closeAiModalBtn")?.addEventListener("click", closeAiModal);
    document.getElementById("cancelAiModalBtn")?.addEventListener("click", closeAiModal);

    document.getElementById("toggleKeyVisibilityBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("geminiKeyInput");
      if (inp) inp.type = inp.type === "password" ? "text" : "password";
    });

    document.getElementById("saveGeminiKeyBtn")?.addEventListener("click", () => {
      const keyVal = (document.getElementById("geminiKeyInput")?.value || "").trim();
      const modelVal = document.getElementById("geminiModelSelect")?.value || "gemini-2.5-flash";
      try {
        if (keyVal) localStorage.setItem(GEMINI_KEY_STORAGE, keyVal);
        else localStorage.removeItem(GEMINI_KEY_STORAGE);
        localStorage.setItem(GEMINI_MODEL_STORAGE, modelVal);
      } catch {
        // ignore
      }
      updateAiKeyUI();
      showToast(keyVal ? "✓ Đã lưu Gemini API Key cục bộ trên trình duyệt!" : "Đã xóa Gemini API Key khỏi trình duyệt.", "success");
    });

    document.querySelectorAll("[data-ai-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.aiSelectedTopic = btn.dataset.aiTopic;
        document.querySelectorAll("[data-ai-topic]").forEach((b) => b.classList.toggle("active", b === btn));
        const customInp = document.getElementById("aiCustomTopicInput");
        if (customInp) customInp.value = "";
      });
    });

    document.getElementById("generateAiDayBtn")?.addEventListener("click", generateAiDayPack);

    // Quick Dashboard buttons
    document.getElementById("openAllGamesBtn")?.addEventListener("click", () => switchView("games"));
    document.getElementById("practiceTodayClozeBtn")?.addEventListener("click", () => openGame("cloze"));
    document.getElementById("practiceTodayScrambleBtn")?.addEventListener("click", () => openGame("scramble"));
    document.getElementById("exitGameBtn")?.addEventListener("click", () => closeGameStage(true));

    // Digest Tabs (Vocab vs Expressions)
    document.querySelectorAll(".digest-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        ui.digestTab = tab.dataset.digest;
        document.querySelectorAll(".digest-tab").forEach((t) => {
          const act = t.dataset.digest === ui.digestTab;
          t.classList.toggle("active", act);
          t.setAttribute("aria-selected", String(act));
        });
        document.getElementById("digest-vocab-panel").classList.toggle("active", ui.digestTab === "vocab");
        document.getElementById("digest-expressions-panel").classList.toggle("active", ui.digestTab === "expressions");
      });
    });

    // Vocab Filters & Flip All
    document.querySelectorAll("[data-vfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.vocabFilter = btn.dataset.vfilter;
        document.querySelectorAll("[data-vfilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderVocabFlashcards();
      });
    });

    document.getElementById("flipAllVocabBtn")?.addEventListener("click", (e) => {
      ui.allVocabFlipped = !ui.allVocabFlipped;
      e.currentTarget.textContent = ui.allVocabFlipped ? "Úp lại tất cả thẻ" : "Lật tất cả thẻ";
      document.querySelectorAll("#vocabFlashcardGrid .flashcard").forEach((c) => {
        c.classList.toggle("is-flipped", ui.allVocabFlipped);
      });
    });

    // Expression Filters
    document.querySelectorAll("[data-efilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.exprFilter = btn.dataset.efilter;
        document.querySelectorAll("[data-efilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderDailyExpressions();
      });
    });

    // Vault Controls
    document.getElementById("openAddVaultModalBtn")?.addEventListener("click", () => openVaultModal());
    document.getElementById("closeVaultModalBtn")?.addEventListener("click", closeVaultModal);
    document.getElementById("cancelVaultModalBtn")?.addEventListener("click", closeVaultModal);
    document.getElementById("vaultForm")?.addEventListener("submit", handleVaultFormSubmit);

    document.getElementById("startVaultReviewBtn")?.addEventListener("click", startVaultReviewMode);
    document.getElementById("closeReviewModalBtn")?.addEventListener("click", closeReviewModal);

    document.getElementById("vaultSearchInput")?.addEventListener("input", (e) => {
      ui.vaultSearch = e.target.value;
      renderVaultView();
    });

    document.querySelectorAll("[data-vault-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.vaultFilter = btn.dataset.vaultFilter;
        document.querySelectorAll("[data-vault-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderVaultView();
      });
    });

    document.getElementById("exportVaultBtn")?.addEventListener("click", exportVaultJson);
    document.getElementById("importVaultBtn")?.addEventListener("click", () => {
      document.getElementById("importVaultFile")?.click();
    });
    document.getElementById("importVaultFile")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importVaultJson(file);
      e.target.value = "";
    });

    // Close modals on backdrop click or Escape
    [
      { id: "vaultModal", close: closeVaultModal },
      { id: "reviewModal", close: closeReviewModal },
      { id: "dayModal", close: closeDayModal },
      { id: "aiModal", close: closeAiModal }
    ].forEach(({ id, close }) => {
      document.getElementById(id)?.addEventListener("click", (e) => {
        if (e.target.id === id) close();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeVaultModal();
        closeReviewModal();
        closeDayModal();
        closeAiModal();
      } else if (e.code === "Space" && ui.reviewSession && !document.getElementById("reviewModal").classList.contains("hidden")) {
        const tag = document.activeElement?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "BUTTON") {
          e.preventDefault();
          const card = document.getElementById("reviewCardFlip");
          if (card) {
            ui.reviewSession.flipped = !ui.reviewSession.flipped;
            card.classList.toggle("is-flipped", ui.reviewSession.flipped);
          }
        }
      }
    });

    // Global delegated clicks (Flashcard flip, TTS, Bookmarks, Mastered toggles, Launch Game, Vault Card Actions)
    document.addEventListener("click", (e) => {
      const target = e.target;

      // 1. Launch Game
      const launchEl = target.closest("[data-launch-game]");
      if (launchEl) {
        openGame(launchEl.dataset.launchGame);
        return;
      }

      // 2. Quick Bookmark (1-click everywhere!)
      const bmBtn = target.closest('[data-action="bookmark"]');
      if (bmBtn) {
        e.stopPropagation();
        toggleVaultBookmark({
          english: bmBtn.dataset.bookmarkEn,
          category: bmBtn.dataset.bookmarkCat,
          meaning: bmBtn.dataset.bookmarkMeaning,
          example: bmBtn.dataset.bookmarkExample
        });
        return;
      }

      // 3. TTS Speak
      const speakBtn = target.closest('[data-action="speak"]');
      if (speakBtn) {
        e.stopPropagation();
        speakText(speakBtn.dataset.speakText, speakBtn);
        return;
      }

      // 4. Daily Expression TTS (also counts toward daily listening goal!)
      const speakExprBtn = target.closest('[data-action="speak-expr"]');
      if (speakExprBtn) {
        e.stopPropagation();
        speakText(speakExprBtn.dataset.speakText, speakExprBtn);
        const exprId = speakExprBtn.dataset.exprId;
        if (exprId && !state.dailyActivity.exprListened.includes(exprId)) {
          state.dailyActivity.exprListened.push(exprId);
          saveState();
          updateTopStats();
        }
        return;
      }

      // 5. Toggle Vocab Mastered
      const vocabMasterBtn = target.closest('[data-action="toggle-vocab-master"]');
      if (vocabMasterBtn) {
        e.stopPropagation();
        const id = vocabMasterBtn.dataset.id;
        const idx = state.masteredVocab.indexOf(id);
        const nowMastered = idx === -1;
        if (nowMastered) {
          state.masteredVocab.push(id);
          recordSrsReview(id, true);
          addXP(5);
          playTone("correct");
          showToast("✓ Đã đánh dấu thuộc & lên lịch ôn SRS (+5 XP)", "success");
        } else {
          state.masteredVocab.splice(idx, 1);
          recordSrsReview(id, false);
        }
        const linkedVault = state.vault.find((v) => v.id === id);
        if (linkedVault) {
          linkedVault.mastered = nowMastered;
          saveState();
        }
        updateTopStats();
        renderVocabFlashcards();
        return;
      }

      // 6. Toggle Expression Mastered
      const exprMasterBtn = target.closest('[data-action="toggle-expr-master"]');
      if (exprMasterBtn) {
        e.stopPropagation();
        const id = exprMasterBtn.dataset.id;
        const idx = state.masteredExpr.indexOf(id);
        const nowMastered = idx === -1;
        if (nowMastered) {
          state.masteredExpr.push(id);
          recordSrsReview(id, true);
          addXP(5);
          playTone("correct");
          showToast("✓ Đã đánh dấu thuộc câu nói & lên lịch SRS (+5 XP)", "success");
        } else {
          state.masteredExpr.splice(idx, 1);
          recordSrsReview(id, false);
        }
        const linkedVault = state.vault.find((v) => v.id === id);
        if (linkedVault) {
          linkedVault.mastered = nowMastered;
          saveState();
        }
        updateTopStats();
        renderDailyExpressions();
        return;
      }

      // 7. Vault Card Actions (Master / Edit / Delete)
      const vaultMasterBtn = target.closest("[data-vault-master]");
      if (vaultMasterBtn) {
        const item = state.vault.find((v) => v.id === vaultMasterBtn.dataset.vaultMaster);
        if (item) {
          item.mastered = !item.mastered;
          recordSrsReview(item.id, item.mastered);
          if (item.mastered) {
            addXP(5);
            playTone("correct");
          } else {
            saveState();
          }
          renderVaultView();
        }
        return;
      }

      const vaultEditBtn = target.closest("[data-vault-edit]");
      if (vaultEditBtn) {
        const item = state.vault.find((v) => v.id === vaultEditBtn.dataset.vaultEdit);
        if (item) openVaultModal(item);
        return;
      }

      const vaultDeleteBtn = target.closest("[data-vault-delete]");
      if (vaultDeleteBtn) {
        const id = vaultDeleteBtn.dataset.vaultDelete;
        state.vault = state.vault.filter((v) => v.id !== id);
        saveState();
        updateVaultBadges();
        renderVaultView();
        showToast("Đã xóa mục khỏi Sổ tay");
        return;
      }

      // 8. 3D Flashcard Flip
      const card = target.closest('[data-card-flip="true"]');
      if (card && !target.closest("button")) {
        card.classList.toggle("is-flipped");
      }
    });
  }

  // =========================================================================
  // 12. BOOTSTRAP
  // =========================================================================
  function init() {
    applySettingsToUI();
    updateVaultBadges();
    bindEvents();
    renderDashboard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
