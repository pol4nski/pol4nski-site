const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

// Electronic Music, Sound System & Rave Culture Lineage
const ERAS = {
  "1970s": {
    kicker: "1970s · KINGSTON & DÜSSELDORF",
    title: "Sound Systems & The First Machines",
    p1: "Two foundations that still define underground dance music: Jamaican sound systems turning bass into a physical communal ritual in the street, and German pioneers stripping music down to pure synthetic repetition.",
    p2: "Before clubs existed as we know them, heavy speakers and early sequencers proved that low frequency and rhythm could unite a crowd without hierarchy.",
    artifacts: "Sound System Stacks · Dub Echo · Analog Sequencers · Tape Loops",
  },
  "1985": {
    kicker: "1985 · DETROIT & CHICAGO",
    title: "Drum Machines & Industrial Soul",
    p1: "In Detroit and Chicago, artists transformed affordable Roland hardware — TR-808, TR-909, TB-303 — into a raw futurist language. House moved the floor; techno opened the horizon.",
    p2: "Pressed onto 12-inch vinyl and played in dark basements, this was music made with limited tools and total conviction.",
    artifacts: "TR-808 · TR-909 · TB-303 · 12-Inch Pressings",
  },
  "1988": {
    kicker: "1988 · FIELDS & WAREHOUSES",
    title: "All or Nothing — The Birth of Rave",
    p1: "Acid house and rave culture broke out of commercial clubs into abandoned warehouses, fields, and pirate radio frequencies. No velvet ropes, no VIP areas — only darkness, sound, and collective freedom.",
    p2: "All or nothing: staying until sunrise in an autonomous space built by the people who showed up.",
    artifacts: "Acid House · Pirate Radio · Warehouse Parties · Collective Ritual",
  },
  "1992": {
    kicker: "1992 · UK & EUROPE",
    title: "Breakbeat, Jungle & Free Party Culture",
    p1: "Sampled funk breaks sped up to 140–170 BPM collided with heavy reggae sub-bass to birth Breakbeat Hardcore and Jungle — while nomadic crews like Spiral Tribe carried free sound systems across Europe.",
    p2: "Tribe, Acid Techno, and Free Tekno turned forgotten spaces and rural roads into temporary sound cathedrals.",
    artifacts: "Amen Break · Jungle · Spiral Tribe · Free Tekno · 23",
  },
  "1996": {
    kicker: "1996—2010s · INDEPENDENT SOUND SYSTEMS",
    title: "Bass, Concrete & Local Crews",
    p1: "From Bristol and London to Berlin, Andalusia, and Catalonia, local collectives kept the flame alive — building wooden scoops by hand and blending Breakbeat, DnB, Techno, Acid, and Dub.",
    p2: "In Reus and Tarragona, independent sound system culture forged a tight-knit underground community driven purely by passion.",
    artifacts: "Hand-Built Scoops · Breakbeat · Jungle · Techno · Tribe",
  },
  "NOW": {
    kicker: "PRESENT · POL4NSKI & BREAKING BEATS",
    title: "World Is Better at 140 BPM",
    p1: "Pol4nski carries this entire lineage forward alongside the Breaking Beats crew — bridging Breakbeat, Jungle, Techno, Tribe, and heavy bass pressure.",
    p2: "Every session archived on this site is an unedited transmission: built for the sound system, kept outside algorithms.",
    artifacts: "Pol4nski · @breakingbeats_ · Reus Sound System Culture · 140 BPM",
  },
};

const state = {
  activePanel: null,
  era: "1970s",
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
  bassLevel: 0,
};

const $ = (id) => document.getElementById(id);

