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

  function getProfileName() {
    const metaName = currentUser?.user_metadata?.display_name || "";
    return (localStorage.getItem("wbpsc_student_name") || metaName || "").trim();
  }

  function getProfileAvatar() {
    const metaAvatar = currentUser?.user_metadata?.avatar_dataurl || "";
    return (localStorage.getItem("wbpsc_avatar_dataurl") || metaAvatar || "").trim();
  }

  function renderProfilePreview() {
    const name = getProfileName();
    const avatar = getProfileAvatar();
    const nameInput = document.getElementById("profile-name-input");
    const headingEl = document.getElementById("profile-display-heading");
    const imgEl = document.getElementById("profile-avatar-img");
    const fbEl = document.getElementById("profile-avatar-fallback");
    const removeBtn = document.getElementById("btn-profile-remove-photo");

    if (nameInput && document.activeElement !== nameInput) nameInput.value = name;
    if (headingEl) headingEl.textContent = name || "Candidate";
    if (imgEl && fbEl) {
      if (avatar && avatar.startsWith("data:image/")) {
        imgEl.src = avatar;
        imgEl.classList.remove("hidden");
        fbEl.classList.add("hidden");
        if (removeBtn) removeBtn.classList.remove("hidden");
      } else {
        imgEl.removeAttribute("src");
        imgEl.classList.add("hidden");
        fbEl.classList.remove("hidden");
        if (removeBtn) removeBtn.classList.add("hidden");
      }
    }
  }

  function updateCloudButton() {
    if (!cloudBtn) return;
    if (currentUser) {
      const name = getProfileName();
      const avatar = getProfileAvatar();
      cloudBtn.innerHTML = "";
      if (avatar && avatar.startsWith("data:image/")) {
        const img = document.createElement("img");
        img.src = avatar;
        img.alt = "";
        img.className = "btn-avatar";
        cloudBtn.appendChild(img);
      }
      cloudBtn.appendChild(document.createTextNode(name ? name.split(/\s+/)[0].slice(0, 12) : "☁ Synced"));
      cloudBtn.classList.add("synced");
      cloudBtn.title = `Signed in as ${currentUser.email} — click to open Profile & Sync`;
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
      renderProfilePreview();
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

  // ---- User Profile: Avatar Upload, Display Name & Password ----
  function resizeAvatarFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image file."));
        img.onload = () => {
          const size = 160;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function saveProfileToCloud(name, avatarDataUrl) {
    if (typeof name === "string") {
      localStorage.setItem("wbpsc_student_name", name);
      if (typeof setStudentName === "function") setStudentName(name);
    }
    if (typeof avatarDataUrl === "string") {
      if (avatarDataUrl) localStorage.setItem("wbpsc_avatar_dataurl", avatarDataUrl);
      else localStorage.removeItem("wbpsc_avatar_dataurl");
    }
    renderProfilePreview();
    updateCloudButton();

    if (!supabaseClient || !currentUser) {
      setMsg("Profile saved on this device.", false);
      return;
    }
    try {
      const meta = {
        display_name: (localStorage.getItem("wbpsc_student_name") || "").trim(),
        avatar_dataurl: (localStorage.getItem("wbpsc_avatar_dataurl") || "").trim()
      };
      const { data, error } = await supabaseClient.auth.updateUser({ data: meta });
      if (error) throw error;
      if (data && data.user) currentUser = data.user;
      await syncNow();
      setMsg("Profile saved & synced! Ready for leaderboards.", false);
    } catch (err) {
      setMsg(`Saved locally, cloud update failed: ${err.message}`, true);
    }
  }

  const avatarInput = document.getElementById("profile-avatar-input");
  const uploadAvatarBtn = document.getElementById("btn-profile-upload");
  const removeAvatarBtn = document.getElementById("btn-profile-remove-photo");
  const saveProfileBtn = document.getElementById("btn-profile-save");
  const updatePwdBtn = document.getElementById("btn-profile-password");

  if (uploadAvatarBtn && avatarInput) {
    uploadAvatarBtn.addEventListener("click", () => avatarInput.click());
    avatarInput.addEventListener("change", async () => {
      const file = avatarInput.files && avatarInput.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setMsg("Please choose an image file (JPG, PNG, WebP).", true);
        return;
      }
      try {
        setMsg("Processing photo...", false);
        const dataUrl = await resizeAvatarFile(file);
        await saveProfileToCloud(undefined, dataUrl);
      } catch (err) {
        setMsg(err.message || "Could not process image.", true);
      } finally {
        avatarInput.value = "";
      }
    });
  }

  if (removeAvatarBtn) {
    removeAvatarBtn.addEventListener("click", async () => {
      await saveProfileToCloud(undefined, "");
    });
  }

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", async () => {
      const input = document.getElementById("profile-name-input");
      const name = (input ? input.value : "").trim();
      if (!name) {
        setMsg("Please enter a display name.", true);
        return;
      }
      setMsg("Saving profile...", false);
      await saveProfileToCloud(name, undefined);
    });
  }

  if (updatePwdBtn) {
    updatePwdBtn.addEventListener("click", async () => {
      if (!supabaseClient || !currentUser) {
        setMsg("Please sign in first to change your password.", true);
        return;
      }
      const p1 = (document.getElementById("profile-new-password")?.value || "");
      const p2 = (document.getElementById("profile-confirm-password")?.value || "");
      if (p1.length < 6) {
        setMsg("Password must be at least 6 characters.", true);
        return;
      }
      if (p1 !== p2) {
        setMsg("Passwords do not match.", true);
        return;
      }
      setMsg("Updating password...", false);
      try {
        const { error } = await supabaseClient.auth.updateUser({ password: p1 });
        if (error) throw error;
        document.getElementById("profile-new-password").value = "";
        document.getElementById("profile-confirm-password").value = "";
        setMsg("Password updated successfully!", false);
      } catch (err) {
        setMsg(`Password update failed: ${err.message}`, true);
      }
    });
  }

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
    renderProfilePreview();
    updateCloudButton();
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
        window.WBPSC_SOLVED_PAPERS = window.WBPSC_SOLVED_PAPERS || { catalog: [], questions: {} };
        const solvedQs = { ...(window.WBPSC_SOLVED_PAPERS.questions || {}) };
        const solvedByKey = {};
        Object.entries(solvedQs).forEach(([k, list]) => {
          solvedByKey[k] = new Map((list || []).map(q => [q.id, q]));
        });

        qRes.data.forEach(r => {
          const existing = (r.source_type === "solved" && r.exam_key)
            ? solvedByKey[r.exam_key]?.get(r.id)
            : (r.source_type === "pyq" && r.exam_key)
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
          if (r.source_type === "solved" && r.exam_key) {
            solvedByKey[r.exam_key] = solvedByKey[r.exam_key] || new Map();
            solvedByKey[r.exam_key].set(r.id, obj);
          } else if (r.source_type === "pyq" && r.exam_key) {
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
        Object.entries(solvedByKey).forEach(([k, map]) => {
          solvedQs[k] = Array.from(map.values());
        });
        window.WBPSC_SOLVED_PAPERS.questions = solvedQs;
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
      if (typeof renderSolvedPapersCatalog === "function") renderSolvedPapersCatalog();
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
