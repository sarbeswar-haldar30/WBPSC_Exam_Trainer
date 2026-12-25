// Optional Supabase Cloud Login & Cross-Device Progress Sync
// Dynamically loads @supabase/supabase-js ONLY when configured, keeping offline mode zero-dependency.

(function () {
  const cfg = window.WBPSC_SUPABASE_CONFIG || {};
  const isConfigured = Boolean(cfg.url && cfg.anonKey && cfg.url.startsWith("http"));

  let supabaseClient = null;
  let currentUser = null;
  let authMode = "signin"; // "signin" | "signup"
  let lastSynced = "";
  let pushTimer = null;

  const cloudBtn = document.getElementById("btn-cloud-auth");
  const modal = document.getElementById("cloud-modal");
  const closeBtn = document.getElementById("btn-close-cloud");
  const unconfBox = document.getElementById("cloud-unconfigured");
  const authForm = document.getElementById("cloud-auth-form");
  const accountBox = document.getElementById("cloud-account-box");
  const msgBox = document.getElementById("cloud-msg");

  function setMsg(text, isError) {
    if (!msgBox) return;
    msgBox.textContent = text || "";
    msgBox.className = `cloud-msg ${isError ? "error" : "ok"} ${text ? "" : "hidden"}`;
  }

  function updateCloudButton() {
    if (!cloudBtn) return;
    if (currentUser) {
      cloudBtn.textContent = "☁ Synced";
      cloudBtn.classList.add("synced");
      cloudBtn.title = `Signed in as ${currentUser.email}`;
    } else if (isConfigured) {
      cloudBtn.textContent = "☁ Sign In";
      cloudBtn.classList.remove("synced");
      cloudBtn.title = "Sign in to sync progress across devices";
    } else {
      cloudBtn.textContent = "☁ Cloud";
      cloudBtn.classList.remove("synced");
      cloudBtn.title = "Set up free cloud login (Supabase)";
    }
  }

  function renderModalState() {
    setMsg("");
    if (!isConfigured) {
      unconfBox.classList.remove("hidden");
      authForm.classList.add("hidden");
      accountBox.classList.add("hidden");
      return;
    }
    unconfBox.classList.add("hidden");
    if (currentUser) {
      authForm.classList.add("hidden");
      accountBox.classList.remove("hidden");
      document.getElementById("cloud-user-email").textContent = currentUser.email;
      document.getElementById("cloud-last-sync").textContent = lastSynced || "Not synced yet in this session";
    } else {
      accountBox.classList.add("hidden");
      authForm.classList.remove("hidden");
      document.getElementById("cloud-auth-submit").textContent = authMode === "signup" ? "Create Account" : "Sign In";
      document.getElementById("cloud-tab-signin").classList.toggle("active", authMode === "signin");
      document.getElementById("cloud-tab-signup").classList.toggle("active", authMode === "signup");
    }
  }

  function openModal() {
    renderModalState();
    modal.classList.remove("hidden");
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  if (cloudBtn) cloudBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
  }

  document.getElementById("cloud-tab-signin").addEventListener("click", () => {
    authMode = "signin";
    renderModalState();
  });
  document.getElementById("cloud-tab-signup").addEventListener("click", () => {
    authMode = "signup";
    renderModalState();
  });

  function readLocalPayload() {
    return {
      student_name: (localStorage.getItem("wbpsc_student_name") || "").trim(),
      history: JSON.parse(localStorage.getItem("wbpsc_history") || "[]"),
      mastered: JSON.parse(localStorage.getItem("wbpsc_mastered") || "[]"),
      custom_ca: JSON.parse(localStorage.getItem("wbpsc_custom_ca") || "[]"),
      target_exams: JSON.parse(localStorage.getItem("wbpsc_target_exams") || "[]"),
      completed_chapters: JSON.parse(localStorage.getItem("wbpsc_completed_chapters") || "[]"),
      lang: localStorage.getItem("wbpsc_lang") || "bi",
      dark: localStorage.getItem("wbpsc_dark") === "1"
    };
  }

  function mergeHistory(localArr, cloudArr) {
    const map = new Map();
    [...(cloudArr || []), ...(localArr || [])].forEach(item => {
      if (!item) return;
      const key = `${item.date || ""}|${item.title || ""}|${item.net || ""}`;
      if (!map.has(key)) map.set(key, item);
    });
    return Array.from(map.values()).slice(0, 50);
  }

  function mergeById(localArr, cloudArr) {
    const map = new Map();
    [...(cloudArr || []), ...(localArr || [])].forEach(item => {
      if (!item || !item.id) return;
      if (!map.has(item.id)) map.set(item.id, item);
    });
    return Array.from(map.values());
  }

  function applyMergedToApp(merged) {
    localStorage.setItem("wbpsc_history", JSON.stringify(merged.history));
    localStorage.setItem("wbpsc_mastered", JSON.stringify(merged.mastered));
    localStorage.setItem("wbpsc_custom_ca", JSON.stringify(merged.custom_ca));
    localStorage.setItem("wbpsc_target_exams", JSON.stringify(merged.target_exams || []));
    localStorage.setItem("wbpsc_completed_chapters", JSON.stringify(merged.completed_chapters || []));
    if (merged.student_name) localStorage.setItem("wbpsc_student_name", merged.student_name);
    if (typeof state !== "undefined") {
      state.history = merged.history;
      state.mastered = merged.mastered;
      state.customCA = merged.custom_ca;
      state.targetExams = merged.target_exams || [];
      state.completedChapters = merged.completed_chapters || [];
    }
    if (typeof updateDashboardStats === "function") updateDashboardStats();
    if (typeof renderHistory === "function") renderHistory();
    if (typeof renderFlashcard === "function") renderFlashcard();
    if (typeof renderCAFeed === "function") renderCAFeed();
    if (typeof renderStudyChapters === "function") renderStudyChapters();
    if (merged.student_name && typeof setStudentName === "function") {
      setStudentName(merged.student_name);
    }
  }

  async function syncNow() {
    if (!supabaseClient || !currentUser) return;
    setMsg("Syncing...", false);
    const local = readLocalPayload();
    const { data, error } = await supabaseClient
      .from("user_progress")
      .select("*")
      .eq("user_id", currentUser.id)
      .maybeSingle();

    if (error) {
      setMsg(`Sync failed: ${error.message}`, true);
      return;
    }

    const merged = data
      ? {
          student_name: local.student_name || data.student_name || "",
          history: mergeHistory(local.history, data.history),
          mastered: Array.from(new Set([...(data.mastered || []), ...local.mastered])),
          custom_ca: mergeById(local.custom_ca, data.custom_ca),
          target_exams: (local.target_exams && local.target_exams.length) ? local.target_exams : (data.target_exams || []),
          completed_chapters: Array.from(new Set([...(data.completed_chapters || []), ...(local.completed_chapters || [])])),
          lang: local.lang,
          dark: local.dark
        }
      : local;

    const baseRow = {
      user_id: currentUser.id,
      email: currentUser.email,
      student_name: merged.student_name,
      history: merged.history,
      mastered: merged.mastered,
      custom_ca: merged.custom_ca,
      updated_at: new Date().toISOString()
    };

    let upErr = (await supabaseClient
      .from("user_progress")
      .upsert({
        ...baseRow,
        target_exams: merged.target_exams,
        completed_chapters: merged.completed_chapters
      })).error;

    // Graceful fallback if optional columns aren't added in Supabase SQL yet
    if (upErr && /column/i.test(upErr.message || "")) {
      upErr = (await supabaseClient.from("user_progress").upsert(baseRow)).error;
    }

    if (upErr) {
      setMsg(`Upload failed: ${upErr.message}`, true);
      return;
    }

    applyMergedToApp(merged);
    lastSynced = new Date().toLocaleTimeString();
    const syncEl = document.getElementById("cloud-last-sync");
    if (syncEl) syncEl.textContent = `Last synced at ${lastSynced}`;
    setMsg("Progress synced across devices!", false);
  }

  window.wbpscCloudPush = function () {
    if (!supabaseClient || !currentUser) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncNow().catch(() => {});
    }, 1200);
  };

  authForm.addEventListener("submit", async e => {
    e.preventDefault();
    if (!supabaseClient) return;
    const email = document.getElementById("cloud-email").value.trim();
    const password = document.getElementById("cloud-password").value;
    if (!email || !password) return;
    setMsg(authMode === "signup" ? "Creating account..." : "Signing in...", false);

    try {
      const res = authMode === "signup"
        ? await supabaseClient.auth.signUp({ email, password })
        : await supabaseClient.auth.signInWithPassword({ email, password });

      if (res.error) {
        setMsg(res.error.message, true);
        return;
      }
      if (authMode === "signup" && !res.data.session) {
        setMsg("Account created! Check your email to confirm, then sign in.", false);
        return;
      }
      currentUser = res.data.user;
      updateCloudButton();
      renderModalState();
      await syncNow();
      const savedTargets = JSON.parse(localStorage.getItem("wbpsc_target_exams") || "[]");
      if (!savedTargets.length && typeof openTargetExamsModal === "function") {
        closeModal();
        openTargetExamsModal();
      }
    } catch (err) {
      setMsg("Network error. You can keep studying offline!", true);
    }
  });

  document.getElementById("btn-cloud-sync-now").addEventListener("click", syncNow);
  document.getElementById("btn-cloud-signout").addEventListener("click", async () => {
    if (supabaseClient) await supabaseClient.auth.signOut();
    currentUser = null;
    lastSynced = "";
    updateCloudButton();
    renderModalState();
    setMsg("Signed out. Local progress is kept on this device.", false);
  });

  function loadSupabaseSDK() {
    return new Promise((resolve, reject) => {
      if (window.supabase && window.supabase.createClient) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function loadContentFromSupabase() {
    if (!supabaseClient) return;
    try {
      async function fetchAllQuestions() {
        const all = [];
        const pageSize = 500;
        for (let from = 0; from < 10000; from += pageSize) {
          const { data, error } = await supabaseClient
            .from("questions")
            .select("*")
            .range(from, from + pageSize - 1);
          if (error || !data || !data.length) break;
          all.push(...data);
          if (data.length < pageSize) break;
        }
        return { data: all };
      }

      const [exRes, chRes, qRes, fcRes, caRes, suRes] = await Promise.all([
        supabaseClient.from("exam_patterns").select("*").order("sort_order", { ascending: true }),
        supabaseClient.from("study_chapters").select("*").order("sort_order", { ascending: true }),
        fetchAllQuestions(),
        supabaseClient.from("flashcards").select("*"),
        supabaseClient.from("current_affairs").select("*").order("date", { ascending: false }),
        supabaseClient.from("study_updates").select("*").order("date", { ascending: false })
      ]);

      if (exRes.data && exRes.data.length) {
        window.WBPSC_STUDY = window.WBPSC_STUDY || {};
        window.WBPSC_STUDY.exams = exRes.data.map(r => ({
          id: r.id, name: r.name, name_bn: r.name_bn, qual: r.qual, qual_bn: r.qual_bn,
          stages: r.stages || [], focus: r.focus, focus_bn: r.focus_bn, modules: r.modules || []
        }));
        exRes.data.forEach(r => {
          if (typeof DEFAULT_EXAM_DATES !== "undefined" && r.default_date !== undefined) {
            DEFAULT_EXAM_DATES[r.id] = r.default_date || "";
          }
        });
      }

      if (chRes.data && chRes.data.length) {
        window.WBPSC_STUDY = window.WBPSC_STUDY || {};
        window.WBPSC_STUDY.chapters = chRes.data.map(r => ({
          id: r.id, title: r.title, title_bn: r.title_bn, examTag: r.exam_tag, sections: r.sections || []
        }));
      }

      if (qRes.data && qRes.data.length) {
        window.WBPSC_DATA = window.WBPSC_DATA || {};
        const localBank = Array.isArray(window.WBPSC_DATA.questions) ? window.WBPSC_DATA.questions : [];
        const bankById = new Map(localBank.map(q => [q.id, q]));
        const pyqs = { ...(window.WBPSC_PYQS || {}) };
        const pyqByKey = {};
        Object.entries(pyqs).forEach(([k, list]) => {
          pyqByKey[k] = new Map((list || []).map(q => [q.id, q]));
        });

        qRes.data.forEach(r => {
          const existing = (r.source_type === "pyq" && r.exam_key)
            ? pyqByKey[r.exam_key]?.get(r.id)
            : bankById.get(r.id);
          const obj = {
            ...(existing || {}),
            id: r.id, subject: r.subject, q: r.q,
            q_bn: r.q_bn || existing?.q_bn || undefined,
            options: r.options || existing?.options || [],
            options_bn: (Array.isArray(r.options_bn) && r.options_bn.length === 4) ? r.options_bn : existing?.options_bn || undefined,
            ans: r.ans,
            exp: r.exp || existing?.exp || "",
            exp_bn: r.exp_bn || existing?.exp_bn || undefined
          };
          if (r.source_type === "pyq" && r.exam_key) {
            pyqByKey[r.exam_key] = pyqByKey[r.exam_key] || new Map();
            pyqByKey[r.exam_key].set(r.id, obj);
          } else {
            bankById.set(r.id, obj);
          }
        });

        window.WBPSC_DATA.questions = Array.from(bankById.values());
        Object.entries(pyqByKey).forEach(([k, map]) => {
          pyqs[k] = Array.from(map.values());
        });
        window.WBPSC_PYQS = pyqs;
      }

      if (fcRes.data && fcRes.data.length) {
        window.WBPSC_DATA = window.WBPSC_DATA || {};
        window.WBPSC_DATA.flashcards = fcRes.data;
      }

      if (caRes.data && caRes.data.length) {
        window.WBPSC_CA = caRes.data.map(r => ({
          id: r.id, date: r.date, category: r.category, title: r.title, title_bn: r.title_bn,
          summary: r.summary, summary_bn: r.summary_bn, examTip: r.exam_tip, mcq: r.mcq || null
        }));
      }

      if (suRes.data && suRes.data.length) {
        window.WBPSC_STUDY_UPDATES = suRes.data.map(r => ({
          id: r.id, date: r.date, topicGroup: r.topic_group, title: r.title, summary: r.summary
        }));
      }

      if (typeof renderExamPatterns === "function") renderExamPatterns();
      if (typeof renderStudyChapters === "function") renderStudyChapters();
      if (typeof renderStudyUpdates === "function") renderStudyUpdates();
      if (typeof renderCAFeed === "function") renderCAFeed();
      if (typeof renderQuestionBankHealth === "function") renderQuestionBankHealth();
      if (typeof window.wbpscRefreshQC === "function") window.wbpscRefreshQC();
      if (window.wbpscSmartLearning && typeof window.wbpscSmartLearning.syncWithSupabase === "function") {
        window.wbpscSmartLearning.syncWithSupabase();
      }
      if (typeof loadFlashcards === "function") loadFlashcards();
      if (typeof renderExamTracker === "function") renderExamTracker();
    } catch (err) {
      // Tables not created yet or offline — continue smoothly
    }
  }

  async function initCloud() {
    updateCloudButton();
    if (!isConfigured) return;
    try {
      await loadSupabaseSDK();
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      loadContentFromSupabase();
      const { data } = await supabaseClient.auth.getSession();
      if (data && data.session && data.session.user) {
        currentUser = data.session.user;
        updateCloudButton();
        syncNow().catch(() => {});
      }
    } catch (err) {
      // Offline or CDN unreachable — silently stay in offline mode
    }
  }

  initCloud();
})();