const els = {
  bgDustCanvas: $("bg-dust-canvas"),
  aboutWaveCanvas: $("about-wave-canvas"),
  footerStudioLink: $("footer-studio-link"),
  lineageTabs: $("lineage-tabs"),
  lineageStage: $("lineage-stage"),
  sessionsGrid: $("sessions-grid"),
  sessionsLoading: $("sessions-loading"),
  emptyArchive: $("empty-archive"),
  filterBar: $("filter-bar"),
  sessionsUploadCta: $("sessions-upload-cta"),
  emptyOpenAdminBtn: $("empty-open-admin-btn"),
  emptySignalBtn: $("empty-signal-btn"),
  demoSynthBtn: $("demo-synth-btn"),
  demoSynthLabel: $("demo-synth-label"),
  toggleBookingFormBtn: $("toggle-booking-form-btn"),
  // Bottom player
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
  // Studio panel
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
// 1. HASH-BASED PANEL NAVIGATION (Dimension Style)
// ======================================================
const VALID_PANELS = new Set(["sessions", "culture", "about", "contact", "studio"]);

function openPanel(name, updateHash = true) {
  if (!VALID_PANELS.has(name)) {
    closePanels(updateHash);
    return;
  }

  state.activePanel = name;
  document.body.classList.add("is-panel-open");

  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${name}`);
  });

  if (updateHash && window.location.hash !== `#${name}`) {
    history.pushState(null, "", `#${name}`);
  }

  if (name === "studio" && !state.isAdmin) {
    setTimeout(() => els.adminPasswordInput.focus(), 80);
  }
  if (name === "about") {
    resizeAboutCanvas();
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closePanels(updateHash = true) {
  state.activePanel = null;
  document.body.classList.remove("is-panel-open");
  document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
  if (updateHash && window.location.hash) {
    history.pushState(null, "", window.location.pathname);
  }
}

function syncFromHash() {
  const hash = window.location.hash.replace(/^#/, "").toLowerCase();
  if (VALID_PANELS.has(hash)) {
    openPanel(hash, false);
  } else {
    closePanels(false);
  }
}

// ======================================================
// 2. SUBTLE ATMOSPHERIC DUST & MINIMAL WAVEFORM CANVAS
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
    analyser.smoothingTimeConstant = 0.82;
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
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

let resizeAboutCanvas = () => {};

function initVisuals() {
  // Subtle organic earth dust motes in background
  const bg = els.bgDustCanvas;
  const bgCtx = bg.getContext("2d");
  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.4,
    vx: (Math.random() - 0.5) * 0.00018,
    vy: -0.00008 - Math.random() * 0.00015,
    a: 0.1 + Math.random() * 0.25,
  }));

  const resizeBg = () => {
    bg.width = window.innerWidth;
    bg.height = window.innerHeight;
  };
  resizeBg();
  window.addEventListener("resize", resizeBg);

  // About panel subtle horizontal wave (optional)
  const wave = els.aboutWaveCanvas;
  const waveCtx = wave ? wave.getContext("2d") : null;
  const timeData = new Uint8Array(256);
  let phase = 0;

  resizeAboutCanvas = () => {
    if (!wave) return;
    const r = wave.getBoundingClientRect();
    if (r.width === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    wave.width = Math.floor(r.width * dpr);
    wave.height = Math.floor(r.height * dpr);
  };
  resizeAboutCanvas();
  window.addEventListener("resize", resizeAboutCanvas);

  const frame = () => {
    requestAnimationFrame(frame);
    phase += 0.015;

    // Background gentle floating mineral dust
    bgCtx.clearRect(0, 0, bg.width, bg.height);
    for (const p of particles) {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      bgCtx.fillStyle = `rgba(236, 229, 216, ${p.a})`;
      bgCtx.beginPath();
      bgCtx.arc(p.x * bg.width, p.y * bg.height, p.r, 0, Math.PI * 2);
      bgCtx.fill();
    }

    // About waveform (only draw when present & visible)
    if (wave && waveCtx && state.activePanel === "about" && wave.width > 0) {
      const w = wave.width;
      const h = wave.height;
      const mid = h / 2;
      waveCtx.clearRect(0, 0, w, h);

      waveCtx.strokeStyle = "rgba(236, 229, 216, 0.12)";
      waveCtx.lineWidth = 1;
      waveCtx.beginPath();
      waveCtx.moveTo(0, mid);
      waveCtx.lineTo(w, mid);
      waveCtx.stroke();

      const active = state.isPlaying || state.isDemoRunning;
      waveCtx.beginPath();
      waveCtx.strokeStyle = "rgba(236, 229, 216, 0.72)";
      waveCtx.lineWidth = 1.4;

      if (analyser && active) {
        analyser.getByteTimeDomainData(timeData);
        const step = w / timeData.length;
        for (let i = 0; i < timeData.length; i++) {
          const y = mid + ((timeData[i] - 128) / 128) * (h * 0.42);
          if (i === 0) waveCtx.moveTo(0, y);
          else waveCtx.lineTo(i * step, y);
        }
      } else {
        const pts = 120;
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const y = mid + Math.sin(u * 14 + phase) * Math.sin(u * Math.PI) * (h * 0.22);
          if (i === 0) waveCtx.moveTo(u * w, y);
          else waveCtx.lineTo(u * w, y);
        }
      }
      waveCtx.stroke();
    }
  };
  frame();
}

