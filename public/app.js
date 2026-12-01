const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

// Chronological Journey Through Electronic Music & Rave Culture
const LINEAGE_ERAS = {
  "1977": {
    year: "1977",
    coords: "51.2277° N // DÜSSELDORF",
    title: "The Machine Learns to Breathe",
    artifacts: "Kling Klang · Custom Sequencers · Motorik Repetition · Tape Loops",
    p1: "Before the club, before the warehouse, electronic music stripped away rock nostalgia and looked directly into industrial architecture. Repetition stopped being mechanical and became hypnotic.",
    p2: "Düsseldorf proved that a minimalist pulse — reduced to wire, voltage, and discipline — could carry more emotion than a full orchestra.",
    foot: "DNA // HYPNOTIC DISCIPLINE & MINIMALIST STRUCTURE",
  },
  "1985": {
    year: "1985",
    coords: "42.3314° N // DETROIT & CHICAGO",
    title: "Post-Industrial Soul & Synthetic Drums",
    artifacts: "Roland TR-808 · TR-909 · TB-303 · Radio Broadcasts · Basement Pressings",
    p1: "From the ruins of Detroit factories and late-night Chicago rooms, Black pioneers turned discarded Japanese drum machines into a futurist language of liberation, tension, and warmth.",
    p2: "House gave the body its groove; techno gave the mind its horizon. Together they created the blueprint that still vibrates through every sound system on earth.",
    foot: "DNA // WARM ANALOG WEIGHT & MACHINE SOUL",
  },
  "1988": {
    year: "1988",
    coords: "51.5072° N // FIELDS & WAREHOUSES",
    title: "All or Nothing — The Birth of Rave",
    artifacts: "Pirate Radio · Acid House · Sound Systems · 4AM Fields · Zero VIP",
    p1: "When music left commercial venues and entered abandoned warehouses and open fields, rave culture was born. No stage hierarchy, no velvet ropes — only speakers, darkness, and collective surrender.",
    p2: "It was never about spectatorship. It was an all-or-nothing temporary autonomous zone where strangers became a single organism until sunrise.",
    foot: "DNA // COLLECTIVE RITUAL & UNCOMPROMISING FREEDOM",
  },
  "1991": {
    year: "1991",
    coords: "52.5200° N // BERLIN CONCRETE",
    title: "Bunkers, Vaults & Perpetual Night",
    artifacts: "Tresor · Power Plants · Sub-Bass Acoustics · Dub Techno · 12-Hour Floors",
    p1: "As walls fell across Europe, empty vaults and brutalist power stations became cathedrals of raw sound. Concrete shaped the music: darker, deeper, stripped of ornament, built for endurance.",
    p2: "Here techno matured into architectural minimalism — long-form tension where a single filtered hi-hat shift could transform an entire room.",
    foot: "DNA // CONCRETE ACOUSTICS & LONG-FORM TENSION",
  },
  "1994": {
    year: "1994",
    coords: "41.3874° N // BARCELONA & THE GLOBAL UNDERGROUND",
    title: "Sound Systems Without Borders",
    artifacts: "Dub · Electro · Breaks · Acid · Vinyl Crates · Independent Labels",
    p1: "Across Europe, the UK, and Mediterranean cities like Barcelona, underground scenes cross-pollinated — fusing dub space, broken rhythms, raw acid lines, and deep hypnotic club pressure.",
    p2: "Independent labels and late-night rooms turned electronic music into a living global archive passed hand-to-hand on 12-inch records.",
    foot: "DNA // SONIC CROSS-POLLINATION & VINYL CULTURE",
  },
  "NOW": {
    year: "NOW",
    coords: "PRESENT // POL4NSKI",
    title: "Continuation of the Signal",
    artifacts: "4× CDJ · Vinyl · Analog Hardware · Direct Self-Hosted Archive",
    p1: "Pol4nski exists inside this lineage — refusing disposable trends in favor of earthy minimalism, physical sub-bass, and the raw sincerity of rave culture.",
    p2: "Every session uploaded to this archive is recorded as a complete, unedited journey — honoring where electronic music came from and pushing where the room can go next.",
    foot: "DNA // POL4NSKI SOUND ARCHIVE — ALL OR NOTHING",
  },
};

