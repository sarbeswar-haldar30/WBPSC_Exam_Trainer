// WBPSC Exam Trainer — Bilingual (EN / বাংলা / EN+বাং) Quiz & Flashcard Engine

const PRESETS = {
  clerkship: { name: "WBPSC Clerkship Part-I", pos: 1, neg: 0.25, mins: 25, count: 30, fullMins: 90, fullCount: 100 },
  misc: { name: "WBPSC Miscellaneous Prelims", pos: 2, neg: 0.5, mins: 35, count: 40, fullMins: 90, fullCount: 100 },
  foodsi: { name: "WBPSC Food SI Written", pos: 1, neg: 0.33, mins: 35, count: 40 },
  wbcs: { name: "WBCS Prelims Sprint", pos: 1, neg: 0.25, mins: 40, count: 50 },
  ido: { name: "WBPSC IDO Written Sprint", pos: 1, neg: 0.25, mins: 25, count: 30, fullMins: 90, fullCount: 100 }
};

const SUBJECT_BN = {
  History: "ইতিহাস ও স্বাধীনতা সংগ্রাম",
  Geography: "ভূগোল (ভারত ও পশ্চিমবঙ্গ)",
  Polity: "ভারতীয় সংবিধান ও অর্থনীতি",
  Science: "সাধারণ বিজ্ঞান ও পরিবেশ",
  WB_GK: "পশ্চিমবঙ্গ প্রকল্প ও স্ট্যাটিক জিকে",
  Arithmetic: "পাটিগণিত (শর্টকাট)",
  English: "ইংরেজি ব্যাকরণ",
  Bengali: "বাংলা ব্যাকরণ",
  Reasoning: "রিজনিং ও মানসিক দক্ষতা",
  IDO_Industry_Safety: "শিল্প, MSME, নিরাপত্তা ও দূষণ (IDO)",
  IDO_Environment: "পরিবেশ ও পুনর্নবীকরণযোগ্য শক্তি (IDO)",
  Computer: "প্রাথমিক কম্পিউটার জ্ঞান"
};

let state = {
  lang: localStorage.getItem("wbpsc_lang") || "bi", // "bi" | "bn" | "en"
  quiz: null,
  fcDeck: [],
  fcIdx: 0,
  activeExam: "clerkship",
  materialsExam: "clerkship", // "ALL" or exam id
  studyMdTopic: "ALL",
  studyMdDocId: "",
  studyMdLoading: false,
  activeChapter: "History",
  caFilter: "ALL",
  caMonth: "ALL",
  caDate: "",
  customCA: JSON.parse(localStorage.getItem("wbpsc_custom_ca") || "[]"),
  history: JSON.parse(localStorage.getItem("wbpsc_history") || "[]"),
  mastered: JSON.parse(localStorage.getItem("wbpsc_mastered") || "[]"),
  targetExams: JSON.parse(localStorage.getItem("wbpsc_target_exams") || "[]"),
  completedChapters: JSON.parse(localStorage.getItem("wbpsc_completed_chapters") || "[]")
};

// Safe mathematical notation formatter:
// - Leaves HTML tags and LaTeX ($...$ / $$...$$) untouched for MathJax 3.
// - Formats plain-text exponents (7^25, 2^10) and arrows (=>) cleanly.
function formatMath(s) {
  if (!s) return "";
  return String(s).split(/(<[^>]+>|\$\$[\s\S]*?\$\$|\$[^$]+\$)/g).map(seg => {
    if (!seg || seg.startsWith("<") || seg.startsWith("$")) return seg;
    return seg
      .replace(/([A-Za-z0-9০-৯\)\]])\^(-?\d+|[A-Za-z])/g, '$1<sup class="math-sup">$2</sup>')
      .replace(/=>/g, "⇒");
  }).join("");
}

window.typesetMath = function (el) {
  try {
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      const targets = el ? [el] : undefined;
      window.MathJax.typesetPromise(targets).catch(() => {});
    }
  } catch (e) {}
};

// Bilingual formatting helpers
function fmtText(en, bn) {
  const e = formatMath(en);
  const b = formatMath(bn);
  if (state.lang === "bn") return b || e;
  if (state.lang === "en") return e || b;
  if (!b || b === e) return e;
  return `${e}<br><span class="bn-sub">${b}</span>`;
}

function fmtInline(en, bn) {
  const e = formatMath(en);
  const b = formatMath(bn);
  if (state.lang === "bn") return b || e;
  if (state.lang === "en") return e || b;
  if (!b || b === e) return e;
  return `${e} / ${b}`;
}

function fmtSubject(sub) {
  const en = sub.replace("_", " ");
  const bn = SUBJECT_BN[sub] || en;
  if (state.lang === "bn") return bn;
  if (state.lang === "en") return en;
  return `${en} (${bn})`;
}

// Language Switcher
function applyLangButtons() {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    localStorage.setItem("wbpsc_lang", state.lang);
    applyLangButtons();
    if (state.quiz) {
      if (!document.getElementById("quiz-active").classList.contains("hidden")) renderQuestion();
      if (!document.getElementById("quiz-result").classList.contains("hidden")) renderReview("all");
    }
    renderFlashcard();
    renderExamPatterns();
    renderStudyChapters();
    renderCAFeed();
  });
});

// Navigation
function switchView(name) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(`view-${name}`).classList.add("active");
  document.getElementById(`nav-${name}`).classList.add("active");
  if (name === "home") updateDashboardStats();
  if (name === "study") {
    renderExamPatterns();
    renderStudyChapters();
    renderStudyUpdates();
    renderStudyMdLibrary();
  }
  if (name === "ca") renderCAFeed();
  if (name === "history") renderHistory();
  if (name === "smart" && window.wbpscSmartLearning) window.wbpscSmartLearning.render();
  if (name === "solved") {
    renderSolvedPapersCatalog();
    renderSolvedVerifySummary();
  }
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// Theme Toggle
const themeBtn = document.getElementById("theme-toggle");
if (localStorage.getItem("wbpsc_dark") === "1") document.body.classList.add("dark");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("wbpsc_dark", document.body.classList.contains("dark") ? "1" : "0");
});

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateDashboardStats() {
  document.getElementById("stat-tests").textContent = state.history.length;
  const avg = state.history.length
    ? Math.round(state.history.reduce((s, h) => s + h.accuracy, 0) / state.history.length)
    : 0;
  document.getElementById("stat-accuracy").textContent = `${avg}%`;
  document.getElementById("stat-cards").textContent = state.mastered.length;
  renderExamTracker();
}

const PRESET_POOLS = {
  clerkship: {
    parts: [
      { subjects: ["History", "Geography", "Polity", "Science", "WB_GK"], share: 0.40 },
      { subjects: ["Arithmetic"], share: 0.30 },
      { subjects: ["English"], share: 0.30 }
    ],
    fallbackSubjects: ["History", "Geography", "Polity", "Science", "WB_GK", "Arithmetic", "English"]
  },
  misc: {
    parts: [
      { subjects: ["History", "Geography", "Polity", "Science", "WB_GK"], share: 0.75 },
      { subjects: ["Arithmetic"], share: 0.25 }
    ],
    fallbackSubjects: ["History", "Geography", "Polity", "Science", "WB_GK", "Arithmetic"]
  },
  foodsi: {
    parts: [
      { subjects: ["History", "Geography", "Science", "WB_GK"], share: 0.50 },
      { subjects: ["Arithmetic"], share: 0.50 }
    ],
    fallbackSubjects: ["History", "Geography", "Science", "WB_GK", "Arithmetic"]
  },
  wbcs: {
    parts: [
      { subjects: ["History", "Geography", "Polity", "Science", "WB_GK", "English", "Arithmetic", "Reasoning"], share: 1 }
    ],
    fallbackSubjects: ["History", "Geography", "Polity", "Science", "WB_GK", "English", "Arithmetic", "Reasoning"]
  },
  ido: {
    parts: [
      { subjects: ["Reasoning", "Arithmetic"], share: 0.20 },
      { subjects: ["English"], share: 0.15 },
      { subjects: ["IDO_Environment"], share: 0.15 },
      { subjects: ["Science"], share: 0.15 },
      { subjects: ["IDO_Industry_Safety"], share: 0.25 },
      { subjects: ["Computer"], share: 0.10 }
    ],
    fallbackSubjects: ["Reasoning", "Arithmetic", "IDO_Industry_Safety", "IDO_Environment", "Computer", "Science", "English"]
  }
};

function buildPresetQuestions(examId, count) {
  const bank = window.WBPSC_DATA?.questions || [];
  const config = PRESET_POOLS[examId];
  if (!config) return { questions: shuffle(bank).slice(0, count), warnings: [] };

  const selected = [];
  const selectedIds = new Set();
  const warnings = [];

  // Balanced round-robin selection across multiple subjects in a part
  const addBalancedFromSubjects = (subjects, wanted, partLabel) => {
    if (wanted <= 0) return;
    const buckets = subjects.map(sub =>
      shuffle(bank.filter(q => q.subject === sub && !selectedIds.has(q.id)))
    );
    let added = 0;
    let progress = true;
    while (added < wanted && progress) {
      progress = false;
      for (const bucket of buckets) {
        if (added >= wanted) break;
        if (bucket.length > 0) {
          const q = bucket.shift();
          selected.push(q);
          selectedIds.add(q.id);
          added++;
          progress = true;
        }
      }
    }
    if (added < wanted) {
      warnings.push(`${partLabel}: requested ${wanted}, available ${added} (${wanted - added} short — not substituted with unrelated subjects).`);
    }
  };

  let allocated = 0;
  config.parts.forEach((part, index) => {
    const wanted = index === config.parts.length - 1
      ? count - allocated
      : Math.floor(count * part.share);
    allocated += wanted;
    const label = part.subjects.length === 1 ? part.subjects[0] : "GS (" + part.subjects.join("/") + ")";
    addBalancedFromSubjects(part.subjects, wanted, label);
  });

  return { questions: shuffle(selected), warnings };
}

// Start Presets
document.querySelectorAll(".start-preset").forEach(btn => {
  btn.addEventListener("click", () => {
    const examId = btn.dataset.preset;
    const p = PRESETS[examId];
    if (!p) return;
    const built = buildPresetQuestions(examId, p.count);
    startQuiz({
      title: p.name, subject: "ALL", count: built.questions.length,
      pos: p.pos, neg: p.neg, mins: p.mins, instant: false,
      customQuestions: built.questions,
      warnings: built.warnings
    });
  });
});

document.querySelectorAll(".start-preset-full").forEach(btn => {
  btn.addEventListener("click", () => {
    const examId = btn.dataset.preset;
    const p = PRESETS[examId];
    if (!p?.fullCount || !p?.fullMins) return;
    const built = buildPresetQuestions(examId, p.fullCount);
    startQuiz({
      title: `${p.name} (Full)`, subject: "ALL", count: built.questions.length,
      pos: p.pos, neg: p.neg, mins: p.fullMins, instant: false,
      customQuestions: built.questions,
      warnings: built.warnings
    });
  });
});

