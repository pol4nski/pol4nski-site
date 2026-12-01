const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks (well inside Netlify's 4.5 MB binary limit)
const DEFAULT_COVER = "/images/cover-session-default.jpg";

const state = {
  sessions: [],
  filter: "all",
  isAdmin: false,
  adminToken: sessionStorage.getItem("pol4nski_admin_token") || "",
  uploadMode: "upload",
  selectedAudioFile: null,
  detectedDurationSeconds: null,
  activeSessionId: null,
  isPlaying: false,
  isDemoRunning: false,
};

// DOM references
const $ = (id) => document.getElementById(id);

const els = {
  sessionsGrid: $("sessions-grid"),
  sessionsLoading: $("sessions-loading"),
  emptyArchive: $("empty-archive"),
  filterBar: $("filter-bar"),
  statCount: $("stat-sessions-count"),
  openAdminBtn: $("open-admin-btn"),
  adminTriggerLabel: $("admin-trigger-label"),
  sessionsUploadCta: $("sessions-upload-cta"),
  emptyOpenAdminBtn: $("empty-open-admin-btn"),
  emptySignalBtn: $("empty-signal-btn"),
  demoSynthBtn: $("demo-synth-btn"),
  demoSynthLabel: $("demo-synth-label"),
  // Deck
  audioDeck: $("audio-deck"),
  audio: $("global-audio"),
  deckCover: $("deck-cover"),
  deckTitle: $("deck-title"),
  deckSub: $("deck-sub"),
  deckPlayBtn: $("deck-play-btn"),
  deckIconPlay: $("deck-icon-play"),
  deckIconPause: $("deck-icon-pause"),
  deckRewBtn: $("deck-rew-btn"),
  deckFwdBtn: $("deck-fwd-btn"),
  deckMuteBtn: $("deck-mute-btn"),
  deckVolumeSlider: $("deck-volume-slider"),
  deckCloseBtn: $("deck-close-btn"),
  deckCurrentTime: $("deck-current-time"),
  deckDuration: $("deck-duration"),
  deckProgressWrap: $("deck-progress-wrap"),
  deckProgressFill: $("deck-progress-fill"),
  deckProgressBuffered: $("deck-progress-buffered"),
  visualizerCanvas: $("deck-visualizer"),
  // Embed modal
  embedModal: $("embed-modal"),
  embedModalTitle: $("embed-modal-title"),
  embedModalProvider: $("embed-modal-provider"),
  embedFrameContainer: $("embed-frame-container"),
  closeEmbedModal: $("close-embed-modal"),
  // Admin drawer
  adminDrawer: $("admin-drawer"),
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
  venueInput: $("session-venue"),
  dateInput: $("session-date"),
  durationInput: $("session-duration"),
  coverFileInput: $("session-cover-file"),
  descInput: $("session-desc"),
  tracklistInput: $("session-tracklist"),
  uploadProgress: $("upload-progress"),
  uploadProgressLabel: $("upload-progress-label"),
  uploadProgressPct: $("upload-progress-pct"),
  uploadProgressFill: $("upload-progress-fill"),
  uploadError: $("upload-error"),
  publishBtn: $("publish-session-btn"),
  // Booking form
  bookingForm: $("booking-form"),
  bookingStatus: $("booking-status"),
  bookingSubmitBtn: $("booking-submit-btn"),
  // Toasts
  toastContainer: $("toast-container"),
};

// Web Audio API Visualizer + Procedural Club Signal Check
let audioCtx = null;
let analyser = null;
let mediaSourceNode = null;
let rafId = null;
let demoInterval = null;
let demoMasterGain = null;

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.82;
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function connectAudioElementToAnalyser() {
  const ctx = ensureAudioContext();
  if (!ctx || !analyser || mediaSourceNode) return;
  try {
    mediaSourceNode = ctx.createMediaElementSource(els.audio);
    mediaSourceNode.connect(analyser);
    analyser.connect(ctx.destination);
  } catch {
    // Fallback if already connected
  }
}

function startVisualizerLoop() {
  if (rafId) return;
  const canvas = els.visualizerCanvas;
  const ctx2d = canvas.getContext("2d");
  const bufferLength = analyser ? analyser.frequencyBinCount : 32;
  const dataArray = new Uint8Array(bufferLength);

  const draw = () => {
    rafId = requestAnimationFrame(draw);
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);

    const bars = 24;
    const gap = 3;
    const barW = (canvas.width - gap * (bars - 1)) / bars;

    if (analyser && (state.isPlaying || state.isDemoRunning)) {
      analyser.getByteFrequencyData(dataArray);
    } else {
      dataArray.fill(10);
    }

    for (let i = 0; i < bars; i++) {
      const val = dataArray[i] || 8;
      const norm = Math.max(0.08, val / 255);
      const barH = Math.round(norm * (canvas.height - 2));
      const x = i * (barW + gap);
      const y = canvas.height - barH;

      const grad = ctx2d.createLinearGradient(0, canvas.height, 0, 0);
      grad.addColorStop(0, "#c8ff00");
      grad.addColorStop(1, "#00e5ff");
      ctx2d.fillStyle = state.isPlaying || state.isDemoRunning ? grad : "rgba(255,255,255,0.16)";
      ctx2d.fillRect(x, y, barW, barH);
    }
  };
  draw();
}