// ======================================================
// 3. 140 BPM BREAKBEAT / BASS SIGNAL TEST
// ======================================================
function toggleDemoSynth() {
  if (state.isDemoRunning) {
    stopDemoSynth();
    return;
  }
  if (!els.audio.paused) els.audio.pause();

  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain) {
    showToast("Web Audio unavailable.");
    return;
  }

  let step = 0;
  const bpm = 140;
  const stepMs = (60 / bpm / 4) * 1000;
  // Classic 140 BPM broken-beat kick/snare groove
  const kickSteps = new Set([0, 6, 10]);
  const snareSteps = new Set([4, 12]);
  const subNotes = { 0: 46.25, 6: 46.25, 10: 55.0, 14: 41.2 };

  const triggerStep = () => {
    const now = ctx.currentTime;

    if (kickSteps.has(step)) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
      g.gain.setValueAtTime(0.8, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(g).connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.23);
    }

    if (snareSteps.has(step)) {
      const len = Math.floor(ctx.sampleRate * 0.11);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1800;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      src.connect(bp).connect(g).connect(masterGain);
      src.start(now);
    }

    if (step % 2 === 0) {
      const len = Math.floor(ctx.sampleRate * 0.03);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 7600;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      src.connect(hp).connect(g).connect(masterGain);
      src.start(now);
    }

    if (subNotes[step]) {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(subNotes[step], now);
      flt.type = "lowpass";
      flt.frequency.value = 240;
      g.gain.setValueAtTime(0.35, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(flt).connect(g).connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.3);
    }

    step = (step + 1) % 16;
  };

  state.isDemoRunning = true;
  state.activeSessionId = "__demo__";
  els.demoSynthLabel.textContent = "STOP 140 BPM PULSE";
  els.audioDeck.classList.remove("hidden");
  els.deckLiveDot.classList.add("active");
  els.deckTitle.textContent = "140 BPM Break Signal";
  els.deckSub.textContent = "POL4NSKI · LIVE SYNTH";
  els.deckPlayText.textContent = "PAUSE";
  els.deckCurrentTime.textContent = "LIVE";
  els.deckDuration.textContent = "140 BPM";
  els.deckProgressFill.style.width = "100%";

  triggerStep();
  demoInterval = setInterval(triggerStep, stepMs);
}

function stopDemoSynth() {
  if (!state.isDemoRunning) return;
  clearInterval(demoInterval);
  demoInterval = null;
  state.isDemoRunning = false;
  els.demoSynthLabel.textContent = "TEST 140 BPM BREAK PULSE";
  if (state.activeSessionId === "__demo__") {
    state.activeSessionId = null;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "PLAY";
    els.deckProgressFill.style.width = "0%";
  }
}

