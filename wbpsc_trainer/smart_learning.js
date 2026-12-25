// WBPSC Exam Trainer — Phase 6: Smart Learning & Personalised Revision Engine
// Pure client-side analytics & SM-2-lite spaced repetition (no paid AI API, no question mutations).

(function () {
  const LS_ATTEMPTS = "wbpsc_sl_attempts";
  const LS_SRS = "wbpsc_sl_srs";
  const LS_PREFS = "wbpsc_sl_prefs";
  const LS_DAILY = "wbpsc_sl_daily_plan";

  const MIN_RELIABLE_ATTEMPTS = 10;
  const SRS_INTERVALS = [1, 3, 7, 14, 30];
  const DAY_MS = 86400000;

  const THRESHOLDS = {
    strong: 80,
    moderate: 60,
    needsImprovement: 40
  };

  function readJson(key, fallback) {
    try {
      const val = JSON.parse(localStorage.getItem(key) || "null");
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getLang() {
    try { return (typeof state !== "undefined" && state.lang) || localStorage.getItem("wbpsc_lang") || "bi"; }
    catch (e) { return "bi"; }
  }

  function tx(en, bn) {
    const l = getLang();
    if (l === "en") return en;
    if (l === "bn") return bn;
    return `${en} / ${bn}`;
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/([A-Za-z0-9০-৯\)\]])\^(-?\d+|[A-Za-z])/g, '$1<sup class="math-sup">$2</sup>')
      .replace(/=>/g, "⇒");
  }

  function getQuestionMap() {
    const map = new Map();
    const bank = (window.WBPSC_DATA && window.WBPSC_DATA.questions) || [];
    bank.forEach(q => { if (q && q.id) map.set(q.id, q); });
    Object.values(window.WBPSC_PYQS || {}).forEach(list => {
      (list || []).forEach(q => { if (q && q.id && !map.has(q.id)) map.set(q.id, q); });
    });
    return map;
  }

  // Classify subject/topic accuracy strictly using actual attempt counts
  function classifyPerformance(correct, total) {
    if (total < MIN_RELIABLE_ATTEMPTS) {
      return { key: "insufficient", label: tx("Insufficient Data", "অপর্যাপ্ত তথ্য"), color: "var(--muted)" };
    }
    const acc = Math.round((correct / total) * 100);
    if (acc >= THRESHOLDS.strong) return { key: "strong", label: tx("Strong", "শক্তিশালী"), color: "var(--success)" };
    if (acc >= THRESHOLDS.moderate) return { key: "moderate", label: tx("Moderate", "মাঝারি"), color: "var(--primary)" };
    if (acc >= THRESHOLDS.needsImprovement) return { key: "needs_improvement", label: tx("Needs Improvement", "উন্নতি প্রয়োজন"), color: "var(--warn)" };
    return { key: "weak", label: tx("Weak", "দুর্বল"), color: "var(--danger)" };
  }

  // Spaced repetition schedule update for one question attempt
  function nextSrsState(prev, isCorrect, selectedAns, nowTs) {
    const p = prev || { mistakes: 0, streak: 0, intervalDays: 1, nextDue: nowTs, mastered: false };
    if (isCorrect) {
      const nextStreak = (p.streak || 0) + 1;
      const idx = Math.min(nextStreak, SRS_INTERVALS.length - 1);
      const intervalDays = SRS_INTERVALS[idx];
      return {
        mistakes: p.mistakes || 0,
        streak: nextStreak,
        intervalDays,
        lastAttempt: nowTs,
        nextDue: nowTs + intervalDays * DAY_MS,
        lastSelected: selectedAns,
        lastCorrect: true,
        mastered: nextStreak >= 3
      };
    }
    return {
      mistakes: (p.mistakes || 0) + 1,
      streak: 0,
      intervalDays: 1,
      lastAttempt: nowTs,
      nextDue: nowTs + 1 * DAY_MS,
      lastSelected: selectedAns,
      lastCorrect: false,
      mastered: false
    };
  }

  function recordTest(quiz) {
    if (!quiz || !Array.isArray(quiz.questions)) return;
    const nowTs = Date.now();
    const attempts = readJson(LS_ATTEMPTS, []);
    const srs = readJson(LS_SRS, {});

    quiz.questions.forEach((q, i) => {
      const sel = quiz.answers?.[i];
      if (sel === null || sel === undefined || !q || !q.id) return;
      const ok = sel === q.ans;
      attempts.push({
        ts: nowTs,
        id: q.id,
        subject: q.subject || "General",
        topic: q.topic || q.subject || "General",
        ok,
        sel
      });
      srs[q.id] = nextSrsState(srs[q.id], ok, sel, nowTs);
    });

    // Keep last 4,000 individual attempt events for fast browser performance
    writeJson(LS_ATTEMPTS, attempts.slice(-4000));
    writeJson(LS_SRS, srs);
    syncWithSupabase();
  }

  function computeAnalytics(attempts, srs) {
    const nowTs = Date.now();
    let total = 0, correct = 0;
    const bySub = {};
    const byTopic = {};
    const daysActive = new Set();

    let curWeekTotal = 0, curWeekOk = 0, prevWeekTotal = 0, prevWeekOk = 0;
    const oneWeek = 7 * DAY_MS;

    function localDayKey(tsOrDate) {
      const d = tsOrDate instanceof Date ? tsOrDate : new Date(tsOrDate);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    }

    attempts.forEach(a => {
      total++;
      if (a.ok) correct++;
      const sub = a.subject || "General";
      if (!bySub[sub]) bySub[sub] = { sub, total: 0, ok: 0 };
      bySub[sub].total++;
      if (a.ok) bySub[sub].ok++;

      const tKey = `${sub} — ${a.topic || sub}`;
      if (!byTopic[tKey]) byTopic[tKey] = { label: tKey, sub, topic: a.topic || sub, total: 0, ok: 0 };
      byTopic[tKey].total++;
      if (a.ok) byTopic[tKey].ok++;

      if (a.ts) {
        daysActive.add(localDayKey(a.ts));
        const age = nowTs - a.ts;
        if (age <= oneWeek) {
          curWeekTotal++;
          if (a.ok) curWeekOk++;
        } else if (age <= 2 * oneWeek) {
          prevWeekTotal++;
          if (a.ok) prevWeekOk++;
        }
      }
    });

    const subjects = Object.values(bySub).map(s => ({
      ...s,
      wrong: s.total - s.ok,
      acc: s.total ? Math.round((s.ok / s.total) * 100) : 0,
      cls: classifyPerformance(s.ok, s.total)
    })).sort((a, b) => a.acc - b.acc);

    const topics = Object.values(byTopic)
      .filter(t => t.total >= 3)
      .map(t => ({ ...t, acc: Math.round((t.ok / t.total) * 100) }))
      .sort((a, b) => a.acc - b.acc);

    const srsEntries = Object.entries(srs);
    const dueIds = srsEntries
      .filter(([, r]) => !r.mastered && (r.mistakes > 0 || !r.lastCorrect) && (r.nextDue || 0) <= nowTs)
      .sort((a, b) => (b[1].mistakes - a[1].mistakes) || ((a[1].nextDue || 0) - (b[1].nextDue || 0)))
      .map(([id]) => id);
    const repeatedIds = srsEntries
      .filter(([, r]) => (r.mistakes || 0) >= 2 && !r.mastered)
      .map(([id]) => id);

    // Consecutive study streak ending today (or yesterday) in local timezone
    let streak = 0;
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    if (!daysActive.has(localDayKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (daysActive.has(localDayKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    const curAcc = curWeekTotal >= 5 ? Math.round((curWeekOk / curWeekTotal) * 100) : null;
    const prevAcc = prevWeekTotal >= 5 ? Math.round((prevWeekOk / prevWeekTotal) * 100) : null;
    let trend = { label: tx("Insufficient Data", "অপর্যাপ্ত তথ্য"), color: "var(--muted)" };
    if (curAcc !== null && prevAcc !== null) {
      const diff = curAcc - prevAcc;
      if (diff >= 3) trend = { label: `${tx("Improving", "উন্নতি হচ্ছে")} (+${diff}%)`, color: "var(--success)" };
      else if (diff <= -3) trend = { label: `${tx("Declining", "অবনতি")} (${diff}%)`, color: "var(--danger)" };
      else trend = { label: `${tx("Stable", "স্থিতিশীল")} (${diff >= 0 ? "+" : ""}${diff}%)`, color: "var(--primary)" };
    }

    const overallAcc = total ? Math.round((correct / total) * 100) : 0;
    const volumeScore = Math.min(100, Math.round((total / 300) * 100));
    // Transparent weighted preparation index (NOT a passing probability!)
    const prepScore = total ? Math.round(overallAcc * 0.6 + volumeScore * 0.4) : 0;

    return {
      total, correct, wrong: total - correct, overallAcc, prepScore,
      subjects, weakestTopics: topics.slice(0, 3),
      dueIds, repeatedIds, streak,
      curAcc, prevAcc, curWeekTotal, prevWeekTotal, trend
    };
  }

  function buildDailyPlan(analytics, dailyMins) {
    const today = new Date().toISOString().slice(0, 10);
    const saved = readJson(LS_DAILY, null);
    if (saved && saved.date === today && saved.dailyMins === dailyMins && Array.isArray(saved.tasks)) {
      return saved;
    }

    const scale = dailyMins / 60;
    const revCount = Math.min(analytics.dueIds.length, Math.max(5, Math.round(15 * scale)));
    const weakSubs = analytics.subjects.filter(s => s.total >= MIN_RELIABLE_ATTEMPTS && s.acc < THRESHOLDS.moderate);
    const targetSub1 = (weakSubs[0] && weakSubs[0].sub) || "History";
    const targetSub2 = (weakSubs[1] && weakSubs[1].sub) || "Polity";

    const tasks = [];
    if (revCount > 0) {
      tasks.push({ id: "rev", title: `${tx("Revision Queue", "পুনরাবৃত্তি তালিকা")}: ${revCount}Q`, type: "revision", count: revCount, done: false });
    }
    tasks.push({ id: "sub1", title: `${targetSub1} ${tx("Practice", "অনুশীলন")}: ${Math.round(15 * scale)}Q`, type: "subject", subject: targetSub1, count: Math.max(5, Math.round(15 * scale)), done: false });
    tasks.push({ id: "sub2", title: `${targetSub2} ${tx("Practice", "অনুশীলন")}: ${Math.round(12 * scale)}Q`, type: "subject", subject: targetSub2, count: Math.max(5, Math.round(12 * scale)), done: false });
    tasks.push({ id: "arith", title: `Arithmetic ${tx("Drill", "ড্রিল")}: ${Math.round(10 * scale)}Q`, type: "subject", subject: "Arithmetic", count: Math.max(5, Math.round(10 * scale)), done: false });
    if (dailyMins >= 60) {
      tasks.push({ id: "mock", title: `${tx("Timed Quick Mock", "দ্রুত মক টেস্ট")}: ${dailyMins >= 90 ? 30 : 20}Q`, type: "mock", count: dailyMins >= 90 ? 30 : 20, done: false });
    }

    const plan = { date: today, dailyMins, tasks };
    writeJson(LS_DAILY, plan);
    return plan;
  }

  function render() {
    const container = document.getElementById("smart-learning-body");
    if (!container) return;

    const attempts = readJson(LS_ATTEMPTS, []);
    const srs = readJson(LS_SRS, {});
    const prefs = readJson(LS_PREFS, { dailyMins: 60 });
    const analytics = computeAnalytics(attempts, srs);
    const plan = buildDailyPlan(analytics, prefs.dailyMins || 60);
    const qMap = getQuestionMap();

    const completedTasks = plan.tasks.filter(t => t.done).length;
    const planPct = plan.tasks.length ? Math.round((completedTasks / plan.tasks.length) * 100) : 0;

    // Subject rows
    const subHtml = analytics.subjects.length
      ? analytics.subjects.map(s => `
        <div class="sl-row">
          <div style="min-width:130px;"><strong>${esc(s.sub)}</strong><div class="muted" style="font-size:0.78rem;">${s.ok}/${s.total} (${s.acc}%)</div></div>
          <div class="sl-bar-wrap"><div class="sl-bar" style="width:${s.acc}%;background:${s.cls.color};"></div></div>
          <span class="badge" style="color:${s.cls.color};border:1px solid ${s.cls.color};">${esc(s.cls.label)}</span>
        </div>`).join("")
      : `<p class="muted" style="margin:0;">${tx("Attempt any quiz or drill to unlock subject-wise performance analysis.", "বিষয়ভিত্তিক বিশ্লেষণ দেখতে যেকোনো মক টেস্ট বা ড্রিল দিন।")}</p>`;

    // Daily tasks
    const tasksHtml = plan.tasks.map(t => `
      <div class="sl-task ${t.done ? "is-done" : ""}">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;">
          <input type="checkbox" class="sl-task-chk" data-tid="${esc(t.id)}" ${t.done ? "checked" : ""} />
          <span>${esc(t.title)}</span>
        </label>
        <button class="btn primary small sl-task-start" data-tid="${esc(t.id)}">${tx("Start", "শুরু")}</button>
      </div>`).join("");

    // Mistake notebook filter
    const nbSub = document.getElementById("sl-nb-subject")?.value || "ALL";
    const nbSearch = (document.getElementById("sl-nb-search")?.value || "").toLowerCase().trim();
    const mistakes = Object.entries(srs)
      .filter(([, r]) => (r.mistakes || 0) > 0 && !r.mastered)
      .map(([id, r]) => ({ id, r, q: qMap.get(id) }))
      .filter(it => it.q)
      .filter(it => nbSub === "ALL" || it.q.subject === nbSub)
      .filter(it => !nbSearch || `${it.id} ${it.q.q || ""} ${it.q.topic || ""}`.toLowerCase().includes(nbSearch))
      .sort((a, b) => (b.r.mistakes - a.r.mistakes) || ((a.r.nextDue || 0) - (b.r.nextDue || 0)));

    const nbHtml = mistakes.length
      ? mistakes.slice(0, 30).map(it => {
          const dueDate = it.r.nextDue ? new Date(it.r.nextDue).toISOString().slice(0, 10) : "Now";
          const lastDate = it.r.lastAttempt ? new Date(it.r.lastAttempt).toISOString().slice(0, 10) : "-";
          const qText = getLang() === "bn" && it.q.q_bn ? it.q.q_bn : it.q.q;
          return `
            <div class="sl-mistake-card">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <div><span class="badge">${esc(it.id)}</span> <span class="badge">${esc(it.q.subject)}</span> <span class="badge" style="color:var(--danger);">${tx("Mistakes", "ভুল")}: ${it.r.mistakes}</span></div>
                <div class="muted" style="font-size:0.78rem;">${tx("Last", "শেষ")}: ${lastDate} • ${tx("Next Review", "পরবর্তী রিভিশন")}: <strong>${dueDate}</strong></div>
              </div>
              <div style="margin:6px 0;font-weight:600;font-size:0.9rem;">${esc(qText)}</div>
              <div class="muted" style="font-size:0.82rem;"><strong>${tx("Answer", "উত্তর")}:</strong> ${esc((it.q.options || [])[it.q.ans] || "")} — ${esc(it.q.exp || "")}</div>
              <div style="margin-top:6px;">
                <button class="btn success small sl-nb-master" data-id="${esc(it.id)}">✓ ${tx("Mark Mastered", "আয়ত্ত হয়েছে")}</button>
              </div>
            </div>`;
        }).join("")
      : `<p class="muted" style="margin:0;">${tx("No active mistakes in this filter. Keep practicing!", "এই ফিল্টারে কোনো সক্রিয় ভুল প্রশ্ন নেই।")}</p>`;

    const firstTimeBanner = analytics.total === 0
      ? `
      <div class="card" style="border-left:4px solid var(--primary);margin-bottom:16px;">
        <h3 style="margin:0 0 6px;">${tx("Welcome to Smart Learning!", "স্মার্ট লার্নিংয়ে স্বাগতম!")}</h3>
        <p style="margin:0 0 10px;font-size:0.9rem;">
          ${tx(
            "Complete your first quiz or practice drill to unlock personalised weak-area detection, your Mistake Notebook, spaced-repetition scheduling, and weekly trend tracking. Reliable subject classifications require at least 10 attempted questions per subject.",
            "ব্যক্তিগত দুর্বল বিষয় শনাক্তকরণ, ভুলের নোটবুক, স্পেসড রিপিটিশন এবং সাপ্তাহিক উন্নতির বিশ্লেষণ চালু করতে আপনার প্রথম কুইজ বা অনুশীলন শেষ করুন। প্রতিটি বিষয়ে নির্ভরযোগ্য বিশ্লেষণের জন্য ন্যূনতম ১০টি প্রশ্ন সমাধান করা প্রয়োজন।"
          )}
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn primary small" id="sl-first-start">${tx("Start 10Q Practice Session", "১০টি প্রশ্নের অনুশীলন শুরু করুন")}</button>
          <span class="muted" style="font-size:0.78rem;">${tx("Saved locally on this browser.", "এই ব্রাউজারে লোকালি সংরক্ষিত হয়।")}</span>
        </div>
      </div>`
      : "";

    container.innerHTML = `
      ${firstTimeBanner}
      <div class="hero-stats" style="margin-bottom:16px;flex-wrap:wrap;">
        <div class="stat-pill"><span>${analytics.prepScore}%</span><small>${tx("Prep Index*", "প্রস্তুতি সূচক*")}</small></div>
        <div class="stat-pill"><span>${analytics.total}</span><small>${tx("Attempts", "মোট চেষ্টা")}</small></div>
        <div class="stat-pill"><span>${analytics.dueIds.length}</span><small>${tx("Due Revision", "রিভিশন বাকি")}</small></div>
        <div class="stat-pill"><span>${analytics.repeatedIds.length}</span><small>${tx("Repeated Mistakes", "বারবার ভুল")}</small></div>
        <div class="stat-pill"><span>${analytics.streak}d</span><small>${tx("Study Streak", "ধারাবাহিকতা")}</small></div>
      </div>
      <p class="muted" style="font-size:0.78rem;margin:-8px 0 14px;">* ${tx("Formula: 60% weighted accuracy + 40% practice volume (capped at 300 Qs). This is a study indicator, not a passing probability.", "সূত্র: ৬০% নির্ভুলতা + ৪০% অনুশীলন সংখ্যা (সর্বোচ্চ ৩০০ প্রশ্ন)। এটি পরীক্ষার পাসের সম্ভাব্যতা নয়।")}</p>

      <div class="sl-two-col">
        <div class="card">
          <div class="review-header" style="margin-bottom:10px;">
            <h3 style="margin:0;">${tx("Today's Study Plan", "আজকের পড়ার পরিকল্পনা")} (${planPct}%)</h3>
            <select id="sl-daily-mins" style="max-width:130px;">
              ${[30, 60, 90, 120].map(m => `<option value="${m}" ${m === prefs.dailyMins ? "selected" : ""}>${m} min/day</option>`).join("")}
            </select>
          </div>
          ${tasksHtml}
        </div>
        <div class="card">
          <h3 style="margin:0 0 8px;">${tx("Weekly Improvement", "সাপ্তাহিক উন্নতি")}</h3>
          <div style="font-size:0.9rem;margin-bottom:8px;">
            ${tx("Status", "অবস্থা")}: <strong style="color:${analytics.trend.color};">${analytics.trend.label}</strong>
          </div>
          <div class="muted" style="font-size:0.84rem;margin-bottom:12px;">
            ${tx("This week", "এই সপ্তাহ")}: <strong>${analytics.curAcc !== null ? analytics.curAcc + "%" : "—"}</strong> (${analytics.curWeekTotal} Qs) •
            ${tx("Last week", "গত সপ্তাহ")}: <strong>${analytics.prevAcc !== null ? analytics.prevAcc + "%" : "—"}</strong> (${analytics.prevWeekTotal} Qs)
          </div>
          <h4 style="margin:8px 0 6px;">${tx("Weakest Topics (min 3 attempts)", "দুর্বলতম বিষয়সমূহ")}</h4>
          ${analytics.weakestTopics.length
            ? analytics.weakestTopics.map(t => `<div style="font-size:0.85rem;padding:4px 0;border-bottom:1px solid var(--border);"><strong>${esc(t.label)}</strong> — ${t.acc}% (${t.ok}/${t.total})</div>`).join("")
            : `<p class="muted" style="font-size:0.84rem;margin:0;">${tx("Attempt more topic questions to detect weak topics.", "দুর্বল টপিক চিহ্নিত করতে আরও প্রশ্ন সমাধান করুন।")}</p>`}
        </div>
      </div>

      <div class="card" style="margin-top:16px;">
        <h3 style="margin:0 0 10px;">${tx("Subject-wise Performance (min 10 attempts to classify)", "বিষয়ভিত্তিক দক্ষতা (ন্যূনতম ১০টি প্রশ্ন)")}</h3>
        ${subHtml}
      </div>

      <div class="card" style="margin-top:16px;">
        <div class="review-header" style="margin-bottom:10px;">
          <h3 style="margin:0;">${tx("Mistake Notebook", "ভুলের নোটবুক")} (${mistakes.length})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" id="sl-nb-search" value="${esc(nbSearch)}" placeholder="Search..." style="max-width:160px;" />
            <select id="sl-nb-subject" style="max-width:160px;">
              <option value="ALL">${tx("All Subjects", "সব বিষয়")}</option>
              ${["History", "Geography", "Polity", "Science", "WB_GK", "Arithmetic", "English", "Bengali"].map(s => `<option value="${s}" ${s === nbSub ? "selected" : ""}>${s}</option>`).join("")}
            </select>
            <button class="btn primary small" id="sl-nb-practice">${tx("Practice Mistakes", "ভুলগুলি অনুশীলন করুন")}</button>
          </div>
        </div>
        ${nbHtml}
      </div>
    `;

    // Wire events
    document.getElementById("sl-first-start")?.addEventListener("click", () => {
      if (typeof startQuiz === "function") {
        startQuiz({ title: "First Smart Practice (10Q)", subject: "ALL", count: 10, pos: 1, neg: 0.25, mins: 12, instant: true });
      }
    });
    document.getElementById("sl-daily-mins")?.addEventListener("change", e => {
      const m = parseInt(e.target.value, 10) || 60;
      writeJson(LS_PREFS, { dailyMins: m });
      localStorage.removeItem(LS_DAILY);
      render();
    });
    container.querySelectorAll(".sl-task-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        const t = plan.tasks.find(x => x.id === chk.dataset.tid);
        if (t) { t.done = chk.checked; writeJson(LS_DAILY, plan); render(); }
      });
    });
    container.querySelectorAll(".sl-task-start").forEach(btn => {
      btn.addEventListener("click", () => {
        const t = plan.tasks.find(x => x.id === btn.dataset.tid);
        if (!t || typeof startQuiz !== "function") return;
        if (t.type === "revision") {
          const qs = analytics.dueIds.slice(0, t.count).map(id => qMap.get(id)).filter(Boolean);
          if (qs.length) startQuiz({ title: "Smart Revision Queue", subject: "ALL", count: qs.length, pos: 1, neg: 0, mins: Math.max(10, qs.length), instant: true, customQuestions: qs });
        } else if (t.type === "mock") {
          startQuiz({ title: "Daily Quick Mock", subject: "ALL", count: t.count, pos: 1, neg: 0.25, mins: Math.max(15, t.count), instant: false });
        } else {
          startQuiz({ title: `${t.subject} Study Plan Drill`, subject: t.subject, count: t.count, pos: 1, neg: 0.25, mins: Math.max(10, t.count), instant: true });
        }
      });
    });
    document.getElementById("sl-nb-subject")?.addEventListener("change", render);
    document.getElementById("sl-nb-search")?.addEventListener("input", render);
    document.getElementById("sl-nb-practice")?.addEventListener("click", () => {
      const qs = mistakes.slice(0, 25).map(m => m.q);
      if (!qs.length || typeof startQuiz !== "function") return;
      startQuiz({ title: "Mistake Notebook Drill", subject: "ALL", count: qs.length, pos: 1, neg: 0, mins: Math.max(10, qs.length), instant: true, customQuestions: qs });
    });
    container.querySelectorAll(".sl-nb-master").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (srs[id]) { srs[id].mastered = true; writeJson(LS_SRS, srs); render(); }
      });
    });
    if (typeof window.typesetMath === "function") window.typesetMath(container);
  }

  function getSbClient() {
    try {
      if (window.wbpscSupabaseClient) return window.wbpscSupabaseClient;
      const cfg = window.WBPSC_SUPABASE_CONFIG;
      if (cfg && cfg.url && cfg.anonKey && window.supabase && typeof window.supabase.createClient === "function") {
        window.wbpscSupabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
        return window.wbpscSupabaseClient;
      }
    } catch (e) {}
    return null;
  }

  let syncStatusText = "Local only";
  let syncStatusColor = "var(--muted)";

  function setSyncBadge(text, color) {
    syncStatusText = text;
    syncStatusColor = color || "var(--muted)";
    const el = document.getElementById("sl-sync-status");
    if (el) {
      el.textContent = text;
      el.style.color = syncStatusColor;
      el.style.borderColor = syncStatusColor;
    }
  }

  // Pure conflict-safe merge: never wipes valid local records with empty cloud records, zero duplicates.
  function mergeSmartState(local, cloud) {
    const l = local || {};
    const c = cloud || {};

    // 1. Attempts: deduplicate by stable key ts|id|sel, sort ascending, cap 4000
    const attMap = new Map();
    [...(Array.isArray(c.attempts) ? c.attempts : []), ...(Array.isArray(l.attempts) ? l.attempts : [])].forEach(a => {
      if (!a || !a.id) return;
      const key = `${a.ts || 0}|${a.id}|${a.sel ?? ""}`;
      if (!attMap.has(key)) attMap.set(key, a);
    });
    const mergedAttempts = Array.from(attMap.values())
      .sort((a, b) => (a.ts || 0) - (b.ts || 0))
      .slice(-4000);

    // 2. SRS schedule: newest lastAttempt wins per question ID
    const mergedSrs = { ...(c.srs || {}) };
    Object.entries(l.srs || {}).forEach(([id, lRec]) => {
      const cRec = mergedSrs[id];
      if (!cRec) {
        mergedSrs[id] = lRec;
      } else {
        const lTs = lRec.lastAttempt || 0;
        const cTs = cRec.lastAttempt || 0;
        if (lTs > cTs || (lTs === cTs && (lRec.mistakes || 0) + (lRec.streak || 0) >= (cRec.mistakes || 0) + (cRec.streak || 0))) {
          mergedSrs[id] = lRec;
        }
      }
    });

    // 3. Daily plan: newer date wins; if same date, union done=true
    let mergedPlan = l.dailyPlan || c.dailyPlan || null;
    if (l.dailyPlan && c.dailyPlan) {
      if (l.dailyPlan.date > c.dailyPlan.date) {
        mergedPlan = l.dailyPlan;
      } else if (c.dailyPlan.date > l.dailyPlan.date) {
        mergedPlan = c.dailyPlan;
      } else {
        const cDone = new Map((c.dailyPlan.tasks || []).map(t => [t.id, Boolean(t.done)]));
        mergedPlan = {
          ...l.dailyPlan,
          tasks: (l.dailyPlan.tasks || []).map(t => ({ ...t, done: Boolean(t.done || cDone.get(t.id)) }))
        };
      }
    }

    // 4. Preferences: preserve valid local dailyMins if set
    const mergedPrefs = {
      dailyMins: (l.prefs && l.prefs.dailyMins) || (c.prefs && c.prefs.dailyMins) || 60
    };

    return { attempts: mergedAttempts, srs: mergedSrs, dailyPlan: mergedPlan, prefs: mergedPrefs };
  }

  let syncInFlight = false;
  async function syncWithSupabase() {
    if (syncInFlight) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setSyncBadge("Offline", "var(--warn)");
      return;
    }
    const sb = getSbClient();
    if (!sb) {
      setSyncBadge("Login required", "var(--muted)");
      return;
    }
    syncInFlight = true;
    try {
      const { data: sessionData } = await sb.auth.getSession();
      const user = sessionData?.session?.user || null;
      if (!user) {
        setSyncBadge("Login required", "var(--muted)");
        return;
      }

      setSyncBadge("Syncing...", "var(--primary)");
      const { data: remote, error: readErr } = await sb
        .from("smart_learning_state")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (readErr) {
        setSyncBadge(`Sync failed (${readErr.code || "read"})`, "var(--danger)");
        return;
      }

      const localState = {
        attempts: readJson(LS_ATTEMPTS, []),
        srs: readJson(LS_SRS, {}),
        prefs: readJson(LS_PREFS, { dailyMins: 60 }),
        dailyPlan: readJson(LS_DAILY, null)
      };
      const cloudState = remote ? {
        attempts: remote.attempts || [],
        srs: remote.srs_schedule || {},
        prefs: remote.preferences || { dailyMins: 60 },
        dailyPlan: remote.daily_plan || null
      } : {};

      const merged = mergeSmartState(localState, cloudState);

      const { error: upErr } = await sb.from("smart_learning_state").upsert({
        user_id: user.id,
        attempts: merged.attempts,
        srs_schedule: merged.srs,
        preferences: merged.prefs,
        daily_plan: merged.dailyPlan,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });

      if (upErr) {
        setSyncBadge(`Sync failed (${upErr.code || "write"})`, "var(--danger)");
        return;
      }

      writeJson(LS_ATTEMPTS, merged.attempts);
      writeJson(LS_SRS, merged.srs);
      writeJson(LS_PREFS, merged.prefs);
      if (merged.dailyPlan) writeJson(LS_DAILY, merged.dailyPlan);

      setSyncBadge("Synced", "var(--success)");
      if (document.getElementById("view-smart")?.classList.contains("active")) {
        render();
      }
    } catch (err) {
      setSyncBadge("Sync failed", "var(--danger)");
    } finally {
      syncInFlight = false;
    }
  }

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("online", () => { syncWithSupabase(); });
    window.addEventListener("offline", () => { setSyncBadge("Offline", "var(--warn)"); });
  }

  // Expose API & unit-testable pure functions
  window.wbpscSmartLearning = {
    recordTest, computeAnalytics, classifyPerformance, nextSrsState, buildDailyPlan,
    mergeSmartState, syncWithSupabase, render
  };
})();