// Procedural Dark Techno Loop for "Signal Check" (lets anyone test the deck & visualizer immediately)
function toggleDemoSynth() {
  if (state.isDemoRunning) {
    stopDemoSynth();
    return;
  }
  if (!els.audio.paused) {
    els.audio.pause();
  }

  const ctx = ensureAudioContext();
  if (!ctx || !analyser) {
    showToast("Web Audio is unavailable in this browser.", true);
    return;
  }

  demoMasterGain = ctx.createGain();
  demoMasterGain.gain.value = 0.28;
  demoMasterGain.connect(analyser);
  analyser.connect(ctx.destination);

  let step = 0;
  const bpm = 136;
  const stepMs = (60 / bpm / 4) * 1000;
  const bassNotes = [55, 55, 65.41, 55, 55, 73.42, 55, 49];

  const triggerStep = () => {
    const now = ctx.currentTime;
    // Four-on-the-floor warehouse kick
    if (step % 4 === 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      gain.gain.setValueAtTime(0.9, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain).connect(demoMasterGain);
      osc.start(now);
      osc.stop(now + 0.25);
    }

    // Offbeat metallic hi-hat
    if (step % 4 === 2) {
      const bufferSize = ctx.sampleRate * 0.05;
      const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const out = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) out[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 7200;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      noise.connect(hp).connect(g).connect(demoMasterGain);
      noise.start(now);
    }

    // Hypnotic rolling sub/acid pulse
    if (step % 2 === 1) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(bassNotes[(step >> 1) % bassNotes.length], now);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420 + (step % 8) * 140, now);
      filter.Q.value = 6;
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(filter).connect(g).connect(demoMasterGain);
      osc.start(now);
      osc.stop(now + 0.15);
    }

    step = (step + 1) % 16;
  };

  state.isDemoRunning = true;
  state.activeSessionId = "__demo__";
  els.demoSynthBtn.classList.add("active");
  els.demoSynthLabel.textContent = "Stop Signal";
  els.audioDeck.classList.remove("hidden");
  els.deckCover.src = DEFAULT_COVER;
  els.deckTitle.textContent = "LIVE MODULAR SIGNAL CHECK (136 BPM)";
  els.deckSub.textContent = "POL4NSKI // PROCEDURAL TEST LOOP";
  els.deckCurrentTime.textContent = "LIVE";
  els.deckDuration.textContent = "∞";
  els.deckProgressFill.style.width = "100%";
  updatePlayPauseIcons(true);
  startVisualizerLoop();

  triggerStep();
  demoInterval = setInterval(triggerStep, stepMs);
}

function stopDemoSynth() {
  if (!state.isDemoRunning) return;
  clearInterval(demoInterval);
  demoInterval = null;
  if (demoMasterGain) {
    try {
      demoMasterGain.disconnect();
    } catch {}
    demoMasterGain = null;
  }
  state.isDemoRunning = false;
  els.demoSynthBtn.classList.remove("active");
  els.demoSynthLabel.textContent = "Signal Check";
  if (state.activeSessionId === "__demo__") {
    state.activeSessionId = null;
    updatePlayPauseIcons(false);
  }
}

// Helpers
function showToast(message, isError = false) {
  const el = document.createElement("div");
  el.className = `toast ${isError ? "toast-error" : ""}`;
  el.textContent = message;
  els.toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 3600);
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(rem)}` : `${pad(m)}:${pad(rem)}`;
}

function formatBytes(bytes) {
  if (!bytes) return "0 B";
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`;
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function authHeaders(extra = {}) {
  const headers = { ...extra };
  if (state.adminToken) {
    headers.Authorization = `Bearer ${state.adminToken}`;
  }
  return headers;
}