document.querySelectorAll(".start-pyq").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.pyq;
    const qs = (window.WBPSC_PYQS && window.WBPSC_PYQS[key]) || [];
    if (!qs.length) return;
    const cfg = {
      clerkship2024: { title: "WBPSC Clerkship 2024 PYQ", pos: 1, neg: 0.25 },
      foodsi2019: { title: "WBPSC Food SI 2019 PYQ", pos: 1, neg: 0.33 },
      misc2024: { title: "WBPSC Miscellaneous 2018 & 2024 PYQ", pos: 2, neg: 0.5 },
      wbcs2023: { title: "WBCS Prelims 2023 PYQ", pos: 1, neg: 0.25 },
      clerkship2024_s1_gs: { title: "Clerkship 2024 — Session I (GS)", pos: 1, neg: 0.25, mins: 35 },
      clerkship2024_s2_gs: { title: "Clerkship 2024 — Session II (GS)", pos: 1, neg: 0.25, mins: 35 },
      clerkship2024_s3_gs: { title: "Clerkship 2024 — Session III (GS)", pos: 1, neg: 0.25, mins: 35 },
      clerkship2024_s4_gs: { title: "Clerkship 2024 — Session IV (GS)", pos: 1, neg: 0.25, mins: 35 },
      clerkship2024_s1_en: { title: "Clerkship 2024 — Session I (English)", pos: 1, neg: 0.25, mins: 20 },
      clerkship2024_s2_en: { title: "Clerkship 2024 — Session II (English)", pos: 1, neg: 0.25, mins: 15 },
      clerkship2024_s3_en: { title: "Clerkship 2024 — Session III (English)", pos: 1, neg: 0.25, mins: 18 },
      clerkship2024_s4_en: { title: "Clerkship 2024 — Session IV (English)", pos: 1, neg: 0.25, mins: 18 },
      clerkship2019_s1_gs: { title: "Clerkship 2019 — 1st Shift (GS)", pos: 1, neg: 0.25, mins: 30 },
      clerkship2019_s2_gs: { title: "Clerkship 2019 — 2nd Shift (GS)", pos: 1, neg: 0.25, mins: 28 },
      clerkship2019_s1_en: { title: "Clerkship 2019 — 1st Shift (English)", pos: 1, neg: 0.25, mins: 25 },
      clerkship2019_s2_en: { title: "Clerkship 2019 — 2nd Shift (English)", pos: 1, neg: 0.25, mins: 25 },
      clerkship2009_s1_gs: { title: "Clerkship 2009 — 1st Sitting (GS)", pos: 1, neg: 0.25, mins: 18 },
      clerkship2009_s2_gs: { title: "Clerkship 2009 — 2nd Sitting (GS)", pos: 1, neg: 0.25, mins: 18 },
      clerkship2009_s1_en: { title: "Clerkship 2009 — 1st Sitting (English)", pos: 1, neg: 0.25, mins: 22 },
      clerkship2009_s2_en: { title: "Clerkship 2009 — 2nd Sitting (English)", pos: 1, neg: 0.25, mins: 25 },
      clerkship2007_s1_gs: { title: "Clerkship 2007 — 1st Half (GS)", pos: 1, neg: 0.25, mins: 32 },
      clerkship2007_s2_gs: { title: "Clerkship 2007 — 2nd Half (GS)", pos: 1, neg: 0.25, mins: 35 },
      clerkship2006_s1_gs: { title: "Clerkship 2006 — 1st Sitting (GS)", pos: 1, neg: 0.25, mins: 28 }
    }[key];
    startQuiz({ title: cfg.title, subject: "ALL", count: qs.length, pos: cfg.pos, neg: cfg.neg, mins: cfg.mins || 20, instant: true, customQuestions: qs });
  });
});

document.getElementById("start-custom-btn").addEventListener("click", () => {
  const subject = document.getElementById("custom-subject").value;
  const count = parseInt(document.getElementById("custom-count").value, 10);
  const mode = document.getElementById("custom-mode").value;
  const examPreset = PRESETS[state.activeExam] || PRESETS.clerkship;

  startQuiz({
    title: subject === "ALL" ? "Mixed Topic Drill" : `${subject} Drill`,
    subject,
    count,
    pos: examPreset.pos,
    neg: mode === "exam" ? examPreset.neg : 0,
    mins: Math.max(10, count),
    instant: mode === "practice"
  });
});

function startQuiz({ title, subject, count, pos, neg, mins, instant, customQuestions, warnings }) {
  if (state.quiz && state.quiz.timerId) clearInterval(state.quiz.timerId);

  let pool = customQuestions || window.WBPSC_DATA.questions.filter(q => subject === "ALL" || q.subject === subject);
  pool = shuffle(pool).slice(0, Math.min(count, pool.length));

  const warnBox = document.getElementById("quiz-quota-warning");
  if (warnBox) {
    if (Array.isArray(warnings) && warnings.length) {
      warnBox.innerHTML = `<strong>⚠ Question-Bank Coverage Warning:</strong><br/>${warnings.map(w => `• ${w}`).join("<br/>")}`;
      warnBox.classList.remove("hidden");
    } else {
      warnBox.classList.add("hidden");
      warnBox.innerHTML = "";
    }
  }

  state.quiz = {
    title,
    questions: pool,
    answers: new Array(pool.length).fill(null),
    marked: new Array(pool.length).fill(false),
    idx: 0,
    pos,
    neg,
    instant,
    totalSecs: mins * 60,
    secsLeft: mins * 60,
    timerId: null
  };

  document.getElementById("quiz-empty").classList.add("hidden");
  document.getElementById("quiz-result").classList.add("hidden");
  document.getElementById("quiz-active").classList.remove("hidden");
  switchView("quiz");

  renderQuestion();
  renderPalette();
  startTimer();
}

function startTimer() {
  const display = document.getElementById("timer-display");
  const update = () => {
    const m = Math.floor(state.quiz.secsLeft / 60);
    const s = state.quiz.secsLeft % 60;
    display.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    if (state.quiz.secsLeft <= 0) {
      clearInterval(state.quiz.timerId);
      submitQuiz();
    }
    state.quiz.secsLeft--;
  };
  update();
  state.quiz.timerId = setInterval(update, 1000);
}

function renderQuestion() {
  const qz = state.quiz;
  const q = qz.questions[qz.idx];
  document.getElementById("q-subject-badge").textContent = fmtSubject(q.subject);
  document.getElementById("q-counter").textContent = `Question ${qz.idx + 1} of ${qz.questions.length}`;
  document.getElementById("q-text").innerHTML = fmtText(q.q, q.q_bn);

  const optContainer = document.getElementById("q-options");
  optContainer.innerHTML = "";
  const chosen = qz.answers[qz.idx];

  q.options.forEach((opt, i) => {
    const optBn = q.options_bn ? q.options_bn[i] : null;
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (chosen === i) btn.classList.add("selected");
    if (qz.instant && chosen !== null) {
      if (i === q.ans) btn.classList.add("correct");
      else if (chosen === i) btn.classList.add("wrong");
    }
    btn.innerHTML = `<strong>(${String.fromCharCode(65 + i)})</strong> <span>${fmtInline(opt, optBn)}</span>`;
    btn.addEventListener("click", () => selectOption(i));
    optContainer.appendChild(btn);
  });

  const fb = document.getElementById("instant-feedback");
  if (qz.instant && chosen !== null) {
    fb.classList.remove("hidden");
    const isOk = chosen === q.ans;
    const statusLabel = isOk
      ? (state.lang === "bn" ? "✓ সঠিক উত্তর!" : "✓ Correct!")
      : (state.lang === "bn" ? "✗ ভুল উত্তর।" : "✗ Incorrect.");
    fb.innerHTML = `<strong>${statusLabel}</strong> ${fmtText(q.exp, q.exp_bn)}`;
  } else {
    fb.classList.add("hidden");
  }
  window.typesetMath(document.getElementById("quiz-active"));
}

function selectOption(optIdx) {
  if (!state.quiz) return;
  state.quiz.answers[state.quiz.idx] = optIdx;
  renderQuestion();
  renderPalette();
}

function renderPalette() {
  const qz = state.quiz;
  const pal = document.getElementById("q-palette");
  pal.innerHTML = "";
  qz.questions.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "pal-btn";
    b.textContent = i + 1;
    if (qz.answers[i] !== null) b.classList.add("answered");
    if (qz.marked[i]) b.classList.add("marked");
    if (i === qz.idx) b.classList.add("current");
    b.addEventListener("click", () => {
      qz.idx = i;
      renderQuestion();
      renderPalette();
    });
    pal.appendChild(b);
  });
}

document.getElementById("btn-prev").addEventListener("click", () => {
  if (state.quiz && state.quiz.idx > 0) { state.quiz.idx--; renderQuestion(); renderPalette(); }
});
document.getElementById("btn-next").addEventListener("click", () => {
  if (state.quiz && state.quiz.idx < state.quiz.questions.length - 1) { state.quiz.idx++; renderQuestion(); renderPalette(); }
});
document.getElementById("btn-mark").addEventListener("click", () => {
  if (state.quiz) { state.quiz.marked[state.quiz.idx] = !state.quiz.marked[state.quiz.idx]; renderPalette(); }
});
document.getElementById("btn-clear").addEventListener("click", () => {
  if (state.quiz) { state.quiz.answers[state.quiz.idx] = null; renderQuestion(); renderPalette(); }
});
document.getElementById("btn-submit").addEventListener("click", submitQuiz);

function submitQuiz() {
  const qz = state.quiz;
  if (!qz) return;
  clearInterval(qz.timerId);

  let correct = 0, wrong = 0, skipped = 0;
  const bySub = {};
  const wrongQs = [];

  qz.questions.forEach((q, i) => {
    if (!bySub[q.subject]) bySub[q.subject] = { total: 0, ok: 0 };
    bySub[q.subject].total++;
    const ans = qz.answers[i];
    if (ans === null) {
      skipped++;
    } else if (ans === q.ans) {
      correct++;
      bySub[q.subject].ok++;
    } else {
      wrong++;
      wrongQs.push(q);
    }
  });

  const net = (correct * qz.pos) - (wrong * qz.neg);
  const maxScore = qz.questions.length * qz.pos;
  const attempted = correct + wrong;
  const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
  const elapsed = Math.max(0, qz.totalSecs - Math.max(0, qz.secsLeft));
  const minsTaken = Math.floor(elapsed / 60);
  const secsTaken = elapsed % 60;

  state.history.unshift({
    date: new Date().toLocaleString(),
    title: qz.title,
    net: net.toFixed(2),
    maxScore,
    accuracy,
    correct,
    wrong,
    skipped,
    bySub
  });
  state.history = state.history.slice(0, 30);
  localStorage.setItem("wbpsc_history", JSON.stringify(state.history));
  localStorage.removeItem("wbpsc_active_quiz");

  // Update persistent Wrong-Answer Notebook
  try {
    const wl = JSON.parse(localStorage.getItem("wbpsc_wrong_log") || "[]");
    const byId = new Map(wl.map(item => [item.id, item]));
    wrongQs.forEach(wq => {
      if (wq && wq.id) byId.set(wq.id, wq);
    });
    // Remove questions answered correctly in this test
    qz.questions.forEach((q, idx) => {
      if (qz.answers[idx] === q.ans && q.id) byId.delete(q.id);
    });
    localStorage.setItem("wbpsc_wrong_log", JSON.stringify(Array.from(byId.values()).slice(-200)));
  } catch (e) {}

  if (window.wbpscSmartLearning && typeof window.wbpscSmartLearning.recordTest === "function") {
    window.wbpscSmartLearning.recordTest(qz);
  }
  if (window.wbpscCloudPush) window.wbpscCloudPush();
  if (typeof updatePyqBestBadges === "function") updatePyqBestBadges();
  if (typeof renderSmartBanners === "function") renderSmartBanners();

  document.getElementById("quiz-active").classList.add("hidden");
  document.getElementById("quiz-result").classList.remove("hidden");

  document.getElementById("res-title").textContent = `${qz.title} — Scorecard`;
  document.getElementById("res-meta").textContent = `Marking: +${qz.pos} / -${qz.neg} • Max Marks: ${maxScore}`;
  document.getElementById("res-net").textContent = `${net.toFixed(2)} / ${maxScore}`;
  document.getElementById("res-correct").textContent = correct;
  document.getElementById("res-wrong").textContent = wrong;
  document.getElementById("res-skipped").textContent = skipped;
  document.getElementById("res-acc").textContent = `${accuracy}%`;
  document.getElementById("res-time").textContent = `${minsTaken}m ${secsTaken}s`;

  const bd = document.getElementById("subject-breakdown");
  bd.innerHTML = "";
  const subLines = [];
  Object.entries(bySub).forEach(([sub, s]) => {
    const pct = Math.round((s.ok / s.total) * 100);
    subLines.push(`• ${sub.replace("_", " ")}: ${s.ok}/${s.total} (${pct}%)`);
    bd.innerHTML += `
      <div class="bar-row">
        <span>${fmtSubject(sub)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <strong>${s.ok}/${s.total} (${pct}%)</strong>
      </div>`;
  });

  state.lastResult = {
    title: qz.title,
    date: new Date().toLocaleString(),
    net: net.toFixed(2),
    maxScore,
    pos: qz.pos,
    neg: qz.neg,
    correct,
    wrong,
    skipped,
    accuracy,
    timeTaken: `${minsTaken}m ${secsTaken}s`,
    subLines
  };
  updateScoreReportPreview();

  const retryBtn = document.getElementById("btn-retry-wrong");
  retryBtn.style.display = wrongQs.length ? "inline-block" : "none";
  retryBtn.onclick = () => startQuiz({
    title: "Wrong Questions Retry",
    subject: "ALL",
    count: wrongQs.length,
    pos: 1,
    neg: 0,
    mins: Math.max(5, wrongQs.length),
    instant: true,
    customQuestions: wrongQs
  });

  renderReview("all");
  document.querySelectorAll(".filter-pills .pill").forEach(p => {
    p.onclick = () => {
      document.querySelectorAll(".filter-pills .pill").forEach(x => x.classList.remove("active"));
      p.classList.add("active");
      renderReview(p.dataset.filter);
    };
  });
}

