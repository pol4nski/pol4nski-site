const CHUNK_SIZE = 2 * 1024 * 1024;

const I18N = {
  ca: {
    pageTitle: "Pol4nski — Breaks · Tekno · Acid",
    bioP1:
      "Durant anys he punxat a Reus i Tarragona —des del 2015 amb <strong>Breaking Beats</strong>— aprenent de la pista i de molta gent que s'hi deixa la pell sense esperar res a canvi. Ara canvio d'etapa: vull centrar-me a <strong>produir la meva pròpia música</strong> i tocar-la en directe.",
    bioP2:
      "Un setup reduït i sense distraccions: una <strong>Korg Electribe blava</strong>, una <strong>vermella</strong> i un <strong>PO-33</strong> de butxaca. Directes propis de <strong>Breaks, Tekno i Acid</strong> —i potser algun toc de jungle, ja es veurà.",
    musicTitle: "LIVES I MÚSICA",
    btnUpload: "+ PUJAR",
    emptyText: "Pròximament primers lives i música pròpia gravada amb les màquines.",
    telegramLabel: "CONTACTE PER TELEGRAM",
    play: "PLAY",
    pause: "PAUSA",
    buy: "COMPRAR",
    studioNote:
      "Accés per pujar lives, temes propis (MP3/WAV/M4A/OGG/FLAC) o enllaços de compra i escolta.",
    lblPass: "CONTRASENYA",
    btnEnter: "ENTRAR",
    studioOpen: "ESTUDI OBERT",
    btnLock: "TANCAR",
    tabDirect: "ÀUDIO DIRECTE",
    tabExternal: "ENLLAÇ EXTERN",
    dropTitle: "TRIA O ARROSSEGA L'ÀUDIO",
    lblTitle: "TÍTOL *",
    lblGenre: "ESTIL",
    lblBuyUrl: "ENLLAÇ COMPRA (BANDCAMP / OPCIONAL)",
    lblPrice: "PREU (OPCIONAL)",
    lblDuration: "DURADA",
    lblDate: "DATA",
    lblNotes: "NOTES (OPCIONAL)",
    btnPublish: "PUBLICAR",
  },
  es: {
    pageTitle: "Pol4nski — Breaks · Tekno · Acid",
    bioP1:
      "Durante años he pinchado en Reus y Tarragona —desde 2015 con <strong>Breaking Beats</strong>— aprendiendo de la pista y de mucha gente que se deja la piel sin esperar nada a cambio. Ahora abro nueva etapa: centrarme en <strong>producir mi propia música</strong> y llevarla al directo.",
    bioP2:
      "Un equipo concreto y sin rodeos: una <strong>Korg Electribe azul</strong>, una <strong>roja</strong> y un <strong>PO-33</strong> de bolsillo. Directos propios de <strong>Breaks, Tekno y Acid</strong> —y quizá algún toque de jungle, ya se verá.",
    musicTitle: "LIVES Y MÚSICA",
    btnUpload: "+ SUBIR",
    emptyText: "Muy pronto los primeros lives y música propia grabada con las máquinas.",
    telegramLabel: "CONTACTO POR TELEGRAM",
    play: "PLAY",
    pause: "PAUSA",
    buy: "COMPRAR",
    studioNote:
      "Acceso para subir lives, temas propios (MP3/WAV/M4A/OGG/FLAC) o enlaces de compra y escucha.",
    lblPass: "CONTRASEÑA",
    btnEnter: "ENTRAR",
    studioOpen: "ESTUDIO ABIERTO",
    btnLock: "CERRAR",
    tabDirect: "AUDIO DIRECTO",
    tabExternal: "ENLACE EXTERNO",
    dropTitle: "ELIGE O ARRASTRA EL AUDIO",
    lblTitle: "TÍTULO *",
    lblGenre: "ESTILO",
    lblBuyUrl: "ENLACE COMPRA (BANDCAMP / OPCIONAL)",
    lblPrice: "PRECIO (OPCIONAL)",
    lblDuration: "DURACIÓN",
    lblDate: "FECHA",
    lblNotes: "NOTAS (OPCIONAL)",
    btnPublish: "PUBLICAR",
  },
  en: {
    pageTitle: "Pol4nski — Breaks · Tekno · Acid",
    bioP1:
      "For years I DJed around Reus and Tarragona — since 2015 with <strong>Breaking Beats</strong> — learning from the floor and from plenty of people who give everything to the scene expecting nothing back. Now it's a new chapter: focusing solely on <strong>producing my own music</strong> and playing it live.",
    bioP2:
      "A stripped-back hardware rig: a <strong>blue Korg Electribe</strong>, a <strong>red one</strong>, and a pocket-sized <strong>PO-33</strong>. Live sets built on <strong>Breaks, Tekno, and Acid</strong> — maybe a touch of jungle along the way, we'll see.",
    musicTitle: "LIVE & MUSIC",
    btnUpload: "+ UPLOAD",
    emptyText: "First hardware live sets and original tracks coming soon.",
    telegramLabel: "CONTACT ON TELEGRAM",
    play: "PLAY",
    pause: "PAUSE",
    buy: "BUY",
    studioNote:
      "Upload live sets, original tracks (MP3/WAV/M4A/OGG/FLAC), or external stream & buy links.",
    lblPass: "PASSCODE",
    btnEnter: "ENTER",
    studioOpen: "STUDIO OPEN",
    btnLock: "LOCK",
    tabDirect: "DIRECT AUDIO",
    tabExternal: "EXTERNAL LINK",
    dropTitle: "PICK OR DROP AUDIO FILE",
    lblTitle: "TITLE *",
    lblGenre: "STYLE",
    lblBuyUrl: "BUY LINK (BANDCAMP / OPTIONAL)",
    lblPrice: "PRICE (OPTIONAL)",
    lblDuration: "DURATION",
    lblDate: "DATE",
    lblNotes: "NOTES (OPTIONAL)",
    btnPublish: "PUBLISH",
  },
};

