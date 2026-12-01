const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

// Electronic Music & Rave Culture Chronology
const ERAS = {
  "1977": {
    year: "1977",
    coords: "51.2277° N / DÜSSELDORF",
    fig: "FIG. 01 // MOTORIK GRID",
    title: "The Machine Becomes Language",
    copy1: "Electronic sound broke with rock nostalgia and embraced strict industrial repetition. Wire, voltage, and discipline replaced guitar mythology.",
    copy2: "Düsseldorf built the skeleton: minimalist sequences designed not to entertain passively, but to lock the listener into pure rhythmic architecture.",
    hardware: "CUSTOM SEQUENCERS · TAPE LOOPS · ANALOG OSCILLATORS",
    legacy: "MINIMALIST DISCIPLINE & HYPNOTIC REPETITION",
  },
  "1985": {
    year: "1985",
    coords: "42.3314° N / DETROIT & CHICAGO",
    fig: "FIG. 02 // DRUM MACHINE RINGS",
    title: "Industrial Soul in the Ruins",
    copy1: "In post-industrial Detroit and late-night Chicago rooms, pioneers turned affordable Japanese drum machines into a radical language of futurist soul.",
    copy2: "House moved the floor from the waist down; techno wired the nervous system for tomorrow. Together they wrote the blueprint of modern club music.",
    hardware: "ROLAND TR-808 · TR-909 · TB-303 · 12-INCH VINYL",
    legacy: "ANALOG WEIGHT, GROOVE & MACHINE FUTURISM",
  },
  "1988": {
    year: "1988",
    coords: "51.5072° N / FIELDS & WAREHOUSES",
    fig: "FIG. 03 // RAVE INTERFERENCE",
    title: "All or Nothing — The Rave",
    copy1: "Sound systems escaped velvet ropes and conquered abandoned hangars and open fields. Pirate radio guided thousands into darkness until sunrise.",
    copy2: "No VIP barriers, no stages above the crowd — only speakers, strobe flashes, and the radical equality of moving together inside bass.",
    hardware: "PIRATE FM · ACID HOUSE · SOUND SYSTEM STACKS",
    legacy: "COLLECTIVE SURRENDER & TOTAL FREEDOM",
  },
  "1991": {
    year: "1991",
    coords: "52.5200° N / BERLIN CONCRETE",
    fig: "FIG. 04 // STANDING WAVES",
    title: "Bunkers, Vaults & Endurance",
    copy1: "After the wall fell, empty power stations and underground vaults turned concrete into an instrument. Reverb, steel, and darkness reshaped tempo and texture.",
    copy2: "Techno became architectural minimalism: stripped of decoration, patient across twelve-hour rooms, built on sub-bass pressure and microscopic shifts.",
    hardware: "TRESOR VAULT · DUB CHORDS · 4/4 PRESSURE",
    legacy: "CONCRETE ACOUSTICS & LONG-FORM TENSION",
  },
  "1994": {
    year: "1994",
    coords: "41.3874° N / GLOBAL UNDERGROUND",
    fig: "FIG. 05 // CROSS-RHYTHM",
    title: "Sound Without Borders",
    copy1: "Across Europe, Britain, and Mediterranean cities like Barcelona, scenes collided — dub techno, raw acid, electro, and broken rhythms merging in sweat-soaked rooms.",
    copy2: "Independent record shops and white-label pressings turned electronic music into a living borderless archive passed from crate to crate.",
    hardware: "WHITE LABELS · DUB DELAY · ELECTRO · BREAKS",
    legacy: "BORDERLESS UNDERGROUND & CRATE CULTURE",
  },
  "NOW": {
    year: "NOW",
    coords: "PRESENT / POL4NSKI",
    fig: "FIG. 06 // MONOLITH SIGNAL",
    title: "Continuation of the Floor",
    copy1: "Pol4nski stands inside this unbroken line — stripping away digital noise to honor raw earth, rave honesty, and unhurried club pressure.",
    copy2: "Every session archived here is an unedited transmission: built to be played loud, experienced end-to-end, and kept outside disposable algorithms.",
    hardware: "4× CDJ · VINYL · ANALOG HARDWARE · BLOBS ARCHIVE",
    legacy: "POL4NSKI // ALL OR NOTHING",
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
  bassLevel: 0,
};

const $ = (id) => document.getElementById(id);

const els = {
  clock: $("studio-clock"),
  heroGrooveCanvas: $("hero-groove-canvas"),
  eraCanvas: $("era-acoustic-canvas"),
  eraCoords: $("era-coords"),
  eraPatternTag: $("era-pattern-tag"),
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
  // Deck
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
  // Modal & Drawer
  embedModal: $("embed-modal"),
  embedModalTitle: $("embed-modal-title"),
  embedModalProvider: $("embed-modal-provider"),
  embedFrameContainer: $("embed-frame-container"),
  closeEmbedModal: $("close-embed-modal"),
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
  bookingForm: $("booking-form"),
  bookingStatus: $("booking-status"),
  bookingSubmitBtn: $("booking-submit-btn"),
  toastContainer: $("toast-container"),
};

// ======================================================
// 1. LIVE CLOCK + AUDIO GRAPH + MONOCHROME CANVAS ART
// ======================================================
let audioCtx = null;
let analyser = null;
let masterGain = null;
let mediaSourceNode = null;
let demoInterval = null;

function startClock() {
  const tick = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    els.clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  tick();
  setInterval(tick, 1000);
}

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

// Dual minimalist monochrome canvases: Hero Groove + Era Acoustic Sculpture
function initCanvases() {
  const heroCanvas = els.heroGrooveCanvas;
  const heroCtx = heroCanvas.getContext("2d");
  const eraCanvas = els.eraCanvas;
  const eraCtx = eraCanvas.getContext("2d");

  const timeData = new Uint8Array(256);
  const freqData = new Uint8Array(128);
  let t = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [heroCanvas, eraCanvas].forEach((c) => {
      const r = c.getBoundingClientRect();
      c.width = Math.max(1, Math.floor(r.width * dpr));
      c.height = Math.max(1, Math.floor(r.height * dpr));
    });
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    requestAnimationFrame(draw);
    const active = state.isPlaying || state.isDemoRunning;

    if (analyser && active) {
      analyser.getByteTimeDomainData(timeData);
      analyser.getByteFrequencyData(freqData);
      const low = (freqData[0] + freqData[1] + freqData[2] + freqData[3]) / (4 * 255);
      state.bassLevel = state.bassLevel * 0.78 + low * 0.22;
    } else {
      state.bassLevel *= 0.9;
    }

    t += 0.014 + state.bassLevel * 0.03;

    // A) Hero Ink Groove on Raw Stone (#100e0c ink)
    {
      const w = heroCanvas.width;
      const h = heroCanvas.height;
      const mid = h / 2;
      heroCtx.clearRect(0, 0, w, h);

      heroCtx.strokeStyle = "rgba(16, 14, 12, 0.2)";
      heroCtx.lineWidth = 1;
      heroCtx.beginPath();
      heroCtx.moveTo(0, mid);
      heroCtx.lineTo(w, mid);
      heroCtx.stroke();

      heroCtx.beginPath();
      heroCtx.strokeStyle = "#100e0c";
      heroCtx.lineWidth = active ? 2 : 1.3;

      if (analyser && active) {
        const step = w / timeData.length;
        for (let i = 0; i < timeData.length; i++) {
          const y = mid + ((timeData[i] - 128) / 128) * (h * 0.44);
          if (i === 0) heroCtx.moveTo(0, y);
          else heroCtx.lineTo(i * step, y);
        }
      } else {
        const n = 120;
        for (let i = 0; i <= n; i++) {
          const u = i / n;
          const y = mid + Math.sin(u * 18 + t * 1.4) * Math.sin(u * Math.PI) * (h * 0.22);
          if (i === 0) heroCtx.moveTo(u * w, y);
          else heroCtx.lineTo(u * w, y);
        }
      }
      heroCtx.stroke();
    }

    // B) Era Acoustic Sculpture on Volcanic Soil (#d6cec0 sand lines)
    {
      const w = eraCanvas.width;
      const h = eraCanvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const amp = 1 + state.bassLevel * 0.9;

      eraCtx.fillStyle = "#0c0a09";
      eraCtx.fillRect(0, 0, w, h);

      // Architectural hair-crosshair
      eraCtx.strokeStyle = "rgba(214, 206, 192, 0.08)";
      eraCtx.lineWidth = 1;
      eraCtx.beginPath();
      eraCtx.moveTo(cx, 0);
      eraCtx.lineTo(cx, h);
      eraCtx.moveTo(0, cy);
      eraCtx.lineTo(w, cy);
      eraCtx.stroke();

      eraCtx.strokeStyle = "rgba(214, 206, 192, 0.78)";

      if (state.era === "1977") {
        // Düsseldorf: strict horizontal motorik pulse bars
        const rows = 15;
        for (let i = 0; i < rows; i++) {
          const y = (h / (rows + 1)) * (i + 1);
          const span = (0.35 + 0.35 * Math.sin(t * 2 + i * 0.55)) * (w * 0.42) * amp;
          eraCtx.lineWidth = i % 3 === 0 ? 1.8 : 0.9;
          eraCtx.beginPath();
          eraCtx.moveTo(cx - span, y);
          eraCtx.lineTo(cx + span, y);
          eraCtx.stroke();
        }
      } else if (state.era === "1985") {
        // Detroit/Chicago: concentric drum-machine resonance rings
        const rings = 9;
        const maxR = Math.min(w, h) * 0.4;
        for (let i = 1; i <= rings; i++) {
          const r = ((i / rings) * maxR + ((t * 24) % (maxR / rings))) * (0.92 + state.bassLevel * 0.25);
          eraCtx.lineWidth = i % 2 === 0 ? 1.5 : 0.8;
          eraCtx.strokeStyle = `rgba(214, 206, 192, ${Math.max(0.12, 1 - r / (maxR * 1.15))})`;
          eraCtx.beginPath();
          eraCtx.arc(cx, cy, r, 0, Math.PI * 2);
          eraCtx.stroke();
        }
      } else if (state.era === "1988") {
        // Birth of Rave: interfering wave field
        const lines = 11;
        for (let l = 0; l < lines; l++) {
          eraCtx.beginPath();
          eraCtx.lineWidth = l === 5 ? 2 : 0.85;
          eraCtx.strokeStyle = `rgba(214, 206, 192, ${0.22 + (1 - Math.abs(l - 5) / 6) * 0.65})`;
          const baseY = cy + (l - 5) * (h * 0.055);
          for (let x = 0; x <= w; x += 6) {
            const u = x / w;
            const wave =
              Math.sin(u * 12 + t * 2 + l * 0.4) * 18 * amp +
              Math.cos(u * 26 - t * 1.3 - l * 0.2) * 8 * amp;
            const y = baseY + wave * Math.sin(u * Math.PI);
            if (x === 0) eraCtx.moveTo(x, y);
            else eraCtx.lineTo(x, y);
          }
          eraCtx.stroke();
        }
      } else if (state.era === "1991") {
        // Berlin Concrete: architectural perspective monolith slabs
        const slabs = 10;
        for (let i = 0; i < slabs; i++) {
          const f = (i + 1) / slabs;
          const rw = w * 0.72 * f * (0.96 + state.bassLevel * 0.08);
          const rh = h * 0.72 * f * (0.96 + state.bassLevel * 0.08);
          eraCtx.lineWidth = i === slabs - 1 ? 1.8 : 0.85;
          eraCtx.strokeStyle = `rgba(214, 206, 192, ${0.15 + f * 0.65})`;
          eraCtx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
        }
      } else if (state.era === "1994") {
        // Global Underground: cross-rhythm polar harmonic web
        const spokes = 24;
        const rad = Math.min(w, h) * 0.36;
        eraCtx.beginPath();
        for (let i = 0; i <= spokes * 4; i++) {
          const a = (i / (spokes * 4)) * Math.PI * 2;
          const r = rad * (0.68 + 0.28 * Math.sin(a * 5 + t * 2.2) * amp);
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) eraCtx.moveTo(x, y);
          else eraCtx.lineTo(x, y);
        }
        eraCtx.closePath();
        eraCtx.lineWidth = 1.4;
        eraCtx.stroke();
      } else {
        // NOW — Pol4nski: Stark unified earth monolith & live orbital horizon
        const size = Math.min(w, h) * 0.42;
        eraCtx.fillStyle = "rgba(214, 206, 192, 0.92)";
        eraCtx.fillRect(cx - size * 0.28, cy - size * 0.62, size * 0.56, size * 1.24);
        eraCtx.strokeStyle = "#100e0c";
        eraCtx.lineWidth = 2;
        eraCtx.beginPath();
        eraCtx.moveTo(cx - size * 0.45, cy + Math.sin(t * 2) * 14 * amp);
        eraCtx.lineTo(cx + size * 0.45, cy - Math.sin(t * 2) * 14 * amp);
        eraCtx.stroke();
      }
    }
  };
  draw();
}