const state = {
  era: "1977",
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
  audioLevel: 0,
};

const $ = (id) => document.getElementById(id);

const els = {
  horizonCanvas: $("horizon-canvas"),
  heroCountLabel: $("hero-count-label"),
  lineageTabs: $("lineage-tabs"),
  lineageStage: $("lineage-stage"),
  sessionsGrid: $("sessions-grid"),
  sessionsLoading: $("sessions-loading"),
  emptyArchive: $("empty-archive"),
  filterBar: $("filter-bar"),
  openAdminBtn: $("open-admin-btn"),
  adminTriggerLabel: $("admin-trigger-label"),
  sessionsUploadCta: $("sessions-upload-cta"),
  emptyOpenAdminBtn: $("empty-open-admin-btn"),
  emptySignalBtn: $("empty-signal-btn"),
  demoSynthBtn: $("demo-synth-btn"),
  demoSynthLabel: $("demo-synth-label"),
  // Bottom archival audio bar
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
  toastContainer: $("toast-container"),
};

// ======================================================
// 1. MINIMALIST RASTER-STYLE SINGLE HORIZON WAVEFORM
// ======================================================
let audioCtx = null;
let analyser = null;
let masterGain = null;
let mediaSourceNode = null;
let demoInterval = null;

function ensureAudioGraph() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = Number(els.deckVolumeSlider.value) || 0.9;
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.85;
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function connectAudioElement() {
  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain || mediaSourceNode) return;
  try {
    mediaSourceNode = ctx.createMediaElementSource(els.audio);
    mediaSourceNode.connect(masterGain);
  } catch {}
}

function initHorizonCanvas() {
  const canvas = els.horizonCanvas;
  const ctx = canvas.getContext("2d");
  const timeData = new Uint8Array(256);
  let phase = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    requestAnimationFrame(draw);
    const w = canvas.width;
    const h = canvas.height;
    const mid = h / 2;
    phase += 0.015;

    ctx.clearRect(0, 0, w, h);

    // Quiet architectural baseline
    ctx.strokeStyle = "rgba(235, 227, 213, 0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, mid);
    ctx.lineTo(w, mid);
    ctx.stroke();

    const active = state.isPlaying || state.isDemoRunning;

    ctx.beginPath();
    ctx.lineWidth = active ? 1.8 : 1.1;
    ctx.strokeStyle = active ? "#b5633f" : "rgba(235, 227, 213, 0.55)";

    if (analyser && active) {
      analyser.getByteTimeDomainData(timeData);
      const step = w / timeData.length;
      for (let i = 0; i < timeData.length; i++) {
        const norm = (timeData[i] - 128) / 128;
        const y = mid + norm * (h * 0.42);
        const x = i * step;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    } else {
      // Calm, breathing analog sine wave when idle
      const pts = 160;
      for (let i = 0; i <= pts; i++) {
        const u = i / pts;
        const x = u * w;
        const env = Math.sin(u * Math.PI);
        const y =
          mid +
          (Math.sin(u * 14 + phase) * 0.55 + Math.sin(u * 29 - phase * 1.4) * 0.25) *
            env *
            (h * 0.16);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  };
  draw();
}

// ======================================================
// 2. DEEP DUB / DETROIT ANALOG PULSE (132 BPM)
// ======================================================
function toggleDemoSynth() {
  if (state.isDemoRunning) {
    stopDemoSynth();
    return;
  }
  if (!els.audio.paused) els.audio.pause();

  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain) {
    showToast("Web Audio unavailable in this browser.", true);
    return;
  }

  let step = 0;
  const bpm = 132;
  const stepMs = (60 / bpm / 4) * 1000;

  const triggerStep = () => {
    const now = ctx.currentTime;

    // Warm deep analog kick (4/4)
    if (step % 4 === 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.11);
      gain.gain.setValueAtTime(0.75, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain).connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.29);
    }

    // Subtle analog dust hat on offbeat
    if (step % 4 === 2) {
      const len = Math.floor(ctx.sampleRate * 0.04);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 6400;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      src.connect(bp).connect(g).connect(masterGain);
      src.start(now);
    }

    // Deep Detroit dub-techno minor chord stab every 16 steps (step 6 & 14)
    if (step === 6 || step === 14) {
      const freqs = [146.83, 174.61, 220.0, 261.63]; // Dm7
      const flt = ctx.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(step === 6 ? 780 : 520, now);
      flt.frequency.exponentialRampToValueAtTime(180, now + 0.45);
      flt.Q.value = 2.4;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.14, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

      flt.connect(env).connect(masterGain);

      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        osc.connect(flt);
        osc.start(now);
        osc.stop(now + 0.5);
      });
    }

    step = (step + 1) % 16;
  };

  state.isDemoRunning = true;
  state.activeSessionId = "__demo__";
  els.demoSynthBtn.classList.add("active");
  els.demoSynthLabel.textContent = "Stop Pulse";
  els.audioDeck.classList.remove("hidden");
  els.deckLiveDot.classList.add("active");
  els.deckTitle.textContent = "Analog Dub Pulse (132 BPM)";
  els.deckSub.textContent = "POL4NSKI // LIVE SYNTH SIGNAL";
  els.deckPlayText.textContent = "Pause";
  els.deckCurrentTime.textContent = "LIVE";
  els.deckDuration.textContent = "132 BPM";
  els.deckProgressFill.style.width = "100%";

  triggerStep();
  demoInterval = setInterval(triggerStep, stepMs);
}

