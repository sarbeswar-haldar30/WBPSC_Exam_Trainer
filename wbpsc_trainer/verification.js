// WBPSC Exam Trainer — Phase 5: Question Verification & Quality Control Module
// Non-destructive local review workflow with independent translation checks & revision audit trail.

(function () {
  const LS_VERIFY = "wbpsc_verification_log";
  const LS_AUDIT = "wbpsc_revision_audit";

  const STATUS_LABELS = {
    needs_review: "Needs Review",
    verified: "Verified",
    incorrect_answer: "Incorrect Answer",
    incorrect_explanation: "Incorrect Explanation",
    incorrect_translation: "Incorrect Translation",
    needs_revision: "Needs Revision",
    rejected: "Rejected"
  };

  let vLog = {};
  let auditTrail = [];
  let filteredList = [];
  let currentIdx = 0;

  try { vLog = JSON.parse(localStorage.getItem(LS_VERIFY) || "{}"); } catch (e) { vLog = {}; }
  try { auditTrail = JSON.parse(localStorage.getItem(LS_AUDIT) || "[]"); } catch (e) { auditTrail = []; }

  function getAllQuestions() {
    const bank = (window.WBPSC_DATA && window.WBPSC_DATA.questions) || [];
    const pyqs = Object.entries(window.WBPSC_PYQS || {}).flatMap(([k, list]) =>
      (list || []).map(q => ({ ...q, _pyqKey: k, _origin: "pyq" }))
    );
    return [...bank.map(q => ({ ...q, _origin: "bank" })), ...pyqs];
  }

  function getRecord(q) {
    if (vLog[q.id]) return vLog[q.id];
    return {
      status: q.status || "needs_review",
      reviewer: "",
      reviewedAt: null,
      notes: "",
      answerVerified: false,
      explanationVerified: false,
      translationVerification: {
        question: q.subject === "English" ? "not_applicable" : (q.q_bn ? "needs_review" : "missing"),
        options: q.subject === "English" ? "not_applicable" : (Array.isArray(q.options_bn) && q.options_bn.length === 4 ? "needs_review" : "missing"),
        explanation: q.subject === "English" ? "not_applicable" : (q.exp_bn ? "needs_review" : "missing")
      }
    };
  }

  function saveState() {
    localStorage.setItem(LS_VERIFY, JSON.stringify(vLog));
    localStorage.setItem(LS_AUDIT, JSON.stringify(auditTrail.slice(0, 500)));
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyFilters() {
    const all = getAllQuestions();
    const search = (document.getElementById("qc-search")?.value || "").trim().toLowerCase();
    const sub = document.getElementById("qc-filter-subject")?.value || "ALL";
    const status = document.getElementById("qc-filter-status")?.value || "ALL";
    const onlyMissingBn = Boolean(document.getElementById("qc-filter-missing-bn")?.checked);

    filteredList = all.filter(q => {
      if (sub !== "ALL" && q.subject !== sub) return false;
      const rec = getRecord(q);
      if (status !== "ALL" && rec.status !== status) return false;
      if (onlyMissingBn) {
        if (q.subject === "English") return false;
        const hasBn = Boolean(q.q_bn && /[\u0980-\u09FF]/.test(q.q_bn));
        if (hasBn) return false;
      }
      if (search) {
        const hay = `${q.id || ""} ${q.topic || ""} ${q.q || ""} ${q.q_bn || ""}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (currentIdx >= filteredList.length) currentIdx = Math.max(0, filteredList.length - 1);
    renderCurrent();
    renderSummary();
  }

  function renderSummary() {
    const el = document.getElementById("qc-summary");
    if (!el) return;
    const all = getAllQuestions();
    const counts = {};
    Object.keys(STATUS_LABELS).forEach(k => { counts[k] = 0; });
    all.forEach(q => {
      const st = getRecord(q).status || "needs_review";
      counts[st] = (counts[st] || 0) + 1;
    });
    el.innerHTML = Object.entries(STATUS_LABELS).map(([k, label]) =>
      `<span class="badge" style="margin:2px;">${label}: <strong>${counts[k] || 0}</strong></span>`
    ).join(" ") + ` <span class="muted" style="font-size:0.82rem;margin-left:6px;">Showing ${filteredList.length} matching • ${auditTrail.length} revision log entries</span>`;
  }

  function renderCurrent() {
    const card = document.getElementById("qc-card");
    if (!card) return;
    if (!filteredList.length) {
      card.innerHTML = `<p class="muted" style="margin:0;">No questions match the current filters.</p>`;
      return;
    }

    const q = filteredList[currentIdx];
    const rec = getRecord(q);
    const tv = rec.translationVerification || {};
    const optsEn = q.options || [];
    const optsBn = Array.isArray(q.options_bn) && q.options_bn.length === 4 ? q.options_bn : [];
    const isEnSubject = q.subject === "English";

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <div>
          <span class="badge">${esc(q.id)}</span>
          <span class="badge">${esc(q.subject)}</span>
          ${q.topic ? `<span class="badge">${esc(q.topic)}</span>` : ""}
          ${q.difficulty ? `<span class="badge">${esc(q.difficulty)}</span>` : ""}
          <span class="badge" style="border:1px solid var(--primary);">${esc(STATUS_LABELS[rec.status] || rec.status)}</span>
        </div>
        <div class="muted" style="font-size:0.82rem;">Item ${currentIdx + 1} / ${filteredList.length} • Source: ${esc(q.source || (q._origin === "pyq" ? "PYQ Archive" : "Question Bank"))}</div>
      </div>

      <div class="qc-grid">
        <div class="qc-col">
          <div class="muted" style="font-size:0.78rem;margin-bottom:4px;">ENGLISH</div>
          <div style="font-weight:600;margin-bottom:8px;">${esc(q.q)}</div>
          <div class="qc-opts">
            ${optsEn.map((o, i) => `<div class="qc-opt ${i === q.ans ? "is-ans" : ""}">${String.fromCharCode(65 + i)}. ${esc(o)}${i === q.ans ? " ✓" : ""}</div>`).join("")}
          </div>
          <div class="feedback-box" style="margin-top:8px;font-size:0.84rem;"><strong>Explanation:</strong> ${esc(q.exp || "Missing")}</div>
        </div>
        <div class="qc-col">
          <div class="muted" style="font-size:0.78rem;margin-bottom:4px;">বাংলা (BENGALI)</div>
          <div style="font-weight:600;margin-bottom:8px;">${esc(q.q_bn || (isEnSubject ? "N/A — English assessment item" : "— Pending translation —"))}</div>
          <div class="qc-opts">
            ${optsBn.length === 4
              ? optsBn.map((o, i) => `<div class="qc-opt ${i === q.ans ? "is-ans" : ""}">${String.fromCharCode(65 + i)}. ${esc(o)}${i === q.ans ? " ✓" : ""}</div>`).join("")
              : `<div class="muted" style="font-size:0.84rem;">${isEnSubject ? "N/A" : "Bengali options missing"}</div>`}
          </div>
          <div class="feedback-box" style="margin-top:8px;font-size:0.84rem;"><strong>ব্যাখ্যা:</strong> ${esc(q.exp_bn || (isEnSubject ? "N/A" : "— Pending translation —"))}</div>
        </div>
      </div>

      <div class="qc-checks">
        <strong style="font-size:0.84rem;">Pre-approval checklist:</strong>
        <label><input type="checkbox" id="qc-chk-fact" ${rec.status === "verified" ? "checked" : ""} /> Factually correct</label>
        <label><input type="checkbox" id="qc-chk-ans" ${rec.answerVerified ? "checked" : ""} /> Answer verified</label>
        <label><input type="checkbox" id="qc-chk-exp" ${rec.explanationVerified ? "checked" : ""} /> Explanation accurate</label>
        <label><input type="checkbox" id="qc-chk-tr-q" ${tv.question === "verified" || isEnSubject ? "checked" : ""} /> BN Question OK</label>
        <label><input type="checkbox" id="qc-chk-tr-o" ${tv.options === "verified" || isEnSubject ? "checked" : ""} /> BN Options OK</label>
        <label><input type="checkbox" id="qc-chk-tr-e" ${tv.explanation === "verified" || isEnSubject ? "checked" : ""} /> BN Explanation OK</label>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center;">
        <input type="text" id="qc-reviewer" placeholder="Reviewer name" value="${esc(rec.reviewer || localStorage.getItem("wbpsc_student_name") || "")}" style="max-width:170px;" />
        <input type="text" id="qc-notes" placeholder="Review note / reason (required for reject or incorrect flags)" value="${esc(rec.notes || "")}" style="flex:1;min-width:220px;" />
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
        <button class="btn success small" data-qc-act="verified">✓ Approve Verified</button>
        <button class="btn danger small" data-qc-act="incorrect_answer">Incorrect Answer</button>
        <button class="btn warn small" data-qc-act="incorrect_explanation">Incorrect Explanation</button>
        <button class="btn warn small" data-qc-act="incorrect_translation">Incorrect Translation</button>
        <button class="btn outline small" data-qc-act="needs_revision">Needs Revision</button>
        <button class="btn danger small" data-qc-act="rejected">Reject</button>
      </div>
      ${rec.reviewedAt ? `<p class="muted" style="font-size:0.78rem;margin:8px 0 0;">Last reviewed by <strong>${esc(rec.reviewer || "Reviewer")}</strong> at ${esc(rec.reviewedAt)}</p>` : ""}
    `;

    card.querySelectorAll("[data-qc-act]").forEach(btn => {
      btn.addEventListener("click", () => handleAction(q, btn.dataset.qcAct));
    });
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

  function showQcFeedback(msg, isError) {
    let box = document.getElementById("qc-feedback");
    if (!box) {
      const card = document.getElementById("qc-card");
      if (!card || !card.parentNode) return;
      box = document.createElement("div");
      box.id = "qc-feedback";
      box.className = "feedback-box";
      box.style.marginBottom = "10px";
      box.style.fontSize = "0.84rem";
      card.parentNode.insertBefore(box, card);
    }
    box.style.borderLeft = `4px solid ${isError ? "var(--danger)" : "var(--success)"}`;
    box.textContent = msg;
    box.classList.remove("hidden");
  }

  async function loadVerificationsFromSupabase() {
    const sb = getSbClient();
    if (!sb) return;
    try {
      const { data, error } = await sb.from("question_verifications").select("*");
      if (error || !Array.isArray(data)) return;
      data.forEach(r => {
        if (!r || !r.question_id) return;
        vLog[r.question_id] = {
          status: r.status || "needs_review",
          reviewer: r.reviewer || "",
          reviewedAt: r.reviewed_at || r.updated_at || null,
          notes: r.notes || "",
          answerVerified: Boolean(r.answer_verified),
          explanationVerified: Boolean(r.explanation_verified),
          translationVerification: {
            question: r.translation_q_status || "needs_review",
            options: r.translation_opts_status || "needs_review",
            explanation: r.translation_exp_status || "needs_review"
          },
          _synced: true
        };
      });
      saveState();
      renderSummary();
      renderCurrent();
    } catch (e) {}
  }

  async function handleAction(q, newStatus) {
    const reviewer = (document.getElementById("qc-reviewer")?.value || "Local Reviewer").trim();
    const notes = (document.getElementById("qc-notes")?.value || "").trim();
    const chkFact = Boolean(document.getElementById("qc-chk-fact")?.checked);
    const chkAns = Boolean(document.getElementById("qc-chk-ans")?.checked);
    const chkExp = Boolean(document.getElementById("qc-chk-exp")?.checked);
    const isEn = q.subject === "English";
    const chkTrQ = isEn ? true : Boolean(document.getElementById("qc-chk-tr-q")?.checked);
    const chkTrO = isEn ? true : Boolean(document.getElementById("qc-chk-tr-o")?.checked);
    const chkTrE = isEn ? true : Boolean(document.getElementById("qc-chk-tr-e")?.checked);

    const requiresNote = ["incorrect_answer", "incorrect_explanation", "incorrect_translation", "rejected"].includes(newStatus);
    if (requiresNote && notes.length < 3) {
      showQcFeedback("Please enter a short review note / reason before flagging or rejecting this question.", true);
      return;
    }
    if (newStatus === "verified" && !(chkFact && chkAns && chkExp && chkTrQ && chkTrO && chkTrE)) {
      showQcFeedback("Please confirm all applicable checklist items before approving as Verified.", true);
      return;
    }

    const prev = getRecord(q);
    const now = new Date().toISOString();
    const updated = {
      status: newStatus,
      reviewer,
      reviewedAt: now,
      notes,
      answerVerified: chkAns,
      explanationVerified: chkExp,
      translationVerification: {
        question: isEn ? "not_applicable" : (chkTrQ ? "verified" : "needs_review"),
        options: isEn ? "not_applicable" : (chkTrO ? "verified" : "needs_review"),
        explanation: isEn ? "not_applicable" : (chkTrE ? "verified" : "needs_review")
      },
      _synced: false
    };

    // Attempt cloud save ONLY if Supabase client is available and user is authorized by RLS
    let cloudSaved = false;
    let cloudMsg = "Saved locally as a review draft (not synced to Supabase).";
    const sb = getSbClient();
    if (sb) {
      try {
        const { data: sessionData } = await sb.auth.getSession();
        const user = sessionData?.session?.user || null;
        if (!user) {
          cloudMsg = "Saved locally only — sign in as an authorized reviewer to sync to Supabase.";
        } else {
          const { error: upErr } = await sb.from("question_verifications").upsert({
            question_id: q.id,
            status: updated.status,
            reviewer: user.email || reviewer,
            reviewed_at: now,
            notes,
            answer_verified: chkAns,
            explanation_verified: chkExp,
            translation_q_status: updated.translationVerification.question,
            translation_opts_status: updated.translationVerification.options,
            translation_exp_status: updated.translationVerification.explanation,
            updated_at: now
          }, { onConflict: "question_id" });

          if (upErr) {
            showQcFeedback(`Supabase rejected write (${upErr.code || "RLS"}): ${upErr.message}. Saved locally only.`, true);
            cloudMsg = "";
          } else {
            const { error: revErr } = await sb.from("question_revisions").insert({
              question_id: q.id,
              field_changed: "verification.status",
              previous_value: prev.status,
              new_value: newStatus,
              reviewer: user.email || reviewer,
              reason: notes,
              created_at: now
            });
            updated._synced = true;
            updated.reviewer = user.email || reviewer;
            cloudSaved = true;
            cloudMsg = revErr
              ? `Saved verification to Supabase, but revision insert failed: ${revErr.message}`
              : `Saved to Supabase (${q.id} → ${STATUS_LABELS[newStatus] || newStatus}).`;
          }
        }
      } catch (err) {
        showQcFeedback(`Supabase unavailable: ${err?.message || err}. Saved locally as draft only.`, true);
        cloudMsg = "";
      }
    }

    vLog[q.id] = updated;
    auditTrail.unshift({
      questionId: q.id,
      fieldChanged: "verification.status",
      previousValue: prev.status,
      newValue: newStatus,
      reviewer: updated.reviewer,
      timestamp: now,
      reason: notes,
      syncedToSupabase: cloudSaved
    });
    saveState();
    if (cloudMsg) showQcFeedback(cloudMsg, false);
    renderSummary();
    if (currentIdx < filteredList.length - 1) currentIdx++;
    renderCurrent();
  }

  function populateSubjects() {
    const sel = document.getElementById("qc-filter-subject");
    if (!sel) return;
    const subs = [...new Set(getAllQuestions().map(q => q.subject).filter(Boolean))].sort();
    sel.innerHTML = `<option value="ALL">All Subjects</option>` + subs.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }

  async function updatePanelVisibility() {
    const panel = document.getElementById("qbank-verify-panel");
    if (!panel) return;
    const sb = getSbClient();
    if (!sb) {
      panel.classList.add("hidden");
      return;
    }
    try {
      const { data: sessionData } = await sb.auth.getSession();
      const user = sessionData?.session?.user || null;
      if (!user) {
        panel.classList.add("hidden");
        return;
      }
      const { data, error } = await sb
        .from("authorized_reviewers")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();
      if (!error && data && data.user_id) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    } catch (e) {
      panel.classList.add("hidden");
    }
  }

  function init() {
    const panel = document.getElementById("qbank-verify-panel");
    if (!panel) return;
    updatePanelVisibility();
    const sb = getSbClient();
    if (sb && sb.auth && typeof sb.auth.onAuthStateChange === "function") {
      sb.auth.onAuthStateChange(() => { updatePanelVisibility(); });
    }
    populateSubjects();
    ["qc-search", "qc-filter-subject", "qc-filter-status", "qc-filter-missing-bn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(el.tagName === "INPUT" && el.type === "text" ? "input" : "change", () => {
        currentIdx = 0;
        applyFilters();
      });
    });
    document.getElementById("qc-prev")?.addEventListener("click", () => {
      if (currentIdx > 0) { currentIdx--; renderCurrent(); }
    });
    document.getElementById("qc-next")?.addEventListener("click", () => {
      if (currentIdx < filteredList.length - 1) { currentIdx++; renderCurrent(); }
    });
    document.getElementById("qc-random-pending")?.addEventListener("click", () => {
      const pendingIndices = filteredList
        .map((q, i) => (getRecord(q).status === "needs_review" ? i : -1))
        .filter(i => i >= 0);
      if (!pendingIndices.length) { alert("No pending questions in the current filter."); return; }
      currentIdx = pendingIndices[Math.floor(Math.random() * pendingIndices.length)];
      renderCurrent();
    });
    document.getElementById("qc-export-audit")?.addEventListener("click", () => {
      const payload = { exportedAt: new Date().toISOString(), verifications: vLog, auditTrail };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `wbpsc-verification-audit-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    applyFilters();
    loadVerificationsFromSupabase();
  }

  window.wbpscRefreshQC = () => { populateSubjects(); applyFilters(); updatePanelVisibility(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