function detectLang() {
  const saved = localStorage.getItem("pol4nski_lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "ca").toLowerCase();
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("en")) return "en";
  return "ca";
}

const state = {
  lang: detectLang(),
  sessions: [],
  isAdmin: false,
  adminToken: sessionStorage.getItem("pol4nski_admin_token") || "",
  uploadMode: "upload",
  selectedAudioFile: null,
  detectedDurationSeconds: null,
  activeSessionId: null,
  isPlaying: false,
};

const $ = (id) => document.getElementById(id);

const els = {
  langSwitch: $("lang-switch"),
  sessionsLoading: $("sessions-loading"),
  sessionsGrid: $("sessions-grid"),
  emptyArchive: $("empty-archive"),
  quickUploadBtn: $("quick-upload-btn"),
  openAdminBtn: $("open-admin-btn"),
  // Audio bar
  audioDeck: $("audio-deck"),
  audio: $("global-audio"),
  deckLiveDot: $("deck-live-dot"),
  deckTitle: $("deck-title"),
  deckSub: $("deck-sub"),
  deckPlayBtn: $("deck-play-btn"),
  deckPlayText: $("deck-play-text"),
  deckRewBtn: $("deck-rew-btn"),
  deckFwdBtn: $("deck-fwd-btn"),
  deckVolumeSlider: $("deck-volume-slider"),
  deckCloseBtn: $("deck-close-btn"),
  deckCurrentTime: $("deck-current-time"),
  deckDuration: $("deck-duration"),
  deckProgressWrap: $("deck-progress-wrap"),
  deckProgressFill: $("deck-progress-fill"),
  deckProgressBuffered: $("deck-progress-buffered"),
  // Modals
  embedModal: $("embed-modal"),
  embedModalTitle: $("embed-modal-title"),
  embedModalProvider: $("embed-modal-provider"),
  embedFrameContainer: $("embed-frame-container"),
  closeEmbedModal: $("close-embed-modal"),
  adminModal: $("admin-modal"),
  closeAdminBtn: $("close-admin-btn"),
  adminLoginView: $("admin-login-view"),
  adminConsoleView: $("admin-console-view"),
  adminLoginForm: $("admin-login-form"),
  adminPasswordInput: $("admin-password-input"),
  adminLoginError: $("admin-login-error"),
  adminLoginSubmit: $("admin-login-submit"),
  adminLogoutBtn: $("admin-logout-btn"),
  tabModeUpload: $("tab-mode-upload"),
  tabModeEmbed: $("tab-mode-embed"),
  uploadFileGroup: $("upload-file-group"),
  embedUrlGroup: $("embed-url-group"),
  audioDropzone: $("audio-dropzone"),
  audioFileInput: $("session-audio-file"),
  audioFileLabel: $("audio-file-label"),
  audioFileMeta: $("audio-file-meta"),
  embedUrlInput: $("session-embed-url"),
  uploadForm: $("session-upload-form"),
  titleInput: $("session-title"),
  genreInput: $("session-genre"),
  bpmInput: $("session-bpm"),
  buyUrlInput: $("session-buy-url"),
  priceInput: $("session-price"),
  durationInput: $("session-duration"),
  dateInput: $("session-date"),
  descInput: $("session-desc"),
  uploadProgress: $("upload-progress"),
  uploadProgressLabel: $("upload-progress-label"),
  uploadProgressPct: $("upload-progress-pct"),
  uploadProgressFill: $("upload-progress-fill"),
  uploadError: $("upload-error"),
  publishBtn: $("publish-session-btn"),
  toastContainer: $("toast-container"),
};

