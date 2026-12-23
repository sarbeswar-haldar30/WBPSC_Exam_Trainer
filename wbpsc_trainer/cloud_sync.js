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

  async function initCloud() {
    updateCloudButton();
    if (!isConfigured) return;
    try {
      await loadSupabaseSDK();
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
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