function stopDemoSynth() {
  if (!state.isDemoRunning) return;
  clearInterval(demoInterval);
  demoInterval = null;
  state.isDemoRunning = false;
  els.demoSynthBtn.classList.remove("active");
  els.demoSynthLabel.textContent = "Play Pulse (132 BPM)";
  if (state.activeSessionId === "__demo__") {
    state.activeSessionId = null;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "Play";
    els.deckProgressFill.style.width = "0%";
  }
}

// ======================================================
// 3. CHRONOLOGY RENDERER
// ======================================================
function renderLineage() {
  const era = LINEAGE_ERAS[state.era] || LINEAGE_ERAS["1977"];
  els.lineageTabs.querySelectorAll(".era-tab").forEach((btn) => {
    const active = btn.dataset.era === state.era;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  els.lineageStage.innerHTML = `
    <div class="stage-left">
      <div class="stage-year-big">${escapeHtml(era.year)}</div>
      <div class="stage-coords">${escapeHtml(era.coords)}</div>
      <div class="stage-artifacts">${escapeHtml(era.artifacts)}</div>
    </div>
    <div class="stage-right">
      <h3>${escapeHtml(era.title)}</h3>
      <p>${escapeHtml(era.p1)}</p>
      <p>${escapeHtml(era.p2)}</p>
      <div class="stage-foot">${escapeHtml(era.foot)}</div>
    </div>
  `;
}

// ======================================================
// 4. HELPERS & ARCHIVE API
// ======================================================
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
  if (state.adminToken) headers.Authorization = `Bearer ${state.adminToken}`;
  return headers;
}

async function checkAdminStatus() {
  try {
    const res = await fetch("/api/auth", { headers: authHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    state.isAdmin = Boolean(data.authenticated);
    updateAdminUI();
  } catch {}
}

async function fetchSessions() {
  els.sessionsLoading.classList.remove("hidden");
  els.emptyArchive.classList.add("hidden");
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.sessions = Array.isArray(data.sessions) ? data.sessions : [];
  } catch {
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

  const items = [
    { key: "all", label: `All (${state.sessions.length})` },
    { key: "upload", label: "Direct Audio" },
    { key: "embed", label: "External" },
    ...genres.map((g) => ({ key: `genre:${g}`, label: g })),
  ];

  els.filterBar.innerHTML = items
    .map(
      (c) =>
        `<button type="button" class="filter-link ${state.filter === c.key ? "active" : ""}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
    )
    .join("");
}

function getFilteredSessions() {
  if (state.filter === "all") return state.sessions;
  if (state.filter === "upload" || state.filter === "embed") {
    return state.sessions.filter((s) => s.sourceType === state.filter);
  }
  if (state.filter.startsWith("genre:")) {
    return state.sessions.filter((s) => s.genre === state.filter.slice(6));
  }
  return state.sessions;
}

function renderSessions() {
  els.heroCountLabel.textContent = `${String(state.sessions.length).padStart(2, "0")} TRANSMISSIONS`;

  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }

  els.emptyArchive.classList.add("hidden");
  const list = getFilteredSessions();

  if (list.length === 0) {
    els.sessionsGrid.innerHTML = `<div class="archive-empty"><p class="empty-inner">No transmissions match this filter.</p></div>`;
    return;
  }

  els.sessionsGrid.innerHTML = list
    .map((s, idx) => {
      const cat = String(list.length - idx).padStart(2, "0");
      const isCurrent = state.activeSessionId === s.id;
      const isPlayingThis = isCurrent && state.isPlaying;
      const durationText =
        s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");
      const thumbHtml = s.coverUrl
        ? `<img src="${escapeHtml(s.coverUrl)}" alt="${escapeHtml(s.title)}" loading="lazy" />`
        : `<span>P4/${cat}</span>`;

      const sourceLabel =
        s.sourceType === "upload"
          ? "DIRECT STREAM"
          : (s.embedProvider || "EXTERNAL").toUpperCase();

      const tracklistHtml =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="row-details">
               <summary>Tracklist (${s.tracklist.length})</summary>
               <ol class="row-tracklist">${s.tracklist
                 .map((t) => `<li>${escapeHtml(t)}</li>`)
                 .join("")}</ol>
             </details>`
          : "";

      const deleteBtn = state.isAdmin
        ? `<button type="button" class="row-del-btn" data-delete-id="${escapeHtml(s.id)}">Del</button>`
        : "";

      return `
        <article class="archive-row ${isCurrent ? "is-playing" : ""}" data-session-id="${escapeHtml(s.id)}">
          <div class="archive-row-main">
            <span class="row-cat">${cat}.</span>
            <div class="row-thumb">${thumbHtml}</div>
            <div class="row-info">
              <h3 class="row-title">${escapeHtml(s.title)}</h3>
              <div class="row-sub">
                ${escapeHtml(s.venue || "Pol4nski Studio")}${s.description ? ` — ${escapeHtml(s.description)}` : ""}
              </div>
            </div>
            <div class="row-specs">
              <span>${escapeHtml(s.genre || "Techno")}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}</span>
              <small>${escapeHtml(sourceLabel)}${durationText ? ` · ${escapeHtml(durationText)}` : ""}${s.recordedAt ? ` · ${escapeHtml(s.recordedAt)}` : ""}</small>
            </div>
            <div class="row-actions">
              <button type="button" class="row-play-btn" data-play-id="${escapeHtml(s.id)}">
                ${isPlayingThis ? "Pause" : "Play"}
              </button>
              ${deleteBtn}
            </div>
          </div>
          ${tracklistHtml}
        </article>
      `;
    })
    .join("");
}

// Playback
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
  els.deckTitle.textContent = session.title;
  els.deckSub.textContent = `${session.genre}${session.bpm ? ` · ${session.bpm} BPM` : ""}${session.venue ? ` · ${session.venue}` : ""}`;
  els.deckCurrentTime.textContent = "00:00";
  els.deckDuration.textContent =
    session.durationLabel ||
    (session.durationSeconds ? formatTime(session.durationSeconds) : "--:--");
  els.deckProgressFill.style.width = "0%";
  els.deckProgressBuffered.style.width = "0%";

  connectAudioElement();
  els.audio.src = session.audioUrl || `/api/audio/${session.id}`;
  els.audio.volume = Number(els.deckVolumeSlider.value);
  els.audio.play().catch((err) => showToast(`Audio error: ${err.message}`, true));
  renderSessions();
}

function openEmbedModal(session) {
  if (!session.embedSrc) {
    if (session.embedUrl) window.open(session.embedUrl, "_blank", "noopener,noreferrer");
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

// Studio Admin & Chunked Blobs Upload
function updateAdminUI() {
  els.openAdminBtn.classList.toggle("is-unlocked", state.isAdmin);
  els.adminTriggerLabel.textContent = state.isAdmin ? "Studio Active" : "Studio";
  els.sessionsUploadCta.classList.toggle("hidden", !state.isAdmin);
  els.adminLoginView.classList.toggle("hidden", state.isAdmin);
  els.adminConsoleView.classList.toggle("hidden", !state.isAdmin);
  renderSessions();
}

function openAdminDrawer() {
  els.adminDrawer.classList.remove("hidden");
  els.adminLoginError.classList.add("hidden");
  els.uploadError.classList.add("hidden");
  if (!state.isAdmin) setTimeout(() => els.adminPasswordInput.focus(), 60);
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

async function compressCoverImage(file) {
  const bitmap = await createImageBitmap(file);
  const maxDim = 800;
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, w, h);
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
  els.audioFileMeta.textContent = `${formatBytes(file.size)} · Ready for upload`;

  if (!els.titleInput.value.trim()) {
    els.titleInput.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  }

  const objectUrl = URL.createObjectURL(file);
  const probe = new Audio();
  probe.preload = "metadata";
  probe.onloadedmetadata = () => {
    if (Number.isFinite(probe.duration) && probe.duration > 0) {
      state.detectedDurationSeconds = Math.round(probe.duration);
      els.durationInput.value = formatTime(probe.duration);
      els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${formatTime(probe.duration)}`;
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
        showUploadError("Select an audio file (MP3, WAV, M4A, OGG, or FLAC).");
        els.publishBtn.disabled = false;
        return;
      }

      const chunkCount = Math.ceil(file.size / CHUNK_SIZE);
      setProgress(true, `Uploading chunk 1 / ${chunkCount}`, 2);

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
        setProgress(true, `${formatBytes(end)} / ${formatBytes(file.size)}`, pct);
      }
    } else {
      const url = els.embedUrlInput.value.trim();
      if (!url) {
        showUploadError("Paste a SoundCloud, Mixcloud, or YouTube URL.");
        els.publishBtn.disabled = false;
        return;
      }
      setProgress(true, "Validating URL...", 45);
    }

    if (coverFile) {
      setProgress(true, "Uploading artwork...", 92);
      const compressed = await compressCoverImage(coverFile);
      const coverRes = await fetch(`/api/upload/${sessionId}/cover`, {
        method: "PUT",
        headers: authHeaders({ "Content-Type": "image/jpeg" }),
        body: compressed,
      });
      if (!coverRes.ok) {
        const errData = await coverRes.json().catch(() => ({}));
        throw new Error(errData.error || "Artwork upload failed");
      }
      hasCover = true;
    }

    setProgress(true, "Archiving metadata...", 96);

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
    if (!res.ok) throw new Error(data.error || `Publish failed (${res.status})`);

    setProgress(true, "Archived.", 100);
    showToast(`Archived "${title}".`);

    els.uploadForm.reset();
    state.selectedAudioFile = null;
    state.detectedDurationSeconds = null;
    els.audioFileLabel.textContent = "Select or drop audio file";
    els.audioFileMeta.textContent = "MP3, WAV, M4A, OGG, FLAC — chunked upload for full sets";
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
  if (!window.confirm(`Delete "${session.title}" from the archive?`)) return;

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

// ======================================================
// 5. EVENTS
// ======================================================
function bindEvents() {
  $("footer-year").textContent = String(new Date().getFullYear());
  els.dateInput.value = new Date().toISOString().slice(0, 10);

  // Chronology tabs
  els.lineageTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".era-tab");
    if (!btn) return;
    state.era = btn.dataset.era;
    renderLineage();
  });

  // Filter links
  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-link");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    renderSessions();
  });

  // Archive actions
  els.sessionsGrid.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-id]");
    if (playBtn) {
      playSessionById(playBtn.dataset.playId);
      return;
    }
    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) deleteSessionById(delBtn.dataset.deleteId);
  });

  // Analog dub pulse
  els.demoSynthBtn.addEventListener("click", toggleDemoSynth);
  els.emptySignalBtn.addEventListener("click", toggleDemoSynth);

  // Playback controls
  els.deckPlayBtn.addEventListener("click", () => {
    if (state.isDemoRunning) {
      stopDemoSynth();
      return;
    }
    if (!els.audio.src) return;
    if (els.audio.paused) els.audio.play().catch(() => {});
    else els.audio.pause();
  });

  els.deckRewBtn.addEventListener("click", () => {
    if (els.audio.src) els.audio.currentTime = Math.max(0, els.audio.currentTime - 15);
  });

  els.deckFwdBtn.addEventListener("click", () => {
    if (els.audio.src && Number.isFinite(els.audio.duration)) {
      els.audio.currentTime = Math.min(els.audio.duration, els.audio.currentTime + 30);
    }
  });

  els.deckVolumeSlider.addEventListener("input", (e) => {
    const vol = Number(e.target.value);
    els.audio.volume = vol;
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.02);
    }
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
    els.deckLiveDot.classList.add("active");
    els.deckPlayText.textContent = "Pause";
    renderSessions();
  });

  els.audio.addEventListener("pause", () => {
    state.isPlaying = false;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "Play";
    renderSessions();
  });

  els.audio.addEventListener("ended", () => {
    state.isPlaying = false;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "Play";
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

  // Admin Drawer
  els.openAdminBtn.addEventListener("click", openAdminDrawer);
  els.sessionsUploadCta.addEventListener("click", openAdminDrawer);
  els.emptyOpenAdminBtn.addEventListener("click", openAdminDrawer);
  els.closeAdminBtn.addEventListener("click", closeAdminDrawer);
  els.adminDrawer.addEventListener("click", (e) => {
    if (e.target === els.adminDrawer) closeAdminDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAdminDrawer();
      closeEmbedModal();
    }
  });

  els.closeEmbedModal.addEventListener("click", closeEmbedModal);
  els.embedModal.addEventListener("click", (e) => {
    if (e.target === els.embedModal) closeEmbedModal();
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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Authentication failed.");
      state.isAdmin = true;
      if (data.token) {
        state.adminToken = data.token;
        sessionStorage.setItem("pol4nski_admin_token", data.token);
      }
      els.adminPasswordInput.value = "";
      updateAdminUI();
      showToast("Studio unlocked.");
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
    showToast("Studio locked.");
  });

  els.tabModeUpload.addEventListener("click", () => setUploadMode("upload"));
  els.tabModeEmbed.addEventListener("click", () => setUploadMode("embed"));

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

  els.uploadForm.addEventListener("submit", handlePublishSession);

  // Netlify Forms Dispatch
  els.bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.bookingSubmitBtn.disabled = true;
    els.bookingStatus.textContent = "Sending...";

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
      els.bookingStatus.textContent = "Dispatch received.";
      showToast("Dispatch received.");
    } catch {
      els.bookingStatus.textContent = "Submission failed.";
      showToast("Could not send dispatch.", true);
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

// Init
renderLineage();
initHorizonCanvas();
bindEvents();
checkAdminStatus();
fetchSessions();