function t(k) {
  return I18N[state.lang]?.[k] ?? I18N.ca[k] ?? k;
}

function applyLang(lang) {
  if (!I18N[lang]) return;
  state.lang = lang;
  localStorage.setItem("pol4nski_lang", lang);
  document.documentElement.lang = lang;
  document.title = t("pageTitle");

  els.langSwitch.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (I18N[lang][key] !== undefined) el.innerHTML = I18N[lang][key];
  });

  renderSessions();
}

function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  els.toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.2s ease";
    setTimeout(() => el.remove(), 220);
  }, 3000);
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const p = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${p(h)}:${p(m)}:${p(r)}` : `${p(m)}:${p(r)}`;
}

function formatBytes(b) {
  if (!b) return "0 B";
  const mb = b / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(b / 1024).toFixed(0)} KB`;
}

function escapeHtml(s = "") {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function authHeaders(extra = {}) {
  const h = { ...extra };
  if (state.adminToken) h.Authorization = `Bearer ${state.adminToken}`;
  return h;
}

async function checkAdmin() {
  try {
    const res = await fetch("/api/auth", { headers: authHeaders() });
    if (!res.ok) return;
    const d = await res.json();
    state.isAdmin = Boolean(d.authenticated);
    updateAdminUI();
  } catch {}
}

async function fetchSessions() {
  els.sessionsLoading.classList.remove("hidden");
  els.emptyArchive.classList.add("hidden");
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const d = await res.json();
    state.sessions = Array.isArray(d.sessions) ? d.sessions : [];
  } catch {
    state.sessions = [];
  } finally {
    els.sessionsLoading.classList.add("hidden");
    renderSessions();
  }
}

function renderSessions() {
  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }

  els.emptyArchive.classList.add("hidden");
  els.sessionsGrid.innerHTML = state.sessions
    .map((s) => {
      const cur = state.activeSessionId === s.id;
      const playing = cur && state.isPlaying;
      const dur = s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");
      const buyBtn = s.buyUrl
        ? `<a href="${escapeHtml(s.buyUrl)}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-buy">${escapeHtml(s.priceLabel || t("buy"))} ↗</a>`
        : "";
      const delBtn = state.isAdmin
        ? `<button type="button" class="pill-btn pill-del" data-delete-id="${escapeHtml(s.id)}">×</button>`
        : "";

      return `
        <div class="track-row ${cur ? "is-playing" : ""}">
          <div class="track-info">
            <h3 class="track-title">${escapeHtml(s.title)}</h3>
            <div class="track-meta">
              ${escapeHtml(s.genre || "Live")}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}${dur ? ` · ${escapeHtml(dur)}` : ""}${s.recordedAt ? ` · ${escapeHtml(s.recordedAt)}` : ""}
            </div>
            ${s.description ? `<p class="track-note">${escapeHtml(s.description)}</p>` : ""}
          </div>
          <div class="track-actions">
            <button type="button" class="pill-btn pill-play" data-play-id="${escapeHtml(s.id)}">
              ${playing ? escapeHtml(t("pause")) : escapeHtml(t("play"))}
            </button>
            ${buyBtn}
            ${delBtn}
          </div>
        </div>
      `;
    })
    .join("");
}