function renderReview(filter) {
  const qz = state.quiz;
  const list = document.getElementById("review-list");
  list.innerHTML = "";

  qz.questions.forEach((q, i) => {
    const ans = qz.answers[i];
    const isCorrect = ans === q.ans;
    const isWrong = ans !== null && !isCorrect;
    if (filter === "wrong" && !isWrong) return;
    if (filter === "marked" && !qz.marked[i]) return;

    const tag = ans === null
      ? `<span class="status-tag skip">SKIPPED</span>`
      : isCorrect
        ? `<span class="status-tag ok">CORRECT</span>`
        : `<span class="status-tag bad">WRONG</span>`;

    const yourOpt = ans === null ? "None" : fmtInline(q.options[ans], q.options_bn ? q.options_bn[ans] : null);
    const yourText = ans === null ? "None" : `(${String.fromCharCode(65 + ans)}) ${yourOpt}`;
    const ansText = `(${String.fromCharCode(65 + q.ans)}) ${fmtInline(q.options[q.ans], q.options_bn ? q.options_bn[q.ans] : null)}`;

    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML = `
      <div>${tag} <strong>Q${i + 1}.</strong> ${fmtText(q.q, q.q_bn)}</div>
      <div style="margin:6px 0;font-size:0.9rem;">
        Your answer: <strong>${yourText}</strong> • Correct: <strong style="color:var(--success)">${ansText}</strong>
      </div>
      <div class="muted" style="font-size:0.86rem;">💡 ${fmtText(q.exp, q.exp_bn)}</div>
    `;
    list.appendChild(div);
  });
}

// Keyboard Shortcuts for Quiz
document.addEventListener("keydown", e => {
  if (!document.getElementById("view-quiz").classList.contains("active")) return;
  if (!state.quiz || document.getElementById("quiz-active").classList.contains("hidden")) return;
  if (["1", "2", "3", "4"].includes(e.key)) selectOption(parseInt(e.key, 10) - 1);
  else if (e.key.toLowerCase() === "n") document.getElementById("btn-next").click();
  else if (e.key.toLowerCase() === "p") document.getElementById("btn-prev").click();
  else if (e.key.toLowerCase() === "m") document.getElementById("btn-mark").click();
});

// ================= FLASHCARDS =================
function loadFlashcards() {
  const deck = document.getElementById("fc-deck").value;
  state.fcDeck = window.WBPSC_DATA.flashcards.filter(c => deck === "ALL" || c.deck === deck);
  state.fcIdx = 0;
  renderFlashcard();
}

function renderFlashcard() {
  const cardEl = document.getElementById("flashcard");
  cardEl.classList.remove("flipped");
  if (!state.fcDeck.length) return;
  const c = state.fcDeck[state.fcIdx];
  const isMastered = state.mastered.includes(c.id);
  document.getElementById("fc-tag").textContent = isMastered ? `${c.deck} • Mastered ✓` : c.deck;
  document.getElementById("fc-front-text").innerHTML = fmtText(c.front, c.front_bn);
  document.getElementById("fc-back-text").innerHTML = fmtText(c.back, c.back_bn);
  document.getElementById("fc-counter").textContent = `Card ${state.fcIdx + 1} / ${state.fcDeck.length}`;
}

document.getElementById("fc-deck").addEventListener("change", loadFlashcards);
document.getElementById("flashcard").addEventListener("click", () => {
  document.getElementById("flashcard").classList.toggle("flipped");
});
document.getElementById("fc-flip").addEventListener("click", () => {
  document.getElementById("flashcard").classList.toggle("flipped");
});
document.getElementById("fc-prev").addEventListener("click", () => {
  if (state.fcIdx > 0) { state.fcIdx--; renderFlashcard(); }
});
document.getElementById("fc-next").addEventListener("click", () => {
  if (state.fcIdx < state.fcDeck.length - 1) { state.fcIdx++; renderFlashcard(); }
});
document.getElementById("fc-shuffle").addEventListener("click", () => {
  state.fcDeck = shuffle(state.fcDeck);
  state.fcIdx = 0;
  renderFlashcard();
});
document.getElementById("fc-master").addEventListener("click", () => {
  const c = state.fcDeck[state.fcIdx];
  if (c && !state.mastered.includes(c.id)) {
    state.mastered.push(c.id);
    localStorage.setItem("wbpsc_mastered", JSON.stringify(state.mastered));
    if (window.wbpscCloudPush) window.wbpscCloudPush();
  }
  renderFlashcard();
});

// ================= HISTORY =================
function renderHistory() {
  const list = document.getElementById("history-list");
  if (!state.history.length) {
    list.innerHTML = `<p class="muted">No tests recorded yet. Complete a quiz to see your analytics here.</p>`;
    return;
  }
  list.innerHTML = state.history.map(h => `
    <div class="history-row">
      <div>
        <strong>${h.title}</strong>
        <div class="muted" style="font-size:0.82rem;">${h.date}</div>
      </div>
      <div>
        <strong>${h.net} / ${h.maxScore}</strong> • Accuracy: <strong>${h.accuracy}%</strong>
        <span class="muted">(✓${h.correct} ✗${h.wrong} –${h.skipped})</span>
      </div>
    </div>
  `).join("");
}

document.getElementById("btn-clear-history").addEventListener("click", () => {
  state.history = [];
  state.mastered = [];
  localStorage.removeItem("wbpsc_history");
  localStorage.removeItem("wbpsc_mastered");
  renderHistory();
  updateDashboardStats();
});

// ================= SHAREABLE SCORE CARD (WHATSAPP / COPY) =================
function getStudentName() {
  return (localStorage.getItem("wbpsc_student_name") || "").trim();
}

function setStudentName(val) {
  const clean = (val || "").trim();
  localStorage.setItem("wbpsc_student_name", clean);
  if (window.wbpscCloudPush) window.wbpscCloudPush();
  const r = document.getElementById("student-name-result");
  const h = document.getElementById("student-name-history");
  if (r && r.value !== clean) r.value = clean;
  if (h && h.value !== clean) h.value = clean;
  if (state.lastResult) updateScoreReportPreview();
}

function buildScoreReportText() {
  const r = state.lastResult;
  if (!r) return "";
  const name = getStudentName();
  const lines = [
    "📊 *WBPSC Exam Trainer — Score Card*",
    name ? `👤 Student: ${name}` : null,
    `📝 Test: ${r.title}`,
    `📅 Date: ${r.date}`,
    `🏆 Net Score: *${r.net} / ${r.maxScore}* (+${r.pos} / -${r.neg})`,
    `🎯 Accuracy: *${r.accuracy}%* | ⏱ Time: ${r.timeTaken}`,
    `✅ Correct: ${r.correct} | ❌ Wrong: ${r.wrong} | ⏭ Skipped: ${r.skipped}`,
    "",
    "*Subject-wise Breakdown:*",
    ...r.subLines,
    "",
    "🔗 Practice: https://sarbeswar-haldar30.github.io/WBPSC_Exam_Trainer/"
  ].filter(Boolean);
  return lines.join("\n");
}

function buildProgressSummaryText() {
  const name = getStudentName();
  const total = state.history.length;
  const avg = total ? Math.round(state.history.reduce((s, h) => s + h.accuracy, 0) / total) : 0;
  const recent = state.history.slice(0, 5).map(h =>
    `• ${h.title}: ${h.net}/${h.maxScore} (${h.accuracy}%)`
  );
  const lines = [
    "📈 *WBPSC Exam Trainer — Progress Report*",
    name ? `👤 Student: ${name}` : null,
    `📝 Tests Taken: *${total}*`,
    `🎯 Avg Accuracy: *${avg}%*`,
    `🃏 Flashcards Mastered: *${state.mastered.length}*`,
    recent.length ? "\n*Recent Tests:*" : null,
    ...recent,
    "",
    "🔗 Practice: https://sarbeswar-haldar30.github.io/WBPSC_Exam_Trainer/"
  ].filter(Boolean);
  return lines.join("\n");
}

function updateScoreReportPreview() {
  const pre = document.getElementById("score-report-preview");
  if (pre) pre.textContent = buildScoreReportText();
}

function copyTextWithFeedback(text, btn, doneLabel) {
  if (!text) return;
  const orig = btn.textContent;
  const finish = () => {
    btn.textContent = doneLabel;
    setTimeout(() => { btn.textContent = orig; }, 2000);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(finish).catch(() => fallbackCopy(text, finish));
  } else {
    fallbackCopy(text, finish);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  cb();
}

function openWhatsAppShare(text) {
  if (!text) return;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

["student-name-result", "student-name-history"].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.value = getStudentName();
  el.addEventListener("input", e => setStudentName(e.target.value));
});

document.getElementById("btn-copy-report").addEventListener("click", e => {
  copyTextWithFeedback(buildScoreReportText(), e.currentTarget, "✓ Copied!");
});
document.getElementById("btn-share-whatsapp").addEventListener("click", () => {
  openWhatsAppShare(buildScoreReportText());
});
document.getElementById("btn-copy-history").addEventListener("click", e => {
  copyTextWithFeedback(buildProgressSummaryText(), e.currentTarget, "✓ Copied!");
});
document.getElementById("btn-share-history-wa").addEventListener("click", () => {
  openWhatsAppShare(buildProgressSummaryText());
});

// ================= STUDY GUIDE (PATTERNS & CHAPTERS) =================
document.querySelectorAll("#study-subtabs .pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#study-subtabs .pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    const tab = btn.dataset.study;
    document.getElementById("study-patterns-panel").classList.toggle("hidden", tab !== "patterns");
    document.getElementById("study-materials-panel").classList.toggle("hidden", tab !== "materials");
    document.getElementById("study-mdlibrary-panel").classList.toggle("hidden", tab !== "mdlibrary");
    document.getElementById("study-updates-panel").classList.toggle("hidden", tab !== "updates");
    if (tab === "updates") renderStudyUpdates();
    if (tab === "mdlibrary") renderStudyMdLibrary();
  });
});

function getStudyMdCatalog() {
  return (window.WBPSC_STUDY_MD && window.WBPSC_STUDY_MD.documents) || [];
}

function openStudyMaterialsChapter(chapterId) {
  if (!chapterId) return;
  state.activeChapter = chapterId;
  state.materialsExam = "ALL";
  document.querySelectorAll("#study-subtabs .pill").forEach(p => {
    p.classList.toggle("active", p.dataset.study === "materials");
  });
  document.getElementById("study-patterns-panel").classList.add("hidden");
  document.getElementById("study-mdlibrary-panel").classList.add("hidden");
  document.getElementById("study-updates-panel").classList.add("hidden");
  document.getElementById("study-materials-panel").classList.remove("hidden");
  renderStudyChapters();
}