// ======================================================
// 2. DEEP RAW 134 BPM ANALOG WAREHOUSE PULSE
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
  const bpm = 134;
  const stepMs = (60 / bpm / 4) * 1000;

  const triggerStep = () => {
    const now = ctx.currentTime;

    // Deep sub warehouse kick
    if (step % 4 === 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(126, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      gain.gain.setValueAtTime(0.82, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
      osc.connect(gain).connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    // Crisp offbeat hat
    if (step % 4 === 2) {
      const len = Math.floor(ctx.sampleRate * 0.045);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6800;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      src.connect(hp).connect(g).connect(masterGain);
      src.start(now);
    }

    // Dark minimal dub chord stab
    if (step === 6 || step === 14) {
      const freqs = [130.81, 155.56, 196.0, 233.08]; // Cm7
      const flt = ctx.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(step === 6 ? 820 : 540, now);
      flt.frequency.exponentialRampToValueAtTime(170, now + 0.42);
      flt.Q.value = 2.8;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.14, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      flt.connect(env).connect(masterGain);
      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        osc.connect(flt);
        osc.start(now);
        osc.stop(now + 0.46);
      });
    }

    step = (step + 1) % 16;
  };

  state.isDemoRunning = true;
  state.activeSessionId = "__demo__";
  els.demoSynthBtn.classList.add("active");
  els.demoSynthLabel.textContent = "STOP SIGNAL";
  els.audioDeck.classList.remove("hidden");
  els.deckLiveDot.classList.add("active");
  els.deckTitle.textContent = "ANALOG WAREHOUSE PULSE";
  els.deckSub.textContent = "134 BPM // LIVE PROCEDURAL SIGNAL";
  els.deckPlayText.textContent = "PAUSE";
  els.deckCurrentTime.textContent = "LIVE";
  els.deckDuration.textContent = "134 BPM";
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
  els.demoSynthLabel.textContent = "PLAY SIGNAL";
  if (state.activeSessionId === "__demo__") {
    state.activeSessionId = null;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = "PLAY";
    els.deckProgressFill.style.width = "0%";
  }
}