function playSession(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s) return;

  if (s.sourceType === "embed") {
    if (!els.audio.paused) els.audio.pause();
    if (!s.embedSrc) {
      if (s.embedUrl) window.open(s.embedUrl, "_blank", "noopener,noreferrer");
      return;
    }
    els.embedModalProvider.textContent = (s.embedProvider || "EXTERNAL").toUpperCase();
    els.embedModalTitle.textContent = s.title;
    els.embedFrameContainer.innerHTML = `<iframe src="${escapeHtml(s.embedSrc)}" allow="autoplay; encrypted-media; fullscreen" loading="lazy" title="${escapeHtml(s.title)}"></iframe>`;
    els.embedModal.classList.remove("hidden");
    return;
  }

  if (state.activeSessionId === s.id) {
    if (els.audio.paused) els.audio.play().catch(() => {});
    else els.audio.pause();
    return;
  }

  state.activeSessionId = s.id;
  els.audioDeck.classList.remove("hidden");
  els.deckTitle.textContent = s.title;
  els.deckSub.textContent = `${s.genre || "Live"}${s.bpm ? ` · ${s.bpm} BPM` : ""}`;
  els.deckCurrentTime.textContent = "00:00";
  els.deckDuration.textContent = s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "--:--");
  els.audio.src = s.audioUrl || `/api/audio/${s.id}`;
  els.audio.volume = Number(els.deckVolumeSlider.value);
  els.audio.play().catch((err) => showToast(`Audio error: ${err.message}`));
  renderSessions();
}

function updateAdminUI() {
  els.openAdminBtn.classList.toggle("is-unlocked", state.isAdmin);
  els.openAdminBtn.textContent = state.isAdmin ? "STUDIO ●" : "STUDIO";
  els.quickUploadBtn.classList.toggle("hidden", !state.isAdmin);
  els.adminLoginView.classList.toggle("hidden", state.isAdmin);
  els.adminConsoleView.classList.toggle("hidden", !state.isAdmin);
  renderSessions();
}

function openAdmin() {
  els.adminModal.classList.remove("hidden");
  els.adminLoginError.classList.add("hidden");
  els.uploadError.classList.add("hidden");
  if (!state.isAdmin) setTimeout(() => els.adminPasswordInput.focus(), 60);
}

function closeAdmin() {
  els.adminModal.classList.add("hidden");
}

function setUploadMode(mode) {
  state.uploadMode = mode;
  els.tabModeUpload.classList.toggle("active", mode === "upload");
  els.tabModeEmbed.classList.toggle("active", mode === "embed");
  els.uploadFileGroup.classList.toggle("hidden", mode !== "upload");
  els.embedUrlGroup.classList.toggle("hidden", mode !== "embed");
}