async function loadStudyMdDoc(docId) {
  const docs = getStudyMdCatalog();
  const doc = docs.find(d => d.id === docId);
  const viewer = document.getElementById("study-md-viewer");
  if (!doc || !viewer) return;
  state.studyMdDocId = docId;
  state.studyMdLoading = true;
  viewer.innerHTML = `<p class="muted">Loading note…</p>`;
  try {
    const res = await fetch(doc.path, { cache: "default" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const md = await res.text();
    const html = typeof window.wbpscRenderMarkdown === "function"
      ? window.wbpscRenderMarkdown(md)
      : `<pre>${md.replace(/</g, "&lt;")}</pre>`;
    const kb = doc.bytes ? `${(doc.bytes / 1024).toFixed(1)} KB` : "";
    const chBtn = doc.chapter_id
      ? `<button type="button" class="btn outline small" data-open-chapter="${doc.chapter_id}">Short ${doc.chapter_id} chapter in app →</button>`
      : "";
    viewer.innerHTML = `
      <div class="review-header" style="margin-bottom:12px;">
        <div>
          <span class="badge">${doc.topic_group}</span>
          ${kb ? `<span class="muted" style="margin-left:8px;font-size:0.82rem;">${kb} markdown</span>` : ""}
        </div>
        ${chBtn}
      </div>
      <div class="md-prose">${html}</div>`;
    viewer.querySelectorAll("[data-open-chapter]").forEach(btn => {
      btn.addEventListener("click", () => openStudyMaterialsChapter(btn.dataset.openChapter));
    });
    window.typesetMath(viewer);
  } catch (err) {
    viewer.innerHTML = `<p class="muted">Could not load this note (${doc.path}). Re-run <code>build_study_md_manifest.py</code> and refresh.</p>`;
  } finally {
    state.studyMdLoading = false;
    document.querySelectorAll("#study-md-library-root [data-smd-id]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.smdId === state.studyMdDocId);
    });
  }
}

function renderStudyMdLibrary() {
  const root = document.getElementById("study-md-library-root");
  if (!root) return;
  const meta = window.WBPSC_STUDY_MD || {};
  const docs = getStudyMdCatalog();
  const synced = (meta.synced_at || "").slice(0, 10);

  const topics = ["ALL", ...Array.from(new Set(docs.map(d => d.topic_group))).sort()];
  const topicPills = topics.map(t =>
    `<button type="button" class="pill ${state.studyMdTopic === t ? "active" : ""}" data-smd-topic="${t}">${t === "ALL" ? "All topics" : t}</button>`
  ).join("");

  const filtered = docs.filter(d => state.studyMdTopic === "ALL" || d.topic_group === state.studyMdTopic);
  const listHtml = filtered.length
    ? filtered.map(d => `
        <button type="button" class="chapter-item ${state.studyMdDocId === d.id ? "active" : ""}" data-smd-id="${d.id}" style="text-align:left;width:100%;">
          <strong>${d.title}</strong>
          <span class="muted" style="display:block;font-size:0.78rem;margin-top:2px;">${d.topic_group}</span>
        </button>`).join("")
    : `<p class="muted">No markdown lessons yet. Run <code>python3 wbpsc_trainer/build_study_md_manifest.py</code>.</p>`;

  root.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <h3 style="margin:0 0 8px;">Reading library</h3>
      <p class="muted" style="margin:0 0 10px;line-height:1.5;font-size:0.9rem;">
        Long-form notes are stored as <strong>markdown files</strong> in this project (not heavy rows in Supabase).
        Use <strong>Subject Materials</strong> for short bilingual summaries, then open full notes here. No PDF links are shown in the app.
      </p>
      <p class="muted" style="margin:0;font-size:0.82rem;">Manifest rebuilt: ${synced || "—"} · ${docs.length} documents</p>
    </div>
    <div class="filter-pills" style="margin-bottom:14px;">${topicPills}</div>
    <div class="study-layout">
      <aside class="card study-sidebar" style="max-height:70vh;overflow:auto;">
        <h4 style="margin-top:0;">Documents</h4>
        <div class="chapter-list">${listHtml}</div>
      </aside>
      <div id="study-md-viewer" class="card study-content md-prose-wrap">
        ${state.studyMdDocId ? "" : `<p class="muted">Select a document from the list.</p>`}
      </div>
    </div>`;

  root.querySelectorAll("[data-smd-topic]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.studyMdTopic = btn.dataset.smdTopic;
      renderStudyMdLibrary();
    });
  });
  root.querySelectorAll("[data-smd-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!state.studyMdLoading) loadStudyMdDoc(btn.dataset.smdId);
    });
  });

  if (state.studyMdDocId && !state.studyMdLoading) {
    const viewer = document.getElementById("study-md-viewer");
    if (viewer && !viewer.querySelector(".md-prose")) loadStudyMdDoc(state.studyMdDocId);
  }
}

function renderStudyUpdates() {
  const list = document.getElementById("study-updates-list");
  if (!list) return;
  const items = window.WBPSC_STUDY_UPDATES || [];
  if (!items.length) {
    list.innerHTML = `<div class="card"><p class="muted">No exam topic updates yet. Run the daily updater script to fetch latest topics.</p></div>`;
    return;
  }
  list.innerHTML = items.map(it => `
    <div class="card ca-card">
      <div class="ca-meta">
        <span class="badge">${it.topicGroup}</span>
        <span>📅 ${it.date}</span>
      </div>
      <h4 style="margin:0 0 6px;">${it.title}</h4>
      <p style="margin:0;">${it.summary}</p>
    </div>`).join("");
}

function renderExamPatterns() {
  if (!window.WBPSC_STUDY) return;
  const sel = document.getElementById("exam-selector");
  sel.innerHTML = "";
  window.WBPSC_STUDY.exams.forEach(ex => {
    const b = document.createElement("button");
    b.className = `pill ${ex.id === state.activeExam ? "active" : ""}`;
    b.textContent = fmtInline(ex.name, ex.name_bn);
    b.onclick = () => { state.activeExam = ex.id; renderExamPatterns(); };
    sel.appendChild(b);
  });

  const ex = window.WBPSC_STUDY.exams.find(e => e.id === state.activeExam) || window.WBPSC_STUDY.exams[0];
  const detail = document.getElementById("exam-pattern-detail");
  const rows = ex.stages.map(s => `
    <tr>
      <td><strong>${s.stage}</strong></td>
      <td>${s.marks}</td>
      <td>${s.time}</td>
      <td>${s.neg}</td>
    </tr>`).join("");

  const modBtns = ex.modules.map(m =>
    `<button class="btn outline small" onclick="openStudyChapter('${m}')">📖 ${fmtSubject(m)}</button>`
  ).join(" ");

  detail.innerHTML = `
    <h3 style="margin-top:0;">${fmtText(ex.name, ex.name_bn)}</h3>
    <p><strong>Qualification:</strong> ${fmtInline(ex.qual, ex.qual_bn)}</p>
    <table class="pattern-table">
      <thead><tr><th>Stage</th><th>Marks &amp; Pattern</th><th>Duration</th><th>Negative Marking</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="feedback-box">${fmtText(ex.focus, ex.focus_bn)}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px;">
      <strong>Recommended Study Modules:</strong> ${modBtns}
    </div>
  `;
}

function openStudyChapter(chapId, examId) {
  state.activeChapter = chapId;
  if (examId) {
    state.materialsExam = examId;
    state.activeExam = examId;
  } else if (state.activeExam) {
    state.materialsExam = state.activeExam;
  }
  document.querySelectorAll("#study-subtabs .pill").forEach(p => {
    p.classList.toggle("active", p.dataset.study === "materials");
  });
  document.getElementById("study-patterns-panel").classList.add("hidden");
  document.getElementById("study-materials-panel").classList.remove("hidden");
  renderStudyChapters();
}

function renderStudyChapters() {
  if (!window.WBPSC_STUDY) return;
  const exams = window.WBPSC_STUDY.exams || [];
  const allChapters = window.WBPSC_STUDY.chapters || [];

  // Render Exam Filter Pills inside Subject Materials
  const filterBar = document.getElementById("materials-exam-filter");
  const banner = document.getElementById("materials-syllabus-banner");
  const heading = document.getElementById("chapter-list-heading");

  const activeEx = state.materialsExam === "ALL"
    ? null
    : exams.find(e => e.id === state.materialsExam) || exams[0];

  if (filterBar) {
    const allPill = `<button class="pill ${state.materialsExam === "ALL" ? "active" : ""}" data-mex="ALL">All Exams (${allChapters.length})</button>`;
    const exPills = exams.map(ex => {
      const cnt = (ex.modules || []).filter(m => allChapters.some(c => c.id === m)).length;
      return `<button class="pill ${activeEx && activeEx.id === ex.id ? "active" : ""}" data-mex="${ex.id}">${fmtInline(ex.name, ex.name_bn)} (${cnt})</button>`;
    }).join("");
    filterBar.innerHTML = allPill + exPills;
    filterBar.querySelectorAll(".pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.materialsExam = btn.dataset.mex;
        if (btn.dataset.mex !== "ALL") state.activeExam = btn.dataset.mex;
        renderStudyChapters();
      });
    });
  }

  // Filter chapters strictly to selected exam's syllabus
  const visibleChapters = activeEx
    ? (activeEx.modules || [])
        .map(modId => allChapters.find(c => c.id === modId))
        .filter(Boolean)
    : allChapters;

  if (banner) {
    if (activeEx) {
      const doneCnt = visibleChapters.filter(c => state.completedChapters.includes(c.id)).length;
      banner.innerHTML = `<div class="feedback-box" style="margin:0;"><strong>${fmtInline(activeEx.name, activeEx.name_bn)} Syllabus</strong> (${doneCnt}/${visibleChapters.length} chapters completed)<br>${fmtText(activeEx.focus, activeEx.focus_bn)}</div>`;
    } else {
      banner.innerHTML = `<span class="muted">Showing all ${allChapters.length} chapters across every WBPSC examination. Select a specific exam above to filter by its syllabus.</span>`;
    }
  }

  if (heading) {
    heading.textContent = activeEx
      ? `${activeEx.name} Chapters (${visibleChapters.length})`
      : `All Chapters (${visibleChapters.length})`;
  }

  if (!visibleChapters.length) return;
  if (!visibleChapters.some(c => c.id === state.activeChapter)) {
    state.activeChapter = visibleChapters[0].id;
  }

  const list = document.getElementById("chapter-list");
  list.innerHTML = "";
  visibleChapters.forEach(ch => {
    const done = state.completedChapters.includes(ch.id);
    const b = document.createElement("button");
    b.className = `chap-btn ${ch.id === state.activeChapter ? "active" : ""} ${done ? "done-chap" : ""}`;
    b.textContent = `${done ? "✓ " : ""}${fmtInline(ch.title, ch.title_bn)}`;
    b.onclick = () => { state.activeChapter = ch.id; renderStudyChapters(); };
    list.appendChild(b);
  });

  const ch = visibleChapters.find(c => c.id === state.activeChapter) || visibleChapters[0];
  const isDone = state.completedChapters.includes(ch.id);
  const content = document.getElementById("chapter-content");
  const secsHtml = ch.sections.map(sec => `
    <div class="study-section">
      <h4>${fmtText(sec.heading, sec.heading_bn)}</h4>
      <div>${state.lang === "bn" ? (sec.body_bn || sec.body) : state.lang === "en" ? sec.body : `${sec.body}<div class="bn-sub" style="margin-top:8px;">${sec.body_bn || ""}</div>`}</div>
    </div>`).join("");

  content.innerHTML = `
    <div class="review-header">
      <div>
        <span class="badge">${ch.examTag}</span>
        <h3 style="margin:8px 0 0;">${fmtText(ch.title, ch.title_bn)}</h3>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn ${isDone ? "success" : "outline"}" onclick="toggleChapterDone('${ch.id}')">${isDone ? "✓ Completed" : "Mark Completed"}</button>
        <button class="btn primary" onclick="practiceChapter('${ch.id}')">Practice ${ch.id} MCQs →</button>
      </div>
    </div>
    ${secsHtml}
  `;
  window.typesetMath(content);
}

function toggleChapterDone(chapId) {
  const idx = state.completedChapters.indexOf(chapId);
  if (idx >= 0) state.completedChapters.splice(idx, 1);
  else state.completedChapters.push(chapId);
  localStorage.setItem("wbpsc_completed_chapters", JSON.stringify(state.completedChapters));
  if (window.wbpscCloudPush) window.wbpscCloudPush();
  renderStudyChapters();
  renderExamTracker();
}

function practiceChapter(sub) {
  startQuiz({
    title: `${sub} Practice Drill`,
    subject: sub,
    count: 15,
    pos: 1,
    neg: 0,
    mins: 15,
    instant: true
  });
}

// ================= DAILY CURRENT AFFAIRS =================
function getAllCA() {
  const base = window.WBPSC_CA || [];
  return [...state.customCA, ...base].sort((a, b) => b.date.localeCompare(a.date));
}

function renderCAMonthFilters() {
  const container = document.getElementById("ca-month-filters");
  if (!container) return;
  const months = [...new Set(getAllCA().map(i => (i.date || "").slice(0, 7)).filter(Boolean))].sort().reverse();
  const fmtMonth = ym => {
    const [y, m] = ym.split("-");
    const names = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${names[parseInt(m, 10) - 1] || m} ${y}`;
  };
  const allBtn = `<button class="pill ${state.caMonth === "ALL" ? "active" : ""}" data-month="ALL">All (${getAllCA().length})</button>`;
  const mBtns = months.map(ym => {
    const cnt = getAllCA().filter(i => i.date.startsWith(ym)).length;
    return `<button class="pill ${state.caMonth === ym ? "active" : ""}" data-month="${ym}">${fmtMonth(ym)} (${cnt})</button>`;
  }).join("");
  container.innerHTML = allBtn + mBtns;
  container.querySelectorAll(".pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.caMonth = btn.dataset.month;
      renderCAMonthFilters();
      renderCAFeed();
    });
  });
}