// API Calls
async function checkAdminStatus() {
  try {
    const res = await fetch("/api/auth", { headers: authHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    state.isAdmin = Boolean(data.authenticated);
    updateAdminUI();
  } catch {
    // Offline or local static preview
  }
}

async function fetchSessions() {
  els.sessionsLoading.classList.remove("hidden");
  els.emptyArchive.classList.add("hidden");
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.sessions = Array.isArray(data.sessions) ? data.sessions : [];
  } catch (err) {
    console.warn("Could not load sessions from /api/sessions:", err);
    state.sessions = [];
  } finally {
    els.sessionsLoading.classList.add("hidden");
    renderFilters();
    renderSessions();
  }
}

function renderFilters() {
  const genres = Array.from(
    new Set(state.sessions.map((s) => s.genre).filter(Boolean))
  ).slice(0, 6);

  const chips = [
    { key: "all", label: `All (${state.sessions.length})` },
    { key: "upload", label: "Direct Audio" },
    { key: "embed", label: "External Mixes" },
    ...genres.map((g) => ({ key: `genre:${g}`, label: g })),
  ];

  els.filterBar.innerHTML = chips
    .map(
      (c) =>
        `<button type="button" class="filter-chip ${state.filter === c.key ? "active" : ""}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
    )
    .join("");
}

function getFilteredSessions() {
  if (state.filter === "all") return state.sessions;
  if (state.filter === "upload" || state.filter === "embed") {
    return state.sessions.filter((s) => s.sourceType === state.filter);
  }
  if (state.filter.startsWith("genre:")) {
    const target = state.filter.slice(6);
    return state.sessions.filter((s) => s.genre === target);
  }
  return state.sessions;
}

function renderSessions() {
  els.statCount.textContent = String(state.sessions.length).padStart(2, "0");

  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }

  els.emptyArchive.classList.add("hidden");
  const list = getFilteredSessions();

  if (list.length === 0) {
    els.sessionsGrid.innerHTML = `<p class="section-desc">No sessions match this filter yet.</p>`;
    return;
  }

  els.sessionsGrid.innerHTML = list
    .map((s) => {
      const isCurrent = state.activeSessionId === s.id;
      const isPlayingThis = isCurrent && state.isPlaying;
      const cover = s.coverUrl || DEFAULT_COVER;
      const sourceBadge =
        s.sourceType === "upload"
          ? `<span class="badge badge-accent">DIRECT AUDIO</span>`
          : `<span class="badge badge-cyan">${escapeHtml((s.embedProvider || "EXTERNAL").toUpperCase())}</span>`;

      const durationText =
        s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");

      const tracklistHtml =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="session-tracklist-details">
               <summary>Tracklist (${s.tracklist.length} tracks)</summary>
               <ol class="tracklist-ol">${s.tracklist
                 .map((t) => `<li>${escapeHtml(t)}</li>`)
                 .join("")}</ol>
             </details>`
          : "";

      const deleteBtn = state.isAdmin
        ? `<button type="button" class="btn-delete-session" data-delete-id="${escapeHtml(s.id)}">Delete</button>`
        : "";

      const playIcon = isPlayingThis
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>`;

      return `
        <article class="session-card ${isCurrent ? "is-playing" : ""}" data-session-id="${escapeHtml(s.id)}">
          <div class="session-cover-wrap">
            <img src="${escapeHtml(cover)}" alt="${escapeHtml(s.title)}" class="session-cover" loading="lazy" />
            <div class="session-cover-overlay">
              <div class="session-badges">
                ${sourceBadge}
                ${s.bpm ? `<span class="badge">${escapeHtml(s.bpm)} BPM</span>` : ""}
              </div>
              <div class="session-play-row">
                <button type="button" class="card-play-btn" data-play-id="${escapeHtml(s.id)}" aria-label="Play ${escapeHtml(s.title)}">
                  ${playIcon}
                </button>
                ${durationText ? `<span class="session-duration-tag">${escapeHtml(durationText)}</span>` : ""}
              </div>
            </div>
          </div>
          <div class="session-body">
            <div class="session-meta-line">
              <span>${escapeHtml(s.genre || "Techno")}</span>
              <span>·</span>
              <span>${escapeHtml(s.recordedAt || "")}</span>
            </div>
            <h3 class="session-title">${escapeHtml(s.title)}</h3>
            ${s.description ? `<p class="session-desc">${escapeHtml(s.description)}</p>` : ""}
            ${tracklistHtml}
            <div class="session-card-footer">
              <span class="session-venue">${escapeHtml(s.venue || "Pol4nski Studio Archive")}</span>
              ${deleteBtn}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Playback
function updatePlayPauseIcons(playing) {
  els.deckIconPlay.classList.toggle("hidden", playing);
  els.deckIconPause.classList.toggle("hidden", !playing);
}

function playSessionById(id) {
  const session = state.sessions.find((s) => s.id === id);
  if (!session) return;

  if (session.sourceType === "embed") {
    stopDemoSynth();
    if (!els.audio.paused) els.audio.pause();
    openEmbedModal(session);
    return;
  }

  stopDemoSynth();

  if (state.activeSessionId === session.id) {
    if (els.audio.paused) {
      els.audio.play().catch((e) => showToast(`Playback error: ${e.message}`, true));
    } else {
      els.audio.pause();
    }
    return;
  }

  state.activeSessionId = session.id;
  els.audioDeck.classList.remove("hidden");
  els.deckCover.src = session.coverUrl || DEFAULT_COVER;
  els.deckTitle.textContent = session.title;
  els.deckSub.textContent = `${session.genre}${session.bpm ? ` · ${session.bpm} BPM` : ""}${session.venue ? ` · ${session.venue}` : ""}`;
  els.deckCurrentTime.textContent = "00:00";
  els.deckDuration.textContent =
    session.durationLabel ||
    (session.durationSeconds ? formatTime(session.durationSeconds) : "--:--");
  els.deckProgressFill.style.width = "0%";
  els.deckProgressBuffered.style.width = "0%";

  connectAudioElementToAnalyser();
  startVisualizerLoop();

  els.audio.src = session.audioUrl || `/api/audio/${session.id}`;
  els.audio.volume = Number(els.deckVolumeSlider.value);
  els.audio.play().catch((err) => {
    showToast(`Could not start audio playback: ${err.message}`, true);
  });
  renderSessions();
}

function openEmbedModal(session) {
  if (!session.embedSrc) {
    if (session.embedUrl) {
      window.open(session.embedUrl, "_blank", "noopener,noreferrer");
    }
    return;
  }
  els.embedModalProvider.textContent = `${(session.embedProvider || "EXTERNAL").toUpperCase()} STREAM`;
  els.embedModalTitle.textContent = session.title;
  els.embedFrameContainer.innerHTML = `<iframe src="${escapeHtml(session.embedSrc)}" allow="autoplay; encrypted-media; fullscreen" loading="lazy" title="${escapeHtml(session.title)}"></iframe>`;
  els.embedModal.classList.remove("hidden");
}

function closeEmbedModal() {
  els.embedModal.classList.add("hidden");
  els.embedFrameContainer.innerHTML = "";
}

// Admin Drawer & Auth
function updateAdminUI() {
  els.openAdminBtn.classList.toggle("is-unlocked", state.isAdmin);
  els.adminTriggerLabel.textContent = state.isAdmin ? "Studio Unlocked" : "Studio Admin";
  els.sessionsUploadCta.classList.toggle("hidden", !state.isAdmin);
  els.adminLoginView.classList.toggle("hidden", state.isAdmin);
  els.adminConsoleView.classList.toggle("hidden", !state.isAdmin);
  renderSessions();
}

function openAdminDrawer() {
  els.adminDrawer.classList.remove("hidden");
  els.adminLoginError.classList.add("hidden");
  els.uploadError.classList.add("hidden");
  if (!state.isAdmin) {
    setTimeout(() => els.adminPasswordInput.focus(), 60);
  }
}

function closeAdminDrawer() {
  els.adminDrawer.classList.add("hidden");
}

function setUploadMode(mode) {
  state.uploadMode = mode;
  els.tabModeUpload.classList.toggle("active", mode === "upload");
  els.tabModeEmbed.classList.toggle("active", mode === "embed");
  els.uploadFileGroup.classList.toggle("hidden", mode !== "upload");
  els.embedUrlGroup.classList.toggle("hidden", mode !== "embed");
  els.uploadError.classList.add("hidden");
}

// Client-side image resize for cover art (keeps uploads instant & < 200 KB)
async function compressCoverImage(file) {
  const bitmap = await createImageBitmap(file);
  const maxDim = 800;
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Cover compression failed"))),
      "image/jpeg",
      0.86
    );
  });
}