function inspectAudio(file) {
  state.selectedAudioFile = file;
  state.detectedDurationSeconds = null;
  els.audioFileLabel.textContent = file.name;
  els.audioFileMeta.textContent = formatBytes(file.size);
  if (!els.titleInput.value.trim()) {
    els.titleInput.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  }
  const u = URL.createObjectURL(file);
  const p = new Audio();
  p.preload = "metadata";
  p.onloadedmetadata = () => {
    if (Number.isFinite(p.duration) && p.duration > 0) {
      state.detectedDurationSeconds = Math.round(p.duration);
      els.durationInput.value = formatTime(p.duration);
      els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${formatTime(p.duration)}`;
    }
    URL.revokeObjectURL(u);
  };
  p.onerror = () => URL.revokeObjectURL(u);
  p.src = u;
}

function genId() {
  const b = new Uint8Array(6);
  crypto.getRandomValues(b);
  return `live-${Date.now().toString(36)}-${Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("")}`;
}

async function handlePublish(e) {
  e.preventDefault();
  els.uploadError.classList.add("hidden");
  const title = els.titleInput.value.trim();
  if (!title) return;
  const id = genId();
  els.publishBtn.disabled = true;

  try {
    if (state.uploadMode === "upload") {
      const file = state.selectedAudioFile;
      if (!file) throw new Error("Select an audio file.");
      const chunks = Math.ceil(file.size / CHUNK_SIZE);
      setProg(true, `Chunk 1 / ${chunks}`, 2);
      for (let i = 0; i < chunks; i++) {
        const start = i * CHUNK_SIZE;
        const end = Math.min(file.size, start + CHUNK_SIZE);
        const r = await fetch(`/api/upload/${id}/chunk/${i}`, {
          method: "PUT",
          headers: authHeaders({ "Content-Type": "application/octet-stream" }),
          body: file.slice(start, end),
        });
        if (!r.ok) throw new Error(`Chunk ${i + 1} failed (${r.status})`);
        setProg(true, `${formatBytes(end)} / ${formatBytes(file.size)}`, Math.round(((i + 1) / chunks) * 90));
      }
    } else {
      if (!els.embedUrlInput.value.trim()) throw new Error("Paste a stream URL.");
      setProg(true, "URL...", 50);
    }

    setProg(true, "Saving...", 96);
    const payload = {
      id,
      title,
      genre: els.genreInput.value.trim() || "Breaks / Tekno / Acid",
      bpm: els.bpmInput.value ? Number(els.bpmInput.value) : null,
      buyUrl: els.buyUrlInput.value.trim(),
      priceLabel: els.priceInput.value.trim(),
      durationLabel: els.durationInput.value.trim(),
      durationSeconds: state.detectedDurationSeconds,
      recordedAt: els.dateInput.value || new Date().toISOString().slice(0, 10),
      description: els.descInput.value.trim(),
      sourceType: state.uploadMode,
      hasCover: false,
    };

    if (state.uploadMode === "upload") {
      payload.totalSize = state.selectedAudioFile.size;
      payload.chunkSize = CHUNK_SIZE;
      payload.chunkCount = Math.ceil(state.selectedAudioFile.size / CHUNK_SIZE);
      payload.mimeType = state.selectedAudioFile.type || "audio/mpeg";
    } else {
      payload.embedUrl = els.embedUrlInput.value.trim();
    }

    const res = await fetch("/api/sessions", {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(d.error || "Publish failed");

    setProg(true, "OK", 100);
    showToast(`"${title}" OK`);
    els.uploadForm.reset();
    state.selectedAudioFile = null;
    els.audioFileLabel.textContent = t("dropTitle");
    els.audioFileMeta.textContent = "MP3 · WAV · M4A · OGG · FLAC";
    els.dateInput.value = new Date().toISOString().slice(0, 10);
    await fetchSessions();
    setTimeout(() => {
      setProg(false);
      closeAdmin();
    }, 350);
  } catch (err) {
    els.uploadError.textContent = err.message;
    els.uploadError.classList.remove("hidden");
    setProg(false);
  } finally {
    els.publishBtn.disabled = false;
  }
}

function setProg(v, lbl = "", pct = 0) {
  els.uploadProgress.classList.toggle("hidden", !v);
  if (v) {
    els.uploadProgressLabel.textContent = lbl;
    els.uploadProgressPct.textContent = `${pct}%`;
    els.uploadProgressFill.style.width = `${pct}%`;
  }
}

async function deleteSession(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s || !window.confirm(`Delete "${s.title}"?`)) return;
  const r = await fetch(`/api/sessions/${encodeURIComponent(id)}`, { method: "DELETE", headers: authHeaders() });
  if (r.ok) {
    if (state.activeSessionId === id) {
      els.audio.pause();
      els.audio.removeAttribute("src");
      state.activeSessionId = null;
      els.audioDeck.classList.add("hidden");
    }
    showToast(`"${s.title}" deleted`);
    await fetchSessions();
  }
}

function bindEvents() {
  $("footer-year").textContent = String(new Date().getFullYear());
  els.dateInput.value = new Date().toISOString().slice(0, 10);

  els.langSwitch.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) applyLang(b.dataset.lang);
  });

  els.openAdminBtn.addEventListener("click", openAdmin);
  els.quickUploadBtn.addEventListener("click", openAdmin);
  els.closeAdminBtn.addEventListener("click", closeAdmin);
  els.adminModal.addEventListener("click", (e) => { if (e.target === els.adminModal) closeAdmin(); });

  els.closeEmbedModal.addEventListener("click", () => { els.embedModal.classList.add("hidden"); els.embedFrameContainer.innerHTML = ""; });
  els.embedModal.addEventListener("click", (e) => { if (e.target === els.embedModal) { els.embedModal.classList.add("hidden"); els.embedFrameContainer.innerHTML = ""; } });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAdmin();
      els.embedModal.classList.add("hidden");
      els.embedFrameContainer.innerHTML = "";
    }
  });

  els.sessionsGrid.addEventListener("click", (e) => {
    const p = e.target.closest("[data-play-id]");
    if (p) { playSession(p.dataset.playId); return; }
    const d = e.target.closest("[data-delete-id]");
    if (d) deleteSession(d.dataset.deleteId);
  });

  els.deckPlayBtn.addEventListener("click", () => {
    if (!els.audio.src) return;
    if (els.audio.paused) els.audio.play().catch(() => {});
    else els.audio.pause();
  });
  els.deckRewBtn.addEventListener("click", () => { if (els.audio.src) els.audio.currentTime = Math.max(0, els.audio.currentTime - 15); });
  els.deckFwdBtn.addEventListener("click", () => { if (els.audio.src && Number.isFinite(els.audio.duration)) els.audio.currentTime = Math.min(els.audio.duration, els.audio.currentTime + 30); });
  els.deckVolumeSlider.addEventListener("input", (e) => { els.audio.volume = Number(e.target.value); });
  els.deckCloseBtn.addEventListener("click", () => { els.audio.pause(); els.audioDeck.classList.add("hidden"); state.isPlaying = false; state.activeSessionId = null; renderSessions(); });
  els.deckProgressWrap.addEventListener("click", (e) => {
    if (!els.audio.src || !Number.isFinite(els.audio.duration)) return;
    const r = els.deckProgressWrap.getBoundingClientRect();
    els.audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * els.audio.duration;
  });

  els.audio.addEventListener("play", () => { state.isPlaying = true; els.deckLiveDot.classList.add("active"); els.deckPlayText.textContent = t("pause"); renderSessions(); });
  els.audio.addEventListener("pause", () => { state.isPlaying = false; els.deckLiveDot.classList.remove("active"); els.deckPlayText.textContent = t("play"); renderSessions(); });
  els.audio.addEventListener("ended", () => { state.isPlaying = false; els.deckLiveDot.classList.remove("active"); els.deckPlayText.textContent = t("play"); renderSessions(); });
  els.audio.addEventListener("loadedmetadata", () => { if (Number.isFinite(els.audio.duration)) els.deckDuration.textContent = formatTime(els.audio.duration); });
  els.audio.addEventListener("timeupdate", () => {
    els.deckCurrentTime.textContent = formatTime(els.audio.currentTime || 0);
    if (els.audio.duration > 0) els.deckProgressFill.style.width = `${(els.audio.currentTime / els.audio.duration) * 100}%`;
  });
  els.audio.addEventListener("progress", () => {
    if (els.audio.duration > 0 && els.audio.buffered.length > 0) {
      els.deckProgressBuffered.style.width = `${Math.min(100, (els.audio.buffered.end(els.audio.buffered.length - 1) / els.audio.duration) * 100)}%`;
    }
  });

  els.adminLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.adminLoginError.classList.add("hidden");
    els.adminLoginSubmit.disabled = true;
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: els.adminPasswordInput.value }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Auth failed");
      state.isAdmin = true;
      if (d.token) { state.adminToken = d.token; sessionStorage.setItem("pol4nski_admin_token", d.token); }
      els.adminPasswordInput.value = "";
      updateAdminUI();
      showToast("Studio OK");
    } catch (err) {
      els.adminLoginError.textContent = err.message;
      els.adminLoginError.classList.remove("hidden");
    } finally {
      els.adminLoginSubmit.disabled = false;
    }
  });

  els.adminLogoutBtn.addEventListener("click", async () => {
    await fetch("/api/auth", { method: "DELETE", headers: authHeaders() }).catch(() => {});
    state.isAdmin = false;
    state.adminToken = "";
    sessionStorage.removeItem("pol4nski_admin_token");
    updateAdminUI();
  });

  els.tabModeUpload.addEventListener("click", () => setUploadMode("upload"));
  els.tabModeEmbed.addEventListener("click", () => setUploadMode("embed"));
  els.audioFileInput.addEventListener("change", (e) => { if (e.target.files?.[0]) inspectAudio(e.target.files[0]); });
  ["dragenter", "dragover"].forEach((ev) => els.audioDropzone.addEventListener(ev, (e) => { e.preventDefault(); els.audioDropzone.classList.add("dragover"); }));
  ["dragleave", "drop"].forEach((ev) => els.audioDropzone.addEventListener(ev, (e) => { e.preventDefault(); els.audioDropzone.classList.remove("dragover"); }));
  els.audioDropzone.addEventListener("drop", (e) => { if (e.dataTransfer?.files?.[0]) inspectAudio(e.dataTransfer.files[0]); });
  els.uploadForm.addEventListener("submit", handlePublish);
}

bindEvents();
applyLang(state.lang);
checkAdmin();
fetchSessions();