function renderCAFeed() {
  renderCAMonthFilters();
  const feed = document.getElementById("ca-feed");
  if (!feed) return;
  const items = getAllCA().filter(item => {
    const matchCat = state.caFilter === "ALL" || item.category === state.caFilter;
    const matchMonth = state.caMonth === "ALL" || item.date.startsWith(state.caMonth);
    const matchDate = !state.caDate || item.date === state.caDate;
    return matchCat && matchMonth && matchDate;
  });
  if (!items.length) {
    feed.innerHTML = `<div class="card"><p class="muted">No current affairs entries match this filter. Try selecting "All" or add a daily entry above.</p></div>`;
    return;
  }
  feed.innerHTML = items.map(item => `
    <div class="card ca-card">
      <div class="ca-meta">
        <span class="badge">${item.category}</span>
        <span>📅 ${item.date}</span>
      </div>
      <h3 style="margin:0 0 8px;">${fmtText(item.title, item.title_bn)}</h3>
      <div>${fmtText(item.summary, item.summary_bn)}</div>
      ${item.examTip ? `<div class="ca-tip">🎯 <strong>Exam Tip:</strong> ${item.examTip}</div>` : ""}
    </div>`).join("");
}

document.getElementById("ca-date-filter").addEventListener("change", e => {
  state.caDate = e.target.value;
  renderCAFeed();
});

document.getElementById("btn-clear-ca-date").addEventListener("click", () => {
  state.caDate = "";
  document.getElementById("ca-date-filter").value = "";
  renderCAFeed();
});

document.querySelectorAll("#ca-cat-filters .pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#ca-cat-filters .pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    state.caFilter = btn.dataset.cat;
    renderCAFeed();
  });
});

document.getElementById("btn-sync-ca-mobile").addEventListener("click", async () => {
  const btn = document.getElementById("btn-sync-ca-mobile");
  const orig = btn.textContent;
  btn.textContent = "⏳ Fetching...";
  btn.disabled = true;
  const feeds = [
    ["West Bengal", "https://news.google.com/rss/search?q=West+Bengal+government+OR+WBPSC+when:2d&hl=en-IN&gl=IN&ceid=IN:en"],
    ["National", "https://news.google.com/rss/search?q=India+RBI+OR+ISRO+OR+Cabinet+when:2d&hl=en-IN&gl=IN&ceid=IN:en"]
  ];
  let added = 0;
  const seen = new Set(getAllCA().map(i => (i.title || "").toLowerCase()));
  try {
    for (const [cat, rssUrl] of feeds) {
      const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
      const res = await fetch(api);
      if (!res.ok) continue;
      const data = await res.json();
      (data.items || []).slice(0, 3).forEach(it => {
        const title = (it.title || "").replace(/\s+-\s+[^-]+$/, "").trim();
        if (!title || seen.has(title.toLowerCase())) return;
        seen.add(title.toLowerCase());
        const date = (it.pubDate || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
        state.customCA.unshift({
          id: `CA-MOB-${Date.now()}-${added}`,
          date,
          category: cat,
          title,
          title_bn: "",
          summary: title,
          summary_bn: "",
          examTip: `Live browser sync (${cat}).`,
          mcq: null
        });
        added++;
      });
    }
    if (added > 0) localStorage.setItem("wbpsc_custom_ca", JSON.stringify(state.customCA));
    renderCAFeed();
    btn.textContent = added > 0 ? `✓ Added ${added} New` : "✓ Up to Date";
  } catch (err) {
    btn.textContent = "⚠ Offline / Blocked";
  } finally {
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500);
  }
});

document.getElementById("btn-toggle-add-ca").addEventListener("click", () => {
  const box = document.getElementById("add-ca-form");
  box.classList.toggle("hidden");
  const dateInput = document.getElementById("ca-new-date");
  if (!dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);
});

document.getElementById("btn-save-ca").addEventListener("click", () => {
  const date = document.getElementById("ca-new-date").value || new Date().toISOString().slice(0, 10);
  const category = document.getElementById("ca-new-cat").value;
  const title = document.getElementById("ca-new-title").value.trim();
  const title_bn = document.getElementById("ca-new-title-bn").value.trim();
  const summary = document.getElementById("ca-new-summary").value.trim();
  const summary_bn = document.getElementById("ca-new-summary-bn").value.trim();
  if (!title && !title_bn) return;

  state.customCA.unshift({
    id: `CA-USER-${Date.now()}`,
    date,
    category,
    title: title || title_bn,
    title_bn: title_bn || title,
    summary: summary || summary_bn,
    summary_bn: summary_bn || summary,
    examTip: "User-added daily update",
    mcq: null
  });
  localStorage.setItem("wbpsc_custom_ca", JSON.stringify(state.customCA));
  if (window.wbpscCloudPush) window.wbpscCloudPush();
  document.getElementById("ca-new-title").value = "";
  document.getElementById("ca-new-title-bn").value = "";
  document.getElementById("ca-new-summary").value = "";
  document.getElementById("ca-new-summary-bn").value = "";
  document.getElementById("add-ca-form").classList.add("hidden");
  renderCAFeed();
});

document.getElementById("btn-ca-quiz").addEventListener("click", () => {
  const caQs = getAllCA()
    .filter(item => item.mcq)
    .map((item, idx) => ({ id: `CAQ${idx}`, subject: "WB_GK", ...item.mcq }));
  if (!caQs.length) return;
  startQuiz({
    title: "Daily Current Affairs Quiz",
    subject: "ALL",
    count: caQs.length,
    pos: 1,
    neg: 0.25,
    mins: Math.max(5, caQs.length),
    instant: true,
    customQuestions: caQs
  });
});

// ================= TARGET EXAM COUNTDOWN & PREP % TRACKER =================
const DEFAULT_EXAM_DATES = {
  clerkship: "2026-12-26", // Official WBPSC Clerkship 2026 Part-I (Dec 26–27, 2026)
  misc: "",                // Leave blank until official date is announced
  wbcs: "",                // Leave blank until official date is announced
  foodsi: "",              // Leave blank until official date is announced
  ido: ""                  // Leave blank until official date is announced
};

function calcCountdown(dateStr) {
  if (!dateStr) return { text: "Set exam date", urgent: false };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(diff)) return { text: "Set exam date", urgent: false };
  if (diff === 0) return { text: "🔥 Exam Today!", urgent: true };
  if (diff < 0) return { text: "Past — Update date", urgent: true };
  return { text: `⏳ ${diff} day${diff === 1 ? "" : "s"} left`, urgent: diff <= 30 };
}

function calcPrepPercent(exam) {
  const mods = exam.modules || [];
  const chapDone = mods.filter(m => state.completedChapters.includes(m)).length;
  const chapPct = mods.length ? (chapDone / mods.length) * 100 : 0;

  // Quiz/mock activity: 5 tests = 100% of quiz-volume milestone, scaled gently by accuracy
  const testsPct = Math.min(100, state.history.length * 20);
  const totalCards = (window.WBPSC_DATA && window.WBPSC_DATA.flashcards ? window.WBPSC_DATA.flashcards.length : 52);
  const cardPct = Math.min(100, (state.mastered.length / Math.max(1, totalCards)) * 100);

  const overall = Math.round(chapPct * 0.4 + testsPct * 0.35 + cardPct * 0.25);
  return { overall, chapDone, chapTotal: mods.length, cardPct: Math.round(cardPct) };
}

function getMotiveLine(pct, daysObj) {
  if (pct >= 80) return "🚀 Exam-ready zone! Focus on full mocks & revision.";
  if (pct >= 50) return "💪 Halfway there! Target weak areas & PYQs next.";
  if (pct >= 20) return "✨ Good momentum! Complete one chapter & 1 drill today.";
  if (daysObj.urgent) return "⚡ Crunch time! Start with high-yield chapters & PYQs.";
  return "🌱 Great time to start — finish your first chapter today!";
}

function renderExamTracker() {
  const panel = document.getElementById("exam-tracker-panel");
  if (!panel || !window.WBPSC_STUDY) return;
  const selected = state.targetExams || [];
  if (!selected.length) {
    panel.innerHTML = `
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:0;">
        <div>
          <h4 style="margin:0 0 4px;">🎯 Track Your WBPSC Exam Countdown &amp; Preparation %</h4>
          <p class="muted" style="margin:0;font-size:0.88rem;">Pick the exam(s) you're preparing for to see live days remaining and your preparation score.</p>
        </div>
        <button class="btn primary" onclick="openTargetExamsModal()">Choose Target Exam(s)</button>
      </div>`;
    return;
  }

  const cards = selected.map(sel => {
    const ex = window.WBPSC_STUDY.exams.find(e => e.id === sel.id);
    if (!ex) return "";
    const cd = calcCountdown(sel.date);
    const pr = calcPrepPercent(ex);
    const motive = getMotiveLine(pr.overall, cd);
    return `
      <div class="tracker-card">
        <div class="tracker-top">
          <div>
            <h4 style="margin:0;">${fmtInline(ex.name, ex.name_bn)}</h4>
            <small class="muted">${sel.date ? `Target date: ${sel.date}` : "No official date yet"}</small>
          </div>
          ${cd.text === "Set exam date"
            ? `<button class="countdown-badge" style="border:none;cursor:pointer;" onclick="openTargetExamsModal()">📅 Set Exam Date</button>`
            : `<span class="countdown-badge ${cd.urgent ? "urgent" : ""}">${cd.text}</span>`}
        </div>
        <div>
          <div class="prep-row">
            <span>Preparation Progress</span>
            <span>${pr.overall}%</span>
          </div>
          <div class="prep-track"><div class="prep-fill" style="width:${pr.overall}%"></div></div>
          <small class="muted">${pr.chapDone}/${pr.chapTotal} chapters • ${state.history.length} tests • ${state.mastered.length} flashcards</small>
        </div>
        <div class="motive-line">${motive}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn outline small" onclick="switchView('study'); openStudyChapter('${ex.modules[0]}', '${ex.id}')">📖 Study</button>
          <button class="btn primary small" onclick="document.querySelector('.start-preset[data-preset=\\'${ex.id}\\']').click()">▶ Take Mock</button>
        </div>
      </div>`;
  }).join("");

  panel.innerHTML = `
    <div class="tracker-header">
      <h3 class="section-title" style="margin:0;">Your Exam Countdown &amp; Preparation</h3>
      <button class="btn outline small" onclick="openTargetExamsModal()">✎ Edit Target Exams</button>
    </div>
    <div class="tracker-grid">${cards}</div>
  `;
}

function openTargetExamsModal() {
  const modal = document.getElementById("target-exams-modal");
  const container = document.getElementById("target-exams-choices");
  if (!modal || !container || !window.WBPSC_STUDY) return;
  const existingMap = new Map((state.targetExams || []).map(x => [x.id, x.date]));
  container.innerHTML = window.WBPSC_STUDY.exams.map(ex => {
    const checked = existingMap.has(ex.id) ? "checked" : "";
    const dateVal = existingMap.get(ex.id) || DEFAULT_EXAM_DATES[ex.id] || "";
    const dateNote = DEFAULT_EXAM_DATES[ex.id] ? "Official date" : "Not announced — set yours";
    return `
      <div class="exam-choice-row">
        <label>
          <input type="checkbox" class="target-exam-cb" value="${ex.id}" ${checked} />
          <span>${fmtInline(ex.name, ex.name_bn)}</span>
        </label>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:2px;">
          <input type="date" class="target-exam-date" data-id="${ex.id}" value="${dateVal}" title="${dateNote}" />
          <small class="muted" style="font-size:0.72rem;">${dateNote}</small>
        </div>
      </div>`;
  }).join("");
  modal.classList.remove("hidden");
}

function closeTargetExamsModal() {
  document.getElementById("target-exams-modal").classList.add("hidden");
}