// ======================================================
// 4. CULTURE LINEAGE & SESSIONS API
// ======================================================
function renderLineage() {
  const era = ERAS[state.era] || ERAS["1970s"];
  els.lineageTabs.querySelectorAll(".era-btn").forEach((btn) => {
    const active = btn.dataset.era === state.era;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  els.lineageStage.innerHTML = `
    <div class="era-kicker">${escapeHtml(era.kicker)}</div>
    <h3>${escapeHtml(era.title)}</h3>
    <p>${escapeHtml(era.p1)}</p>
    <p>${escapeHtml(era.p2)}</p>
    <div class="era-artifacts">${escapeHtml(era.artifacts)}</div>
  `;
}

function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  els.toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 3400);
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
  ).slice(0, 5);

  const items = [
    { key: "all", label: `ALL (${state.sessions.length})` },
    { key: "upload", label: "DIRECT AUDIO" },
    { key: "embed", label: "EXTERNAL" },
    ...genres.map((g) => ({ key: `genre:${g}`, label: g })),
  ];

  els.filterBar.innerHTML = items
    .map(
      (c) =>
        `<button type="button" class="filter-btn ${state.filter === c.key ? "active" : ""}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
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
  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }

  els.emptyArchive.classList.add("hidden");
  const list = getFilteredSessions();

  if (list.length === 0) {
    els.sessionsGrid.innerHTML = `<div class="empty-state"><p class="empty-sub">No sessions match this filter.</p></div>`;
    return;
  }

  els.sessionsGrid.innerHTML = list
    .map((s, idx) => {
      const num = String(list.length - idx).padStart(2, "0");
      const isCurrent = state.activeSessionId === s.id;
      const isPlayingThis = isCurrent && state.isPlaying;
      const durationText =
        s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");

      const thumb = s.coverUrl
        ? `<img src="${escapeHtml(s.coverUrl)}" alt="${escapeHtml(s.title)}" loading="lazy" />`
        : `<span>${num}</span>`;

      const sourceLabel =
        s.sourceType === "upload"
          ? "DIRECT"
          : (s.embedProvider || "EXTERNAL").toUpperCase();

      const tracklistHtml =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="session-tracklist">
               <summary>TRACKLIST (${s.tracklist.length})</summary>
               <ol>${s.tracklist.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ol>
             </details>`
          : "";

      const deleteBtn = state.isAdmin
        ? `<button type="button" class="del-pill" data-delete-id="${escapeHtml(s.id)}">×</button>`
        : "";

      return `
        <div class="session-item ${isCurrent ? "is-playing" : ""}" data-session-id="${escapeHtml(s.id)}">
          <div class="session-main">
            <div class="session-left">
              <div class="session-thumb">${thumb}</div>
              <div class="session-info">
                <h3 class="session-title">${escapeHtml(s.title)}</h3>
                <div class="session-meta">
                  ${escapeHtml(s.genre || "Set")}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}${durationText ? ` · ${escapeHtml(durationText)}` : ""} · ${escapeHtml(sourceLabel)}
                </div>
                ${s.description || s.venue ? `<p class="session-notes">${escapeHtml([s.venue, s.description].filter(Boolean).join(" — "))}</p>` : ""}
              </div>
            </div>
            <div class="session-actions">
              <button type="button" class="play-pill" data-play-id="${escapeHtml(s.id)}">
                ${isPlayingThis ? "PAUSE" : "PLAY"}
              </button>
              ${deleteBtn}
            </div>
          </div>
          ${tracklistHtml}
        </div>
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
      els.audio.play().catch((e) => showToast(`Audio error: ${e.message}`));
    } else {
      els.audio.pause();
    }
    return;
  }

  state.activeSessionId = session.id;
  els.audioDeck.classList.remove("hidden");
  els.deckTitle.textContent = session.title;
  els.deckSub.textContent = `${session.genre}${session.bpm ? ` · ${session.bpm} BPM` : ""}`;
  els.deckCurrentTime.textContent = "00:00";
  els.deckDuration.textContent =
    session.durationLabel ||
    (session.durationSeconds ? formatTime(session.durationSeconds) : "--:--");
  els.deckProgressFill.style.width = "0%";
  els.deckProgressBuffered.style.width = "0%";

  connectAudioElement();
  els.audio.src = session.audioUrl || `/api/audio/${session.id}`;
  els.audio.volume = Number(els.deckVolumeSlider.value);
  els.audio.play().catch((err) => showToast(`Audio error: ${err.message}`));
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
  els.footerStudioLink.classList.toggle("is-unlocked", state.isAdmin);
  els.footerStudioLink.textContent = state.isAdmin ? "STUDIO ●" : "STUDIO";
  els.sessionsUploadCta.classList.toggle("hidden", !state.isAdmin);
  els.adminLoginView.classList.toggle("hidden", state.isAdmin);
  els.adminConsoleView.classList.toggle("hidden", !state.isAdmin);
  renderSessions();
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
  els.audioFileMeta.textContent = `${formatBytes(file.size)} · Ready`;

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
        showUploadError("Select an audio file first.");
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
      setProgress(true, "Uploading cover...", 92);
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

    setProgress(true, "Publishing...", 96);

    const payload = {
      id: sessionId,
      title,
      genre: els.genreInput.value.trim() || "Breakbeat / Jungle",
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

    setProgress(true, "Published", 100);
    showToast(`Published "${title}"`);

    els.uploadForm.reset();
    state.selectedAudioFile = null;
    state.detectedDurationSeconds = null;
    els.audioFileLabel.textContent = "DROP OR SELECT AUDIO FILE";
    els.audioFileMeta.textContent = "MP3 · WAV · M4A · OGG · FLAC — CHUNKED BLOBS STREAMING";
    els.dateInput.value = new Date().toISOString().slice(0, 10);

    await fetchSessions();
    setTimeout(() => {
      setProgress(false);
      openPanel("sessions");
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
  if (!window.confirm(`Delete "${session.title}"?`)) return;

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
    showToast(`Deleted "${session.title}"`);
    await fetchSessions();
  } catch (err) {
    showToast(err.message);
  }
}

// ======================================================
// 5. EVENTS
// ======================================================
function bindEvents() {
  $("footer-year").textContent = String(new Date().getFullYear());
  els.dateInput.value = new Date().toISOString().slice(0, 10);

  // Panel links
  document.querySelectorAll("[data-panel]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openPanel(el.dataset.panel);
    });
  });

  // Panel close buttons
  document.querySelectorAll("[data-close-panel]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closePanels();
    });
  });

  // Click outside active panel closes it
  $("wrapper").addEventListener("click", (e) => {
    if (!state.activePanel) return;
    if (
      e.target.closest(".panel") ||
      e.target.closest("[data-panel]") ||
      e.target.closest(".audio-bar") ||
      e.target.closest(".embed-backdrop")
    ) {
      return;
    }
    closePanels();
  });

  window.addEventListener("hashchange", syncFromHash);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.embedModal.classList.contains("hidden")) {
        closeEmbedModal();
      } else if (state.activePanel) {
        closePanels();
      }
    }
  });

  // Studio shortcuts inside Sessions panel
  els.sessionsUploadCta.addEventListener("click", () => openPanel("studio"));
  els.emptyOpenAdminBtn.addEventListener("click", () => openPanel("studio"));

  // Toggle booking form in Contact panel
  els.toggleBookingFormBtn.addEventListener("click", () => {
    els.bookingForm.classList.toggle("hidden");
  });

  // Culture era buttons
  els.lineageTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".era-btn");
    if (!btn) return;
    state.era = btn.dataset.era;
    renderLineage();
  });

  // Filter buttons
  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    renderSessions();
  });

  // Session actions
  els.sessionsGrid.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-id]");
    if (playBtn) {
      playSessionById(playBtn.dataset.playId);
      return;
    }
    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) deleteSessionById(delBtn.dataset.deleteId);
  });

  // 140 BPM Break synth preview
  els.demoSynthBtn.addEventListener("click", toggleDemoSynth);
  els.emptySignalBtn.addEventListener("click", toggleDemoSynth);

  // Bottom audio player controls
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
    els.deckPlayText.textContent = "PAUSE";
    renderSessions();
  });

  els.audio.addEventListener("pause", () => {
    state.isPlaying = false;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "PLAY";
    renderSessions();
  });

  els.audio.addEventListener("ended", () => {
    state.isPlaying = false;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "PLAY";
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

  // Embed modal
  els.closeEmbedModal.addEventListener("click", closeEmbedModal);
  els.embedModal.addEventListener("click", (e) => {
    if (e.target === els.embedModal) closeEmbedModal();
  });

  // Studio auth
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
      showToast("Studio unlocked");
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
    showToast("Studio locked");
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

  // Netlify Forms Booking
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
      els.bookingStatus.textContent = "Message received.";
      showToast("Message sent");
    } catch {
      els.bookingStatus.textContent = "Could not send message.";
      showToast("Submission failed");
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

// Init
renderLineage();
initVisuals();
bindEvents();
syncFromHash();
checkAdminStatus();
fetchSessions();