// ======================================================
// 3. CHRONOLOGY RENDERER
// ======================================================
function renderLineage() {
  const era = ERAS[state.era] || ERAS["1977"];
  els.lineageTabs.querySelectorAll(".era-node").forEach((btn) => {
    const active = btn.dataset.era === state.era;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  els.eraCoords.textContent = era.coords;
  els.eraPatternTag.textContent = era.fig;

  els.lineageStage.innerHTML = `
    <div>
      <div class="era-big-year">${escapeHtml(era.year)}</div>
      <h3 class="era-headline">${escapeHtml(era.title)}</h3>
    </div>
    <p class="era-copy">${escapeHtml(era.copy1)}</p>
    <p class="era-copy">${escapeHtml(era.copy2)}</p>
    <div class="era-specs">
      <div><span>ARTIFACTS</span><span>${escapeHtml(era.hardware)}</span></div>
      <div><span>ESSENCE</span><span>${escapeHtml(era.legacy)}</span></div>
    </div>
  `;
}

// ======================================================
// 4. HELPERS & ARCHIVE API
// ======================================================
function showToast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message.toUpperCase();
  els.toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.2s ease";
    setTimeout(() => el.remove(), 220);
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
  ).slice(0, 6);

  const items = [
    { key: "all", label: `ALL (${state.sessions.length})` },
    { key: "upload", label: "DIRECT AUDIO" },
    { key: "embed", label: "EXTERNAL" },
    ...genres.map((g) => ({ key: `genre:${g}`, label: g.toUpperCase() })),
  ];

  els.filterBar.innerHTML = items
    .map(
      (c) =>
        `<button type="button" class="filter-tab ${state.filter === c.key ? "active" : ""}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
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
  els.heroCountLabel.textContent = `ARCHIVE / ${String(state.sessions.length).padStart(2, "0")}`;

  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }

  els.emptyArchive.classList.add("hidden");
  const list = getFilteredSessions();

  if (list.length === 0) {
    els.sessionsGrid.innerHTML = `<div class="catalog-empty"><p>NO SESSIONS MATCH THIS FILTER.</p></div>`;
    return;
  }

  els.sessionsGrid.innerHTML = list
    .map((s, idx) => {
      const cat = String(list.length - idx).padStart(2, "0");
      const isCurrent = state.activeSessionId === s.id;
      const isPlayingThis = isCurrent && state.isPlaying;
      const durationText =
        s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");

      const artHtml = s.coverUrl
        ? `<img src="${escapeHtml(s.coverUrl)}" alt="${escapeHtml(s.title)}" loading="lazy" />`
        : `<span>P4/${cat}</span>`;

      const sourceLabel =
        s.sourceType === "upload"
          ? "DIRECT STREAM"
          : (s.embedProvider || "EXTERNAL").toUpperCase();

      const tracklistHtml =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="cat-details">
               <summary>TRACKLIST (${s.tracklist.length})</summary>
               <ol class="cat-tracklist">${s.tracklist
                 .map((t) => `<li>${escapeHtml(t)}</li>`)
                 .join("")}</ol>
             </details>`
          : "";

      const deleteBtn = state.isAdmin
        ? `<button type="button" class="cat-del-btn" data-delete-id="${escapeHtml(s.id)}">DEL</button>`
        : "";

      return `
        <article class="catalog-row ${isCurrent ? "is-playing" : ""}" data-session-id="${escapeHtml(s.id)}">
          <div class="catalog-row-main">
            <span class="cat-num">${cat}</span>
            <div class="cat-art">${artHtml}</div>
            <div class="cat-info">
              <h3 class="cat-title">${escapeHtml(s.title)}</h3>
              <div class="cat-sub">${escapeHtml(s.venue || "POL4NSKI ARCHIVE")}${s.description ? ` — ${escapeHtml(s.description)}` : ""}</div>
            </div>
            <div class="cat-meta">
              <span>${escapeHtml((s.genre || "TECHNO").toUpperCase())}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}</span>
              <small>${escapeHtml(sourceLabel)}${durationText ? ` · ${escapeHtml(durationText)}` : ""}${s.recordedAt ? ` · ${escapeHtml(s.recordedAt)}` : ""}</small>
            </div>
            <div class="cat-actions">
              <button type="button" class="cat-play-btn" data-play-id="${escapeHtml(s.id)}">
                ${isPlayingThis ? "PAUSE" : "PLAY"}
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
      els.audio.play().catch((e) => showToast(`Playback error: ${e.message}`));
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
  els.audio.play().catch((err) => showToast(`Audio error: ${err.message}`));
  renderSessions();
}

function openEmbedModal(session) {
  if (!session.embedSrc) {
    if (session.embedUrl) window.open(session.embedUrl, "_blank", "noopener,noreferrer");
    return;
  }
  els.embedModalProvider.textContent = `${(session.embedProvider || "EXTERNAL").toUpperCase()} STREAM`;
  els.embedModalTitle.textContent = session.title.toUpperCase();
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
  els.adminTriggerLabel.textContent = state.isAdmin ? "STUDIO ON" : "STUDIO";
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
  els.audioFileLabel.textContent = file.name.toUpperCase();
  els.audioFileMeta.textContent = `${formatBytes(file.size)} · READY`;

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
    showUploadError("ENTER A SESSION TITLE.");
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
        showUploadError("SELECT AN AUDIO FILE FIRST.");
        els.publishBtn.disabled = false;
        return;
      }

      const chunkCount = Math.ceil(file.size / CHUNK_SIZE);
      setProgress(true, `UPLOADING CHUNK 1 / ${chunkCount}`, 2);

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
        showUploadError("PASTE A SOUNDCLOUD, MIXCLOUD, OR YOUTUBE URL.");
        els.publishBtn.disabled = false;
        return;
      }
      setProgress(true, "VALIDATING URL...", 45);
    }

    if (coverFile) {
      setProgress(true, "UPLOADING ARTWORK...", 92);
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

    setProgress(true, "ARCHIVING...", 96);

    const payload = {
      id: sessionId,
      title,
      genre: els.genreInput.value.trim() || "HYPNOTIC TECHNO",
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

    setProgress(true, "ARCHIVED", 100);
    showToast(`ARCHIVED "${title}".`);

    els.uploadForm.reset();
    state.selectedAudioFile = null;
    state.detectedDurationSeconds = null;
    els.audioFileLabel.textContent = "DROP OR SELECT AUDIO FILE";
    els.audioFileMeta.textContent = "MP3 · WAV · M4A · OGG · FLAC — CHUNKED BLOBS STREAMING";
    els.dateInput.value = new Date().toISOString().slice(0, 10);

    await fetchSessions();
    setTimeout(() => {
      setProgress(false);
      closeAdminDrawer();
    }, 450);
  } catch (err) {
    showUploadError(err.message || "UPLOAD FAILED.");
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
  if (!window.confirm(`Delete "${session.title}" from archive?`)) return;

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
    showToast(`DELETED "${session.title}".`);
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

  els.lineageTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".era-node");
    if (!btn) return;
    state.era = btn.dataset.era;
    renderLineage();
  });

  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-tab");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    renderSessions();
  });

  els.sessionsGrid.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-id]");
    if (playBtn) {
      playSessionById(playBtn.dataset.playId);
      return;
    }
    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) deleteSessionById(delBtn.dataset.deleteId);
  });

  els.demoSynthBtn.addEventListener("click", toggleDemoSynth);
  els.emptySignalBtn.addEventListener("click", toggleDemoSynth);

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
      if (!res.ok) throw new Error(data.error || "AUTHENTICATION FAILED.");
      state.isAdmin = true;
      if (data.token) {
        state.adminToken = data.token;
        sessionStorage.setItem("pol4nski_admin_token", data.token);
      }
      els.adminPasswordInput.value = "";
      updateAdminUI();
      showToast("STUDIO UNLOCKED.");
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
    showToast("STUDIO LOCKED.");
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

  els.bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.bookingSubmitBtn.disabled = true;
    els.bookingStatus.textContent = "SENDING...";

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
      els.bookingStatus.textContent = "DISPATCH RECEIVED.";
      showToast("DISPATCH RECEIVED.");
    } catch {
      els.bookingStatus.textContent = "SUBMISSION FAILED.";
      showToast("SUBMISSION FAILED.");
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

// Init
startClock();
renderLineage();
initCanvases();
bindEvents();
checkAdminStatus();
fetchSessions();