document.getElementById("btn-close-target").addEventListener("click", closeTargetExamsModal);
document.getElementById("btn-skip-target").addEventListener("click", closeTargetExamsModal);
document.getElementById("btn-save-target").addEventListener("click", () => {
  const chosen = [];
  document.querySelectorAll(".target-exam-cb:checked").forEach(cb => {
    const id = cb.value;
    const dateEl = document.querySelector(`.target-exam-date[data-id="${id}"]`);
    chosen.push({ id, date: dateEl ? dateEl.value : "" });
  });
  state.targetExams = chosen;
  localStorage.setItem("wbpsc_target_exams", JSON.stringify(chosen));
  if (window.wbpscCloudPush) window.wbpscCloudPush();
  closeTargetExamsModal();
  renderExamTracker();
});

// One-time cleanup: replace old placeholder dates if already saved in localStorage/Supabase
const LEGACY_PLACEHOLDER_DATES = {
  clerkship: "2027-03-15",
  misc: "2027-05-10",
  wbcs: "2027-06-20",
  foodsi: "2027-04-18"
};
if (Array.isArray(state.targetExams) && state.targetExams.length) {
  let migrated = false;
  state.targetExams = state.targetExams.map(ex => {
    if (LEGACY_PLACEHOLDER_DATES[ex.id] && ex.date === LEGACY_PLACEHOLDER_DATES[ex.id]) {
      migrated = true;
      return { ...ex, date: DEFAULT_EXAM_DATES[ex.id] || "" };
    }
    return ex;
  });
  if (migrated) {
    localStorage.setItem("wbpsc_target_exams", JSON.stringify(state.targetExams));
    if (window.wbpscCloudPush) window.wbpscCloudPush();
  }
}

// Init
applyLangButtons();
updateDashboardStats();
loadFlashcards();
renderExamPatterns();
renderStudyChapters();
renderCAFeed();

// ================= PYQ FILTER PILLS & BEST SCORES =================
function updatePyqBestBadges() {
  const bestByTitle = {};
  (state.history || []).forEach(h => {
    const t = h.title || "";
    const pct = h.accuracy != null ? h.accuracy : null;
    if (pct !== null && (bestByTitle[t] === undefined || pct > bestByTitle[t])) {
      bestByTitle[t] = pct;
    }
  });
  const titleMap = {
    clerkship2024: "WBPSC Clerkship 2024 PYQ",
    foodsi2019: "WBPSC Food SI 2019 PYQ",
    misc2024: "WBPSC Miscellaneous 2018 & 2024 PYQ",
    wbcs2023: "WBCS Prelims 2023 PYQ",
    clerkship2024_s1_gs: "Clerkship 2024 — Session I (GS)",
    clerkship2024_s2_gs: "Clerkship 2024 — Session II (GS)",
    clerkship2024_s3_gs: "Clerkship 2024 — Session III (GS)",
    clerkship2024_s4_gs: "Clerkship 2024 — Session IV (GS)",
    clerkship2024_s1_en: "Clerkship 2024 — Session I (English)",
    clerkship2024_s2_en: "Clerkship 2024 — Session II (English)",
    clerkship2024_s3_en: "Clerkship 2024 — Session III (English)",
    clerkship2024_s4_en: "Clerkship 2024 — Session IV (English)",
    clerkship2019_s1_gs: "Clerkship 2019 — 1st Shift (GS)",
    clerkship2019_s2_gs: "Clerkship 2019 — 2nd Shift (GS)",
    clerkship2019_s1_en: "Clerkship 2019 — 1st Shift (English)",
    clerkship2019_s2_en: "Clerkship 2019 — 2nd Shift (English)",
    clerkship2009_s1_gs: "Clerkship 2009 — 1st Sitting (GS)",
    clerkship2009_s2_gs: "Clerkship 2009 — 2nd Sitting (GS)",
    clerkship2009_s1_en: "Clerkship 2009 — 1st Sitting (English)",
    clerkship2009_s2_en: "Clerkship 2009 — 2nd Sitting (English)",
    clerkship2007_s1_gs: "Clerkship 2007 — 1st Half (GS)",
    clerkship2007_s2_gs: "Clerkship 2007 — 2nd Half (GS)",
    clerkship2006_s1_gs: "Clerkship 2006 — 1st Sitting (GS)"
  };
  document.querySelectorAll("#pyq-grid .mode-card").forEach(card => {
    const btn = card.querySelector(".start-pyq");
    if (!btn) return;
    const oldBadge = card.querySelector(".pyq-best-badge");
    if (oldBadge) oldBadge.remove();
    const title = titleMap[btn.dataset.pyq];
    if (title && bestByTitle[title] !== undefined) {
      const badge = document.createElement("span");
      badge.className = "pyq-best-badge";
      badge.textContent = `Best: ${bestByTitle[title]}%`;
      btn.parentNode.insertBefore(badge, btn);
    }
  });
}
updatePyqBestBadges();

// ================= SOLVED QUESTION PAPERS =================
const solvedPaperState = { year: "all", session: "all", set: "all", activePaperId: null, verifyFilter: "all" };

function getSolvedVerify() {
  return window.WBPSC_SOLVED_VERIFY || { summary: null, byId: {} };
}

function fmtVerifyOption(letter, text) {
  const t = (text && String(text).trim()) ? String(text).trim() : "(text missing)";
  const short = t.length > 72 ? `${t.slice(0, 72)}…` : t;
  return `${letter}: ${short}`;
}

function renderDualAnswerHtml(q) {
  const v = getSolvedVerify().byId[q.id];
  const keyLetter = String.fromCharCode(65 + (q.ans ?? 0));
  const keyText = (q.options || [])[q.ans] || "";
  if (!v) {
    return `<div class="dual-answer-row">
      <div class="dual-answer-pill"><strong>Answer key:</strong> ${escapeHtml(fmtVerifyOption(keyLetter, keyText))}</div>
      <div class="dual-answer-pill unverified"><strong>Calculated:</strong> not verified yet (run verify_solved_dual_answers.py)</div>
    </div>`;
  }
  const compLetter = v.computed_letter || "—";
  const compText = v.computed_text || "";
  const status = v.status || "unverified";
  const statusCls = status === "match" ? "match-key" : status === "mismatch" ? "mismatch" : "unverified";
  const icon = status === "match" ? "✓" : status === "mismatch" ? "✗ differs" : "—";
  return `<div class="dual-answer-row">
    <div class="dual-answer-pill"><strong>Answer key:</strong> ${escapeHtml(fmtVerifyOption(v.key_letter || keyLetter, v.key_text || keyText))}</div>
    <div class="dual-answer-pill ${statusCls}"><strong>Calculated:</strong> ${compLetter === "—" ? "could not solve" : escapeHtml(fmtVerifyOption(compLetter, compText))} <em>${icon}</em></div>
  </div>`;
}

function renderSolvedVerifySummary() {
  const el = document.getElementById("solved-verify-summary");
  if (!el) return;
  const s = getSolvedVerify().summary;
  if (!s || !s.total) {
    el.innerHTML = `<p class="muted" style="margin:0;">Answer-key vs calculated comparison not loaded. Generate <code>solved_papers_verification.js</code> with <code>verify_solved_dual_answers.py</code>.</p>`;
    return;
  }
  const verified = s.match + s.mismatch;
  el.innerHTML = `
    <h3 style="margin:0 0 8px;font-size:1rem;">Answer key vs calculated answers</h3>
    <p style="margin:0 0 8px;">Independent solves compared to official PSC keys for <strong>${s.total}</strong> stored questions.</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px 16px;font-size:0.86rem;">
      <span><strong>Match:</strong> ${s.match} (${s.match_pct}%)</span>
      <span><strong>Mismatch:</strong> ${s.mismatch} (${s.mismatch_pct}%)</span>
      <span><strong>Not solved:</strong> ${s.unverified} (${s.unverified_pct}%)</span>
      <span><strong>Agreement when both known:</strong> ${s.agreement_among_verified_pct != null ? `${s.agreement_among_verified_pct}%` : "—"} (${verified} questions)</span>
    </div>
    <p class="muted" style="margin:8px 0 0;font-size:0.78rem;">Mismatches may be OCR errors, ambiguous options, or key disputes — open a paper and filter &quot;Mismatch only&quot; to review.</p>`;
}

function paperVerifyStats(questionIds) {
  const byId = getSolvedVerify().byId || {};
  const st = { match: 0, mismatch: 0, unverified: 0, total: 0 };
  questionIds.forEach(id => {
    const v = byId[id];
    if (!v) { st.unverified++; st.total++; return; }
    st.total++;
    if (v.status === "match") st.match++;
    else if (v.status === "mismatch") st.mismatch++;
    else st.unverified++;
  });
  return st;
}

function getSolvedPapersRoot() {
  return window.WBPSC_SOLVED_PAPERS || { catalog: [], questions: {} };
}

function getSolvedPaperQuestions(examKey) {
  const root = getSolvedPapersRoot();
  return (root.questions && root.questions[examKey]) || [];
}

function renderSolvedPapersCatalog() {
  const grid = document.getElementById("solved-papers-grid");
  if (!grid) return;
  const catalog = [...(getSolvedPapersRoot().catalog || [])];
  if (!catalog.length) {
    grid.innerHTML = `<p class="muted">No solved papers loaded yet. Run <code>import_solved_papers_2026.py</code> or sync from cloud.</p>`;
    return;
  }

  const years = ["all", ...new Set(catalog.map(c => String(c.year)))].sort((a, b) => (a === "all" ? -1 : b === "all" ? 1 : Number(b) - Number(a)));
  const sessions = ["all", ...new Set(catalog.map(c => String(c.session)))].sort((a, b) => (a === "all" ? -1 : Number(a) - Number(b)));
  const sets = ["all", ...new Set(catalog.map(c => c.set))].sort();

  const yearEl = document.getElementById("solved-year-filters");
  const sessEl = document.getElementById("solved-session-filters");
  const setEl = document.getElementById("solved-set-filters");
  if (yearEl && !yearEl.dataset.wired) {
    yearEl.dataset.wired = "1";
    yearEl.addEventListener("click", e => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      solvedPaperState.year = pill.dataset.solvedYear;
      yearEl.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p === pill));
      renderSolvedPapersCatalog();
    });
  }
  if (sessEl && !sessEl.dataset.wired) {
    sessEl.dataset.wired = "1";
    sessEl.addEventListener("click", e => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      solvedPaperState.session = pill.dataset.solvedSession;
      sessEl.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p === pill));
      renderSolvedPapersCatalog();
    });
  }
  if (setEl && !setEl.dataset.wired) {
    setEl.dataset.wired = "1";
    setEl.addEventListener("click", e => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      solvedPaperState.set = pill.dataset.solvedSet;
      setEl.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p === pill));
      renderSolvedPapersCatalog();
    });
  }

  if (yearEl) {
    yearEl.innerHTML = years.map(y => `<button type="button" class="pill${solvedPaperState.year === y ? " active" : ""}" data-solved-year="${y}">${y === "all" ? "All years" : y}</button>`).join("");
  }
  if (sessEl) {
    sessEl.innerHTML = sessions.map(s => `<button type="button" class="pill${solvedPaperState.session === s ? " active" : ""}" data-solved-session="${s}">${s === "all" ? "All sessions" : `Session ${s}`}</button>`).join("");
  }
  if (setEl) {
    setEl.innerHTML = sets.map(s => `<button type="button" class="pill${solvedPaperState.set === s ? " active" : ""}" data-solved-set="${s}">${s === "all" ? "All sets" : `Set ${s}`}</button>`).join("");
  }

  const filtered = catalog.filter(c => {
    if (solvedPaperState.year !== "all" && String(c.year) !== solvedPaperState.year) return false;
    if (solvedPaperState.session !== "all" && String(c.session) !== solvedPaperState.session) return false;
    if (solvedPaperState.set !== "all" && c.set !== solvedPaperState.set) return false;
    return true;
  });

  grid.innerHTML = filtered.map(p => {
    const m = p.marking || { pos: 1, neg: 0.25 };
    return `
      <div class="mode-card solved-paper-card" data-paper-id="${p.id}">
        <div class="mode-tag">${p.exam} ${p.year} • Session ${p.session}</div>
        <h4>Set ${p.set} — ${p.exam_date}</h4>
        <p>${p.sections || "MCQ paper"} • <strong>${p.question_count}</strong> Q extracted • <strong>+${m.pos} / -${m.neg}</strong></p>
        <button type="button" class="btn primary small solved-view-btn" data-paper-id="${p.id}">View solved paper</button>
        <button type="button" class="btn outline small solved-practice-btn" data-exam-key="${p.exam_key}">Practice test</button>
      </div>`;
  }).join("") || `<p class="muted">No papers match these filters.</p>`;

  grid.querySelectorAll(".solved-view-btn").forEach(btn => {
    btn.addEventListener("click", () => openSolvedPaperReader(btn.dataset.paperId));
  });
  grid.querySelectorAll(".solved-practice-btn").forEach(btn => {
    btn.addEventListener("click", () => startSolvedPaperPractice(btn.dataset.examKey));
  });

  const reader = document.getElementById("solved-paper-reader");
  if (reader && solvedPaperState.activePaperId) {
    reader.classList.remove("hidden");
  } else if (reader) {
    reader.classList.add("hidden");
  }
  renderSolvedVerifySummary();
}