function inspectAudioFile(file) {
  state.selectedAudioFile = file;
  state.detectedDurationSeconds = null;
  els.audioFileLabel.textContent = file.name;
  els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${file.type || "audio/mpeg"} · Ready for chunked upload`;

  if (!els.titleInput.value.trim()) {
    const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    els.titleInput.value = cleanName;
  }

  // Probe duration locally in browser
  const objectUrl = URL.createObjectURL(file);
  const probe = new Audio();
  probe.preload = "metadata";
  probe.onloadedmetadata = () => {
    if (Number.isFinite(probe.duration) && probe.duration > 0) {
      state.detectedDurationSeconds = Math.round(probe.duration);
      els.durationInput.value = formatTime(probe.duration);
      els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${formatTime(probe.duration)} · Ready for chunked upload`;
    }
    URL.revokeObjectURL(objectUrl);
  };
  probe.onerror = () => URL.revokeObjectURL(objectUrl);
  probe.src = objectUrl;
}

function generateClientSessionId() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `set-${Date.now().toString(36)}-${hex}`;
}

async function handlePublishSession(e) {
  e.preventDefault();
  els.uploadError.classList.add("hidden");

  const title = els.titleInput.value.trim();
  if (!title) {
    showUploadError("Please enter a session title.");
    return;
  }

  const sessionId = generateClientSessionId();
  const tracklist = els.tracklistInput.value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  els.publishBtn.disabled = true;

  try {
    let hasCover = false;
    const coverFile = els.coverFileInput.files?.[0];

    if (state.uploadMode === "upload") {
      const file = state.selectedAudioFile;
      if (!file) {
        showUploadError("Please choose an audio file (MP3, WAV, M4A, OGG, or FLAC).");
        els.publishBtn.disabled = false;
        return;
      }

      const chunkCount = Math.ceil(file.size / CHUNK_SIZE);
      setProgress(true, `Uploading chunk 1 / ${chunkCount}...`, 2);

      for (let i = 0; i < chunkCount; i++) {
        const start = i * CHUNK_SIZE;
        const end = Math.min(file.size, start + CHUNK_SIZE);
        const slice = file.slice(start, end);

        const res = await fetch(`/api/upload/${sessionId}/chunk/${i}`, {
          method: "PUT",
          headers: authHeaders({ "Content-Type": "application/octet-stream" }),
          body: slice,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Chunk ${i + 1} failed (${res.status})`);
        }

        const pct = Math.round(((i + 1) / chunkCount) * 88);
        setProgress(
          true,
          `Uploaded ${formatBytes(end)} / ${formatBytes(file.size)} (chunk ${i + 1}/${chunkCount})`,
          pct
        );
      }
    } else {
      const url = els.embedUrlInput.value.trim();
      if (!url) {
        showUploadError("Please paste a SoundCloud, Mixcloud, or YouTube URL.");
        els.publishBtn.disabled = false;
        return;
      }
      setProgress(true, "Validating external mix URL...", 40);
    }

    if (coverFile) {
      setProgress(true, "Optimizing & uploading artwork...", 92);
      const compressed = await compressCoverImage(coverFile);
      const coverRes = await fetch(`/api/upload/${sessionId}/cover`, {
        method: "PUT",
        headers: authHeaders({ "Content-Type": "image/jpeg" }),
        body: compressed,
      });
      if (!coverRes.ok) {
        const errData = await coverRes.json().catch(() => ({}));
        throw new Error(errData.error || "Cover upload failed");
      }
      hasCover = true;
    }

    setProgress(true, "Publishing session metadata...", 96);

    const payload = {
      id: sessionId,
      title,
      genre: els.genreInput.value.trim() || "Hypnotic Techno",
      bpm: els.bpmInput.value ? Number(els.bpmInput.value) : null,
      venue: els.venueInput.value.trim(),
      recordedAt: els.dateInput.value || new Date().toISOString().slice(0, 10),
      durationLabel: els.durationInput.value.trim(),
      durationSeconds: state.detectedDurationSeconds,
      description: els.descInput.value.trim(),
      tracklist,
      sourceType: state.uploadMode,
      hasCover,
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

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Failed to publish (${res.status})`);
    }

    setProgress(true, "Published!", 100);
    showToast(`Session "${title}" published to archive.`);

    // Reset form
    els.uploadForm.reset();
    state.selectedAudioFile = null;
    state.detectedDurationSeconds = null;
    els.audioFileLabel.textContent = "Drop DJ set audio here or click to browse";
    els.audioFileMeta.textContent = "MP3, WAV, M4A, OGG, FLAC · Supports full 2h+ sets via chunked Blobs streaming";
    els.dateInput.value = new Date().toISOString().slice(0, 10);

    await fetchSessions();
    setTimeout(() => {
      setProgress(false);
      closeAdminDrawer();
    }, 450);
  } catch (err) {
    showUploadError(err.message || "Upload failed.");
    setProgress(false);
  } finally {
    els.publishBtn.disabled = false;
  }
}

function setProgress(visible, label = "", pct = 0) {
  els.uploadProgress.classList.toggle("hidden", !visible);
  if (visible) {
    els.uploadProgressLabel.textContent = label;
    els.uploadProgressPct.textContent = `${pct}%`;
    els.uploadProgressFill.style.width = `${pct}%`;
  }
}

function showUploadError(msg) {
  els.uploadError.textContent = msg;
  els.uploadError.classList.remove("hidden");
}

async function deleteSessionById(id) {
  const session = state.sessions.find((s) => s.id === id);
  if (!session) return;
  if (!window.confirm(`Delete "${session.title}" and all its stored audio chunks?`)) {
    return;
  }

  try {
    const res = await fetch(`/api/sessions/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Delete failed (${res.status})`);
    }
    if (state.activeSessionId === id) {
      els.audio.pause();
      els.audio.removeAttribute("src");
      state.activeSessionId = null;
      els.audioDeck.classList.add("hidden");
    }
    showToast(`Deleted "${session.title}".`);
    await fetchSessions();
  } catch (err) {
    showToast(err.message, true);
  }
}

// Event Listeners
function bindEvents() {
  $("footer-year").textContent = String(new Date().getFullYear());
  els.dateInput.value = new Date().toISOString().slice(0, 10);

  // Filter chips
  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    renderSessions();
  });

  // Session card actions (Play / Delete)
  els.sessionsGrid.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-id]");
    if (playBtn) {
      playSessionById(playBtn.dataset.playId);
      return;
    }
    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) {
      deleteSessionById(delBtn.dataset.deleteId);
    }
  });

  // Demo signal check
  els.demoSynthBtn.addEventListener("click", toggleDemoSynth);
  els.emptySignalBtn.addEventListener("click", toggleDemoSynth);

  // Admin drawer open/close
  els.openAdminBtn.addEventListener("click", openAdminDrawer);
  els.sessionsUploadCta.addEventListener("click", openAdminDrawer);
  els.emptyOpenAdminBtn.addEventListener("click", openAdminDrawer);
  els.closeAdminBtn.addEventListener("click", closeAdminDrawer);
  els.adminDrawer.addEventListener("click", (e) => {
    if (e.target === els.adminDrawer) closeAdminDrawer();
  });

  // Keyboard shortcuts: Escape closes modals, Shift+A opens Studio Admin
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAdminDrawer();
      closeEmbedModal();
    }
  });

  // Embed modal close
  els.closeEmbedModal.addEventListener("click", closeEmbedModal);
  els.embedModal.addEventListener("click", (e) => {
    if (e.target === els.embedModal) closeEmbedModal();
  });

  // Admin login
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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }
      state.isAdmin = true;
      if (data.token) {
        state.adminToken = data.token;
        sessionStorage.setItem("pol4nski_admin_token", data.token);
      }
      els.adminPasswordInput.value = "";
      updateAdminUI();
      showToast("Studio Console unlocked.");
    } catch (err) {
      els.adminLoginError.textContent = err.message;
      els.adminLoginError.classList.remove("hidden");
    } finally {
      els.adminLoginSubmit.disabled = false;
    }
  });

  // Admin logout
  els.adminLogoutBtn.addEventListener("click", async () => {
    await fetch("/api/auth", { method: "DELETE", headers: authHeaders() }).catch(() => {});
    state.isAdmin = false;
    state.adminToken = "";
    sessionStorage.removeItem("pol4nski_admin_token");
    updateAdminUI();
    showToast("Studio Console locked.");
  });

  // Mode tabs
  els.tabModeUpload.addEventListener("click", () => setUploadMode("upload"));
  els.tabModeEmbed.addEventListener("click", () => setUploadMode("embed"));

  // Audio file drag & drop + change
  els.audioFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) inspectAudioFile(file);
  });

  ["dragenter", "dragover"].forEach((evt) => {
    els.audioDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      els.audioDropzone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((evt) => {
    els.audioDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      els.audioDropzone.classList.remove("dragover");
    });
  });

  els.audioDropzone.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) inspectAudioFile(file);
  });

  // Publish form
  els.uploadForm.addEventListener("submit", handlePublishSession);

  // Audio Deck controls
  els.deckPlayBtn.addEventListener("click", () => {
    if (state.isDemoRunning) {
      stopDemoSynth();
      return;
    }
    if (!els.audio.src) return;
    if (els.audio.paused) {
      els.audio.play().catch(() => {});
    } else {
      els.audio.pause();
    }
  });

  els.deckRewBtn.addEventListener("click", () => {
    if (els.audio.src) els.audio.currentTime = Math.max(0, els.audio.currentTime - 15);
  });

  els.deckFwdBtn.addEventListener("click", () => {
    if (els.audio.src && Number.isFinite(els.audio.duration)) {
      els.audio.currentTime = Math.min(els.audio.duration, els.audio.currentTime + 30);
    }
  });

  els.deckMuteBtn.addEventListener("click", () => {
    els.audio.muted = !els.audio.muted;
    els.deckMuteBtn.style.opacity = els.audio.muted ? "0.45" : "1";
  });

  els.deckVolumeSlider.addEventListener("input", (e) => {
    els.audio.volume = Number(e.target.value);
    if (demoMasterGain) demoMasterGain.gain.value = Number(e.target.value) * 0.3;
  });

  els.deckCloseBtn.addEventListener("click", () => {
    stopDemoSynth();
    els.audio.pause();
    els.audioDeck.classList.add("hidden");
    state.isPlaying = false;
    state.activeSessionId = null;
    renderSessions();
  });

  els.deckProgressWrap.addEventListener("click", (e) => {
    if (!els.audio.src || !Number.isFinite(els.audio.duration)) return;
    const rect = els.deckProgressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    els.audio.currentTime = ratio * els.audio.duration;
  });

  els.audio.addEventListener("play", () => {
    state.isPlaying = true;
    updatePlayPauseIcons(true);
    renderSessions();
  });

  els.audio.addEventListener("pause", () => {
    state.isPlaying = false;
    updatePlayPauseIcons(false);
    renderSessions();
  });

  els.audio.addEventListener("ended", () => {
    state.isPlaying = false;
    updatePlayPauseIcons(false);
    renderSessions();
  });

  els.audio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(els.audio.duration)) {
      els.deckDuration.textContent = formatTime(els.audio.duration);
    }
  });

  els.audio.addEventListener("timeupdate", () => {
    const cur = els.audio.currentTime || 0;
    const dur = els.audio.duration || 0;
    els.deckCurrentTime.textContent = formatTime(cur);
    if (dur > 0) {
      const pct = (cur / dur) * 100;
      els.deckProgressFill.style.width = `${pct}%`;
      els.deckProgressWrap.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
  });

  els.audio.addEventListener("progress", () => {
    const dur = els.audio.duration || 0;
    if (dur > 0 && els.audio.buffered.length > 0) {
      const bufEnd = els.audio.buffered.end(els.audio.buffered.length - 1);
      els.deckProgressBuffered.style.width = `${Math.min(100, (bufEnd / dur) * 100)}%`;
    }
  });

  // Netlify Forms Booking AJAX submit
  els.bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.bookingSubmitBtn.disabled = true;
    els.bookingStatus.textContent = "Transmitting...";

    try {
      const formData = new FormData(els.bookingForm);
      const body = new URLSearchParams(formData).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      els.bookingForm.reset();
      els.bookingStatus.textContent = "Dispatch received. Thank you.";
      showToast("Booking inquiry transmitted.");
    } catch {
      els.bookingStatus.textContent = "Could not submit — try again once deployed on Netlify.";
      showToast("Booking form submission failed.", true);
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

// Init
bindEvents();
checkAdminStatus();
fetchSessions();