function startSolvedPaperPractice(examKey) {
  const meta = (getSolvedPapersRoot().catalog || []).find(c => c.exam_key === examKey);
  const qs = [...getSolvedPaperQuestions(examKey)].sort((a, b) => (a.paper_q || 0) - (b.paper_q || 0));
  if (!qs.length) return;
  const m = meta?.marking || { pos: 1, neg: 0.25 };
  startQuiz({
    title: meta?.title || `Solved paper ${examKey}`,
    subject: "ALL",
    count: qs.length,
    pos: m.pos,
    neg: m.neg,
    mins: meta?.duration_mins || 90,
    instant: true,
    customQuestions: qs
  });
}

function openSolvedPaperReader(paperId) {
  const meta = (getSolvedPapersRoot().catalog || []).find(c => c.id === paperId);
  if (!meta) return;
  const qs = [...getSolvedPaperQuestions(meta.exam_key)].sort((a, b) => (a.paper_q || 0) - (b.paper_q || 0));
  solvedPaperState.activePaperId = paperId;
  const reader = document.getElementById("solved-paper-reader");
  const list = document.getElementById("solved-reader-list");
  if (!reader || !list) return;
  reader.classList.remove("hidden");
  document.getElementById("solved-reader-crumb").textContent = `${meta.exam} • ${meta.year} • Session ${meta.session} • Set ${meta.set}`;
  document.getElementById("solved-reader-title").textContent = meta.title;
  document.getElementById("solved-reader-meta").textContent =
    `${meta.sections || "MCQ"} • Advt ${meta.advt_no || ""} • ${qs.length} questions with official answers`;

  const pv = paperVerifyStats(qs.map(q => q.id));
  const verifyStatsEl = document.getElementById("solved-reader-verify-stats");
  if (verifyStatsEl) {
    verifyStatsEl.textContent = pv.total
      ? `This paper: ${pv.match} match, ${pv.mismatch} mismatch, ${pv.unverified} not solved — vs answer key.`
      : "";
  }

  const vf = document.getElementById("solved-verify-filters");
  if (vf) {
    const modes = [
      ["all", "All questions"],
      ["match", "Match only"],
      ["mismatch", "Mismatch only"],
      ["unverified", "Not solved"]
    ];
    vf.innerHTML = modes.map(([k, label]) =>
      `<button type="button" class="pill${solvedPaperState.verifyFilter === k ? " active" : ""}" data-solved-verify="${k}">${label}</button>`
    ).join("");
    vf.querySelectorAll(".pill").forEach(pill => {
      pill.addEventListener("click", () => {
        solvedPaperState.verifyFilter = pill.dataset.solvedVerify;
        openSolvedPaperReader(paperId);
      });
    });
  }

  const filteredQs = qs.filter(q => {
    const v = getSolvedVerify().byId[q.id];
    const st = v?.status || "unverified";
    if (solvedPaperState.verifyFilter === "all") return true;
    if (solvedPaperState.verifyFilter === "match") return st === "match";
    if (solvedPaperState.verifyFilter === "mismatch") return st === "mismatch";
    if (solvedPaperState.verifyFilter === "unverified") return st === "unverified" || !v;
    return true;
  });

  list.innerHTML = filteredQs.map(q => {
    const v = getSolvedVerify().byId[q.id];
    const opts = (q.options || []).map((opt, i) => {
      const letter = String.fromCharCode(65 + i);
      let cls = i === q.ans ? "solved-opt correct" : "solved-opt";
      if (v && v.computed === i && v.status === "mismatch") cls += " solved-opt-computed";
      const label = (opt && String(opt).trim())
        ? escapeHtml(opt)
        : `<span class="muted">(text missing in PDF scan — official key: ${letter})</span>`;
      return `<li class="${cls}"><strong>${letter}.</strong> ${label}</li>`;
    }).join("");
    const pq = q.paper_q != null ? q.paper_q : "";
    const itemCls = v?.status === "mismatch" ? "solved-q-item solved-q-mismatch" : "solved-q-item";
    return `
      <article class="${itemCls}">
        <h4>Q${pq}. <span class="solved-subject-tag">${escapeHtml(q.subject || "")}</span></h4>
        ${renderDualAnswerHtml(q)}
        <p class="solved-q-text">${escapeHtml((q.q || "").replace(/^\[[^\]]+\]\s*/, ""))}</p>
        <ol class="solved-opt-list">${opts}</ol>
        <p class="muted solved-exp">${escapeHtml(q.exp || "")}</p>
      </article>`;
  }).join("") || `<p class="muted">No questions in this filter.</p>`;
  reader.dataset.examKey = meta.exam_key;
  reader.scrollIntoView({ behavior: "smooth", block: "start" });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const solvedReaderPractice = document.getElementById("solved-reader-practice");
if (solvedReaderPractice) {
  solvedReaderPractice.addEventListener("click", () => {
    const key = document.getElementById("solved-paper-reader")?.dataset.examKey;
    if (key) startSolvedPaperPractice(key);
  });
}
const solvedReaderClose = document.getElementById("solved-reader-close");
if (solvedReaderClose) {
  solvedReaderClose.addEventListener("click", () => {
    solvedPaperState.activePaperId = null;
    document.getElementById("solved-paper-reader")?.classList.add("hidden");
    document.getElementById("solved-papers-grid")?.scrollIntoView({ behavior: "smooth" });
  });
}

renderSolvedPapersCatalog();
renderSolvedVerifySummary();

document.querySelectorAll("#pyq-filters .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#pyq-filters .pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    const f = pill.dataset.pyqFilter;
    document.querySelectorAll("#pyq-grid .mode-card").forEach(card => {
      const grp = (card.dataset.pyqGroup || "").split(/\s+/);
      card.style.display = (f === "all" || grp.includes(f)) ? "" : "none";
    });
  });
});

// ================= REPORT QUESTION BUTTON =================
const reportQBtn = document.getElementById("btn-report-q");
if (reportQBtn) {
  reportQBtn.addEventListener("click", () => {
    const q = state.quiz?.questions?.[state.quiz.idx];
    if (!q) {
      alert("No active question is available to report.");
      return;
    }
    const title = encodeURIComponent(`[Question Issue] ${q.id || "Unknown"}: ${(q.q || "").slice(0, 60)}`);
    const body = encodeURIComponent(
      `Question ID: ${q.id || "N/A"}\nSubject: ${q.subject || "N/A"}\nQuestion: ${q.q || ""}\nOptions: ${(q.options || []).join(" | ")}\nMarked Answer Index (0-3): ${q.ans}\n\nWhat looks wrong?\n`
    );
    window.open(`https://github.com/sarbeswar-haldar30/WBPSC_Exam_Trainer/issues/new?title=${title}&body=${body}`, "_blank", "noopener,noreferrer");
  });
}

// ================= EXPORT / IMPORT PROGRESS (JSON BACKUP) =================
const exportBtn = document.getElementById("btn-export-backup");
if (exportBtn) {
  exportBtn.addEventListener("click", () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      history: state.history || [],
      mastered: state.mastered || [],
      chaptersDone: state.completedChapters || [],
      targetExams: state.targetExams || [],
      studentName: localStorage.getItem("wbpsc_student_name") || ""
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wbpsc-progress-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

const importInput = document.getElementById("input-import-backup");
if (importInput) {
  importInput.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(data.history)) {
          state.history = data.history;
          localStorage.setItem("wbpsc_history", JSON.stringify(state.history));
        }
        if (Array.isArray(data.mastered)) {
          state.mastered = data.mastered;
          localStorage.setItem("wbpsc_mastered", JSON.stringify(state.mastered));
        }
        const importedChapters = Array.isArray(data.chaptersDone)
          ? data.chaptersDone
          : Array.isArray(data.completedChapters)
            ? data.completedChapters
            : null;
        if (importedChapters) {
          state.completedChapters = importedChapters;
          localStorage.setItem("wbpsc_completed_chapters", JSON.stringify(state.completedChapters));
        }
        if (Array.isArray(data.targetExams)) {
          state.targetExams = data.targetExams;
          localStorage.setItem("wbpsc_target_exams", JSON.stringify(state.targetExams));
        }
        if (typeof data.studentName === "string") {
          localStorage.setItem("wbpsc_student_name", data.studentName);
        }
        updateDashboardStats();
        renderExamTracker();
        updatePyqBestBadges();
        if (typeof renderHistory === "function") renderHistory();
        if (typeof renderSmartBanners === "function") renderSmartBanners();
        if (window.wbpscCloudPush) window.wbpscCloudPush();
        alert("Backup restored successfully!");
      } catch (err) {
        alert("Could not import backup file: invalid JSON format.");
      }
      importInput.value = "";
    };
    reader.readAsText(file);
  });
}

// ================= RESUME INTERRUPTED TEST, WRONG-ANSWER NOTEBOOK & WEAK-AREA DRILLS =================
function saveActiveQuizSnapshot() {
  const qz = state.quiz;
  if (!qz || !Array.isArray(qz.questions) || !qz.questions.length) return;
  const activeEl = document.getElementById("quiz-active");
  if (!activeEl || activeEl.classList.contains("hidden")) return;
  try {
    const snap = {
      title: qz.title,
      pos: qz.pos,
      neg: qz.neg,
      instant: qz.instant,
      idx: qz.idx,
      totalSecs: qz.totalSecs,
      secsLeft: qz.secsLeft,
      answers: qz.answers,
      marked: qz.marked,
      questions: qz.questions,
      savedAt: Date.now()
    };
    localStorage.setItem("wbpsc_active_quiz", JSON.stringify(snap));
  } catch (e) {
    console.warn("Could not save interrupted quiz:", e);
  }
}
window.addEventListener("beforeunload", saveActiveQuizSnapshot);
setInterval(saveActiveQuizSnapshot, 10000);

function renderSmartBanners() {
  const box = document.getElementById("smart-banners");
  if (!box) return;
  const cards = [];

  // 1. Resume Interrupted Test
  try {
    const snap = JSON.parse(localStorage.getItem("wbpsc_active_quiz") || "null");
    if (snap && Array.isArray(snap.questions) && snap.questions.length && (Date.now() - (snap.savedAt || 0) < 7 * 86400000)) {
      const answeredCount = (snap.answers || []).filter(a => a !== null).length;
      cards.push(`
        <div class="card" style="border-left:4px solid var(--warn);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <strong>⏸ Interrupted Test Found:</strong> ${snap.title}
            <div class="muted" style="font-size:0.84rem;">${answeredCount} / ${snap.questions.length} answered • ${Math.max(0, Math.floor((snap.secsLeft || 0) / 60))}m left</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn warn small" id="btn-resume-quiz">Resume Test</button>
            <button class="btn outline small" id="btn-discard-quiz">Discard</button>
          </div>
        </div>`);
    }
  } catch (e) {}

  // 2. Wrong-Answer Notebook
  try {
    const wrongLog = JSON.parse(localStorage.getItem("wbpsc_wrong_log") || "[]");
    if (wrongLog.length > 0) {
      cards.push(`
        <div class="card" style="border-left:4px solid var(--danger);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <strong>📕 Wrong-Answer Notebook:</strong> ${wrongLog.length} saved mistake${wrongLog.length === 1 ? "" : "s"} across tests
            <div class="muted" style="font-size:0.84rem;">Questions automatically leave the notebook once you answer them correctly.</div>
          </div>
          <button class="btn primary small" id="btn-start-wrong-nb">Practice Mistakes (${Math.min(25, wrongLog.length)}Q)</button>
        </div>`);
    }
  } catch (e) {}

  // 3. Topic-wise Weak-Area Suggestion
  try {
    const agg = {};
    (state.history || []).forEach(h => {
      if (!h.bySub) return;
      Object.entries(h.bySub).forEach(([sub, s]) => {
        if (!agg[sub]) agg[sub] = { total: 0, ok: 0 };
        agg[sub].total += (s.total || 0);
        agg[sub].ok += (s.ok || 0);
      });
    });
    const weak = Object.entries(agg)
      .filter(([, s]) => s.total >= 3)
      .map(([sub, s]) => ({ sub, pct: Math.round((s.ok / s.total) * 100), total: s.total }))
      .sort((a, b) => a.pct - b.pct)[0];
    if (weak && weak.pct < 70) {
      cards.push(`
        <div class="card" style="border-left:4px solid var(--primary);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <strong>🎯 Weak-Area Suggestion:</strong> You are at <strong>${weak.pct}%</strong> in <strong>${weak.sub}</strong> (${weak.total} Qs attempted)
            <div class="muted" style="font-size:0.84rem;">Boost your weakest subject with a focused 10-question practice drill.</div>
          </div>
          <button class="btn primary small" id="btn-weak-drill" data-sub="${weak.sub}">Start 10Q ${weak.sub} Drill</button>
        </div>`);
    }
  } catch (e) {}

  box.innerHTML = cards.join("");

  const resBtn = document.getElementById("btn-resume-quiz");
  if (resBtn) {
    resBtn.addEventListener("click", () => {
      let snap;
      try {
        snap = JSON.parse(localStorage.getItem("wbpsc_active_quiz") || "null");
      } catch (e) {
        localStorage.removeItem("wbpsc_active_quiz");
        return;
      }
      if (!snap || !Array.isArray(snap.questions) || !snap.questions.length) return;

      const questionCount = snap.questions.length;
      const safeAnswers = Array.from({ length: questionCount }, (_, i) =>
        Number.isInteger(snap.answers?.[i]) ? snap.answers[i] : null
      );
      const safeMarked = Array.from({ length: questionCount }, (_, i) =>
        Boolean(snap.marked?.[i])
      );
      const savedIndex = Number.isInteger(snap.idx) ? snap.idx : snap.index;
      const safeIdx = Math.max(0, Math.min(Number.isInteger(savedIndex) ? savedIndex : 0, questionCount - 1));
      const safeSecsLeft = Math.max(1, Number(snap.secsLeft) || 60);

      startQuiz({
        title: snap.title || "Resumed Test",
        subject: "ALL",
        count: questionCount,
        pos: Number(snap.pos) || 1,
        neg: Number(snap.neg) || 0,
        mins: Math.max(1, Math.ceil(safeSecsLeft / 60)),
        instant: Boolean(snap.instant),
        customQuestions: snap.questions
      });
      if (state.quiz.timerId) clearInterval(state.quiz.timerId);
      state.quiz.answers = safeAnswers;
      state.quiz.marked = safeMarked;
      state.quiz.idx = safeIdx;
      state.quiz.totalSecs = Number(snap.totalSecs) || safeSecsLeft;
      state.quiz.secsLeft = safeSecsLeft;
      renderQuestion();
      renderPalette();
      startTimer();
      localStorage.removeItem("wbpsc_active_quiz");
    });
  }
  const discBtn = document.getElementById("btn-discard-quiz");
  if (discBtn) {
    discBtn.addEventListener("click", () => {
      localStorage.removeItem("wbpsc_active_quiz");
      renderSmartBanners();
    });
  }
  const nbBtn = document.getElementById("btn-start-wrong-nb");
  if (nbBtn) {
    nbBtn.addEventListener("click", () => {
      const wrongLog = JSON.parse(localStorage.getItem("wbpsc_wrong_log") || "[]");
      if (!wrongLog.length) return;
      const subset = wrongLog.slice(0, 25);
      startQuiz({
        title: "Wrong-Answer Notebook",
        subject: "ALL",
        count: subset.length,
        pos: 1,
        neg: 0,
        mins: Math.max(10, subset.length),
        instant: true,
        customQuestions: subset
      });
    });
  }
  const weakBtn = document.getElementById("btn-weak-drill");
  if (weakBtn) {
    weakBtn.addEventListener("click", () => {
      const sub = weakBtn.dataset.sub;
      startQuiz({
        title: `${sub} Weak-Area Drill`,
        subject: sub,
        count: 10,
        pos: 1,
        neg: 0.25,
        mins: 12,
        instant: true
      });
    });
  }
}
renderSmartBanners();

// ================= FLASHCARD SPACED REPETITION (SRS-LITE) =================
function scheduleFlashcard(days) {
  const c = state.fcDeck && state.fcDeck[state.fcIdx];
  if (!c) return;
  const srs = JSON.parse(localStorage.getItem("wbpsc_fc_srs") || "{}");
  const nextDue = Date.now() + days * 86400000;
  srs[c.id] = { days, nextDue };
  localStorage.setItem("wbpsc_fc_srs", JSON.stringify(srs));
  const info = document.getElementById("fc-srs-info");
  if (info) {
    const dueCount = state.fcDeck.filter(card => !srs[card.id] || srs[card.id].nextDue <= Date.now()).length;
    info.textContent = `Scheduled next review in ${days} day${days === 1 ? "" : "s"} • ${dueCount} card${dueCount === 1 ? "" : "s"} due in this deck.`;
  }
  if (state.fcIdx < state.fcDeck.length - 1) {
    state.fcIdx++;
    renderFlashcard();
  }
}
const srsAgain = document.getElementById("fc-srs-again");
const srsGood = document.getElementById("fc-srs-good");
const srsEasy = document.getElementById("fc-srs-easy");
if (srsAgain) srsAgain.addEventListener("click", () => scheduleFlashcard(1));
if (srsGood) srsGood.addEventListener("click", () => scheduleFlashcard(3));
if (srsEasy) srsEasy.addEventListener("click", () => scheduleFlashcard(7));

// ================= QUESTION-BANK HEALTH DASHBOARD =================
function renderQuestionBankHealth() {
  const el = document.getElementById("qbank-health-body");
  if (!el) return;
  const bank = window.WBPSC_DATA?.questions || [];
  const pyqList = Object.values(window.WBPSC_PYQS || {}).flat();
  const solvedList = Object.values((window.WBPSC_SOLVED_PAPERS?.questions) || {}).flat();
  const all = [...bank, ...pyqList, ...solvedList];

  const bySubBank = {};
  const seenIds = new Set();
  const seenNorm = new Set();
  let dupIds = 0, dupTexts = 0, invalidAns = 0, missingExp = 0, missingOpt = 0;
  let hasBnQ = 0, missingBnOpts = 0, missingBnExp = 0, pendingBn = 0, notApplicableBn = 0, needsReviewBn = 0, originalPractice = 0;
  const subBn = {};

  all.forEach(q => {
    if (seenIds.has(q.id)) dupIds++;
    else seenIds.add(q.id);
    const n = String(q.q || "").replace(/^\[[^\]]+\]\s*/, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    if (n.length >= 15) {
      if (seenNorm.has(n)) dupTexts++;
      else seenNorm.add(n);
    }
    if (!Array.isArray(q.options) || q.options.length !== 4) missingOpt++;
    if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= (q.options?.length || 0)) invalidAns++;
    if (!q.exp || String(q.exp).trim().length < 5) missingExp++;
    if (q.source === "Original Practice Question") originalPractice++;

    const sub = q.subject || "Unknown";
    if (!subBn[sub]) subBn[sub] = { total: 0, done: 0, na: false };
    subBn[sub].total++;
    const hasQBn = Boolean(q.q_bn && /[\u0980-\u09FF]/.test(q.q_bn));
    const hasOBn = Array.isArray(q.options_bn) && q.options_bn.length === 4;
    const hasEBn = Boolean(q.exp_bn && /[\u0980-\u09FF]/.test(q.exp_bn));
    if (sub === "English") {
      notApplicableBn++;
      subBn[sub].na = true;
    } else {
      if (hasQBn) { hasBnQ++; subBn[sub].done++; }
      else pendingBn++;
      if (!hasOBn) missingBnOpts++;
      if (!hasEBn) missingBnExp++;
    }
    if (q.translationStatus === "needs_review" || q.status === "needs_review") needsReviewBn++;
  });
  bank.forEach(q => { bySubBank[q.subject] = (bySubBank[q.subject] || 0) + 1; });

  const eligibleForBn = all.length - notApplicableBn;
  const bnPct = eligibleForBn ? Math.round((hasBnQ / eligibleForBn) * 100) : 0;

  const coreTargets = ["Arithmetic", "History", "Polity", "Science"].map(s => {
    const cnt = bySubBank[s] || 0;
    const color = cnt >= 100 ? "var(--success)" : "var(--warn)";
    return `<span class="badge" style="margin:2px;border:1px solid ${color};color:${color};">${s}: ${cnt}/100</span>`;
  }).join(" ");

  const examChecks = [
    { name: "Clerkship 30Q Sprint", id: "clerkship", count: 30 },
    { name: "Clerkship 100Q Full Mock", id: "clerkship", count: 100 },
    { name: "Miscellaneous 40Q Sprint", id: "misc", count: 40 },
    { name: "Miscellaneous 100Q Full Mock", id: "misc", count: 100 },
    { name: "Food SI 40Q Sprint", id: "foodsi", count: 40 }
  ].map(ex => {
    const res = buildPresetQuestions(ex.id, ex.count);
    const ok = res.warnings.length === 0;
    return `<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.86rem;">
      <strong>${ex.name}:</strong> ${ok ? `<span style="color:var(--success);">✓ Ready (${res.questions.length}/${ex.count})</span>` : `<span style="color:var(--warn);">⚠ ${res.warnings.join(" | ")}</span>`}
    </div>`;
  }).join("");

  const subRows = Object.entries(bySubBank)
    .sort((a, b) => b[1] - a[1])
    .map(([sub, cnt]) => {
      const sb = subBn[sub] || { total: cnt, done: 0, na: false };
      const bnInfo = sb.na ? "N/A (EN)" : `${Math.round((sb.done / sb.total) * 100)}% BN`;
      return `<span class="badge" style="margin:2px;">${sub}: ${cnt} (${bnInfo})</span>`;
    })
    .join(" ");

  el.innerHTML = `
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;font-size:0.88rem;">
      <span><strong>Total:</strong> ${all.length} (${bank.length} bank + ${pyqList.length} PYQ + ${solvedList.length} solved)</span>
      <span><strong>Original Practice:</strong> ${originalPractice}</span>
      <span><strong>Needs Manual Review:</strong> ${needsReviewBn}</span>
      <span><strong>Duplicate IDs:</strong> ${dupIds}</span>
      <span><strong>Duplicate Texts (PYQ cross-sets):</strong> ${dupTexts}</span>
      <span><strong>Missing 4 Options:</strong> ${missingOpt}</span>
      <span><strong>Invalid Answers:</strong> ${invalidAns}</span>
      <span><strong>Missing Explanations:</strong> ${missingExp}</span>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;font-size:0.86rem;">
      <span><strong>Bengali Coverage (excl. EN):</strong> ${bnPct}% (${hasBnQ}/${eligibleForBn})</span>
      <span><strong>Pending BN:</strong> ${pendingBn}</span>
      <span><strong>N/A (English):</strong> ${notApplicableBn}</span>
      <span><strong>Missing BN Options:</strong> ${missingBnOpts}</span>
      <span><strong>Missing BN Explanations:</strong> ${missingBnExp}</span>
    </div>
    <div style="margin-bottom:12px;"><strong>Core 100Q Subject Targets:</strong><br/>${coreTargets}</div>
    <div style="margin-bottom:12px;"><strong>Mock Bank by Subject:</strong><br/>${subRows}</div>
    <div><strong>Exam Preset Quota Coverage:</strong>${examChecks}</div>`;
}
renderQuestionBankHealth();

// ================= PWA SERVICE WORKER =================
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

// ================= MOBILE COLLAPSIBLE NAVIGATION =================
(function () {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("topbar-drawer");
  if (!menuBtn || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "✕ Close" : "☰ Menu";
  }

  menuBtn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("open"));
  });

  drawer.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (window.innerWidth <= 768) setOpen(false);
    });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && drawer.classList.contains("open")) setOpen(false);
  });
})();
