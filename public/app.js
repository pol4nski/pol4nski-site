const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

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
  vizMode: "bars", // "bars" | "scope"
  bassEnergy: 0,
  mouseX: 0.5,
  mouseY: 0.5,
};

const $ = (id) => document.getElementById(id);

const els = {
  bgCanvas: $("rave-bg-canvas"),
  heroArchiveStamp: $("hero-archive-stamp"),
  sessionsGrid: $("sessions-grid"),
  sessionsLoading: $("sessions-loading"),
  emptyArchive: $("empty-archive"),
  quickCrateList: $("quick-crate-list"),
  quickUploadBtn: $("quick-upload-btn"),
  filterBar: $("filter-bar"),
  openAdminBtn: $("open-admin-btn"),
  adminTriggerLabel: $("admin-trigger-label"),
  sessionsUploadCta: $("sessions-upload-cta"),
  emptyOpenAdminBtn: $("empty-open-admin-btn"),
  emptySignalBtn: $("empty-signal-btn"),
  demoSynthBtn: $("demo-synth-btn"),
  demoSynthLabel: $("demo-synth-label"),
  // Embedded Y2K Deck
  audio: $("global-audio"),
  cdjDisc: $("cdj-disc"),
  platterRpm: $("platter-rpm"),
  deckLiveLed: $("deck-live-led"),
  deckModeBadge: $("deck-mode-badge"),
  deckTitle: $("deck-title"),
  deckSub: $("deck-sub"),
  deckPlayBtn: $("deck-play-btn"),
  deckPlayText: $("deck-play-text"),
  deckRewBtn: $("deck-rew-btn"),
  deckFwdBtn: $("deck-fwd-btn"),
  vizModeBtn: $("viz-mode-btn"),
  deckFilterSlider: $("deck-filter-slider"),
  deckVolumeSlider: $("deck-volume-slider"),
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
  toastContainer: $("toast-container"),
};

// ======================================================
// 1. GENERATIVE AUDIO-REACTIVE Y2K RAVE BACKGROUND CANVAS
// ======================================================
function initRaveBackground() {
  const canvas = els.bgCanvas;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let t = 0;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    state.mouseX = e.clientX / Math.max(1, w);
    state.mouseY = e.clientY / Math.max(1, h);
  });

  const render = () => {
    requestAnimationFrame(render);
    const pulse = state.bassEnergy;
    t += 0.018 + pulse * 0.06;

    // Deep pitch void wash
    ctx.fillStyle = "rgba(7, 4, 13, 0.34)";
    ctx.fillRect(0, 0, w, h);

    const cx = w * (0.5 + (state.mouseX - 0.5) * 0.14);
    const cy = h * (0.42 + (state.mouseY - 0.5) * 0.12);

    // Perspective Y2K Rave Wireframe Tunnel Rings
    const rings = 14;
    for (let i = 0; i < rings; i++) {
      const z = ((i / rings) + (t * 0.16) % 1) % 1;
      const scale = Math.pow(z, 2.15) * Math.max(w, h) * 1.15;
      const alpha = Math.min(0.65, z * 0.85);
      const twist = Math.sin(t * 0.7 + i * 0.4) * 0.18;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(twist);
      ctx.strokeStyle =
        i % 2 === 0
          ? `rgba(27, 20, 255, ${alpha})`
          : `rgba(255, 0, 127, ${alpha * (0.65 + pulse * 0.6)})`;
      ctx.lineWidth = 1 + z * (1.8 + pulse * 3.5);

      const rx = scale * 0.85;
      const ry = scale * 0.52;
      ctx.strokeRect(-rx / 2, -ry / 2, rx, ry);
      ctx.restore();
    }

    // Radial laser rays from vanishing point
    const rays = 12;
    ctx.lineWidth = 1;
    for (let r = 0; r < rays; r++) {
      const angle = (r / rays) * Math.PI * 2 + t * 0.12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * w, cy + Math.sin(angle) * h);
      ctx.strokeStyle =
        r % 3 === 0
          ? `rgba(0, 240, 255, ${0.14 + pulse * 0.25})`
          : "rgba(255, 255, 255, 0.045)";
      ctx.stroke();
    }
  };
  render();
}

// ======================================================
// 2. PROCEDURAL Y2K RAVE FLYER COVER GENERATOR (ZERO AI)
// ======================================================
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function generateRaveCoverDataUrl(session, index) {
  const seed = hashString(session.id || session.title || "pol4nski");
  const palettes = [
    { bg: "#1b14ff", fg: "#ff007f", hi: "#00f0ff" },
    { bg: "#ff007f", fg: "#07040d", hi: "#ffffff" },
    { bg: "#07040d", fg: "#ff4d00", hi: "#00f0ff" },
    { bg: "#140836", fg: "#00f0ff", hi: "#ff007f" },
  ];
  const p = palettes[seed % palettes.length];
  const cat = `P4-${String(index + 1).padStart(3, "0")}`;
  const rot = (seed % 30) - 15;
  const rays = 10 + (seed % 8);
  let rayPaths = "";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const x2 = 240 + Math.cos(a) * 260;
    const y2 = 150 + Math.sin(a) * 260;
    rayPaths += `<line x1="240" y1="150" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${p.fg}" stroke-width="${i % 2 === 0 ? 5 : 2}" opacity="0.55"/>`;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
      <rect width="480" height="300" fill="${p.bg}"/>
      ${rayPaths}
      <g transform="rotate(${rot} 240 150)">
        <ellipse cx="240" cy="150" rx="190" ry="62" fill="none" stroke="${p.hi}" stroke-width="5"/>
        <ellipse cx="240" cy="150" rx="140" ry="38" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 6"/>
      </g>
      <circle cx="240" cy="150" r="46" fill="#07040d" stroke="${p.hi}" stroke-width="4"/>
      <text x="240" y="158" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-size="22" fill="#ffffff">${cat}</text>
      <text x="18" y="282" font-family="monospace" font-size="13" font-weight="bold" fill="#ffffff" opacity="0.85">POL4NSKI // RAVE ARCHIVE</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// ======================================================
// 3. WEB AUDIO ENGINE: ANALYSER + REAL DJ FILTER + 138 BPM ACID SYNTH
// ======================================================
let audioCtx = null;
let analyser = null;
let djFilterNode = null;
let masterGainNode = null;
let mediaSourceNode = null;
let vizStarted = false;
let demoInterval = null;

function ensureAudioGraph() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();

    djFilterNode = audioCtx.createBiquadFilter();
    djFilterNode.type = "lowpass";
    djFilterNode.frequency.value = Number(els.deckFilterSlider.value) || 18000;
    djFilterNode.Q.value = 4.2;

    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.value = Number(els.deckVolumeSlider.value) || 0.9;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.78;

    djFilterNode.connect(masterGainNode);
    masterGainNode.connect(analyser);
    analyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function connectAudioElement() {
  const ctx = ensureAudioGraph();
  if (!ctx || !djFilterNode || mediaSourceNode) return;
  try {
    mediaSourceNode = ctx.createMediaElementSource(els.audio);
    mediaSourceNode.connect(djFilterNode);
  } catch {
    // Already connected
  }
}

function startDeckVisualizer() {
  if (vizStarted) return;
  vizStarted = true;

  const canvas = els.visualizerCanvas;
  const ctx2d = canvas.getContext("2d");
  const freqData = new Uint8Array(64);
  const timeData = new Uint8Array(128);
  const peaks = new Float32Array(28);

  const draw = () => {
    requestAnimationFrame(draw);
    const active = state.isPlaying || state.isDemoRunning;

    ctx2d.fillStyle = "rgba(5, 2, 10, 0.45)";
    ctx2d.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle oscilloscope grid
    ctx2d.strokeStyle = "rgba(0, 240, 255, 0.1)";
    ctx2d.lineWidth = 1;
    ctx2d.beginPath();
    ctx2d.moveTo(0, canvas.height / 2);
    ctx2d.lineTo(canvas.width, canvas.height / 2);
    ctx2d.stroke();

    if (analyser && active) {
      analyser.getByteFrequencyData(freqData);
      analyser.getByteTimeDomainData(timeData);
      // Extract bass energy for background tunnel reaction
      const bassAvg = (freqData[0] + freqData[1] + freqData[2] + freqData[3]) / (4 * 255);
      state.bassEnergy = state.bassEnergy * 0.75 + bassAvg * 0.25;
    } else {
      freqData.fill(0);
      timeData.fill(128);
      state.bassEnergy *= 0.9;
    }

    if (state.vizMode === "scope") {
      ctx2d.beginPath();
      ctx2d.lineWidth = 2;
      ctx2d.strokeStyle = active ? "#00f0ff" : "rgba(255,255,255,0.22)";
      const sliceW = canvas.width / timeData.length;
      for (let i = 0; i < timeData.length; i++) {
        const v = timeData[i] / 128.0;
        const y = (v * canvas.height) / 2;
        const x = i * sliceW;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
    } else {
      const bars = 28;
      const gap = 3;
      const barW = (canvas.width - gap * (bars - 1)) / bars;
      for (let i = 0; i < bars; i++) {
        const val = active ? freqData[i] / 255 : 0.05;
        const h = Math.max(3, val * (canvas.height - 6));
        peaks[i] = Math.max(h, peaks[i] - 0.85);
        const x = i * (barW + gap);
        const y = canvas.height - h;

        const grad = ctx2d.createLinearGradient(0, canvas.height, 0, 0);
        grad.addColorStop(0, "#1b14ff");
        grad.addColorStop(0.55, "#ff007f");
        grad.addColorStop(1, "#00f0ff");
        ctx2d.fillStyle = active ? grad : "rgba(255,255,255,0.12)";
        ctx2d.fillRect(x, y, barW, h);

        // Peak hold pixel
        if (active) {
          ctx2d.fillStyle = "#ffffff";
          ctx2d.fillRect(x, canvas.height - peaks[i] - 2, barW, 2);
        }
      }
    }
  };
  draw();
}

// 138 BPM 90s Acid Rave Test Loop
function toggleDemoSynth() {
  if (state.isDemoRunning) {
    stopDemoSynth();
    return;
  }
  if (!els.audio.paused) els.audio.pause();

  const ctx = ensureAudioGraph();
  if (!ctx || !djFilterNode) {
    showToast("Web Audio unavailable in this browser.", true);
    return;
  }

  let step = 0;
  const bpm = 138;
  const stepMs = (60 / bpm / 4) * 1000;
  const acidSeq = [55, 55, 110, 55, 65.41, 55, 82.41, 73.42, 55, 110, 55, 55, 98, 82.41, 73.42, 65.41];

  const triggerStep = () => {
    const now = ctx.currentTime;

    // 909 Punch Kick
    if (step % 4 === 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
      gain.gain.setValueAtTime(0.85, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain).connect(djFilterNode);
      osc.start(now);
      osc.stop(now + 0.23);
    }

    // Crisp Offbeat Open Hat
    if (step % 4 === 2) {
      const len = Math.floor(ctx.sampleRate * 0.065);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 7800;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      src.connect(hp).connect(g).connect(djFilterNode);
      src.start(now);
    }

    // TB-303 Acid Squelch Line
    const note = acidSeq[step % acidSeq.length];
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(note, now);
    flt.type = "lowpass";
    const accent = step % 4 === 2 || step === 12;
    flt.frequency.setValueAtTime(accent ? 2100 : 880, now);
    flt.frequency.exponentialRampToValueAtTime(220, now + 0.13);
    flt.Q.value = accent ? 11 : 6;
    g.gain.setValueAtTime(accent ? 0.34 : 0.2, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(flt).connect(g).connect(djFilterNode);
    osc.start(now);
    osc.stop(now + 0.15);

    step = (step + 1) % 16;
  };

  state.isDemoRunning = true;
  state.activeSessionId = "__demo__";
  els.demoSynthBtn.classList.add("active");
  els.demoSynthLabel.textContent = "STOP RAVE LOOP";
  setDeckVisualState(true, "LIVE", "ACID RAVE SIGNAL CHECK (138 BPM)", "PROCEDURAL 909 + 303 ENGINE · TRY THE DJ FILTER KNOB →");
  els.deckCurrentTime.textContent = "LIVE";
  els.deckDuration.textContent = "138BPM";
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
  els.demoSynthLabel.textContent = "FIRE 138 BPM RAVE LOOP";
  if (state.activeSessionId === "__demo__") {
    state.activeSessionId = null;
    setDeckVisualState(false, "IDLE", "LOAD A SESSION OR HIT RAVE LOOP", "NETLIFY BLOBS 206 RANGE STREAMER · READY");
    els.deckProgressFill.style.width = "0%";
    els.deckCurrentTime.textContent = "00:00";
    els.deckDuration.textContent = "00:00";
  }
}

function setDeckVisualState(playing, modeText, title, sub) {
  els.cdjDisc.classList.toggle("spinning", playing);
  els.platterRpm.textContent = playing ? "33.3 RPM" : "STANDBY";
  els.deckLiveLed.classList.toggle("active", playing);
  els.deckPlayText.textContent = playing ? "❚❚ PAUSE" : "▶ PLAY";
  if (modeText) els.deckModeBadge.textContent = modeText;
  if (title) els.deckTitle.textContent = title;
  if (sub) els.deckSub.textContent = sub;
}

// ======================================================
// 4. HELPERS & API
// ======================================================
function showToast(message, isError = false) {
  const el = document.createElement("div");
  el.className = `toast ${isError ? "toast-error" : ""}`;
  el.textContent = message;
  els.toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.2s ease";
    setTimeout(() => el.remove(), 220);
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
  } catch (err) {
    console.warn("Could not load sessions:", err);
    state.sessions = [];
  } finally {
    els.sessionsLoading.classList.add("hidden");
    renderFilters();
    renderSessions();
    renderQuickCrate();
  }
}

function renderFilters() {
  const genres = Array.from(
    new Set(state.sessions.map((s) => s.genre).filter(Boolean))
  ).slice(0, 6);

  const chips = [
    { key: "all", label: `ALL TAPES (${state.sessions.length})` },
    { key: "upload", label: "DIRECT AUDIO" },
    { key: "embed", label: "EXTERNAL EMBEDS" },
    ...genres.map((g) => ({ key: `genre:${g}`, label: g.toUpperCase() })),
  ];

  els.filterBar.innerHTML = chips
    .map(
      (c) =>
        `<button type="button" class="filter-pill ${state.filter === c.key ? "active" : ""}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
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

function renderQuickCrate() {
  els.heroArchiveStamp.textContent = `VAULT: ${String(state.sessions.length).padStart(2, "0")} SETS`;

  if (state.sessions.length === 0) {
    els.quickCrateList.innerHTML = `
      <div class="quick-crate-empty">
        <span>NO TAPES UPLOADED YET</span>
        <small>Click UPLOAD / ADMIN to drop your first MP3/WAV or embed link.</small>
      </div>
    `;
    return;
  }

  els.quickCrateList.innerHTML = state.sessions
    .slice(0, 5)
    .map((s, idx) => {
      const active = state.activeSessionId === s.id;
      return `
        <button type="button" class="crate-row ${active ? "active" : ""}" data-play-id="${escapeHtml(s.id)}">
          <div style="min-width:0">
            <div class="crate-row-title">#0${idx + 1} ${escapeHtml(s.title)}</div>
            <div class="crate-row-meta">${escapeHtml(s.genre || "RAVE")}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}</div>
          </div>
          <span class="pink">${active && state.isPlaying ? "❚❚" : "▶"}</span>
        </button>
      `;
    })
    .join("");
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
    els.sessionsGrid.innerHTML = `<p style="color:var(--ink-muted)">NO SESSIONS MATCH THIS FILTER.</p>`;
    return;
  }

  els.sessionsGrid.innerHTML = list
    .map((s, idx) => {
      const isCurrent = state.activeSessionId === s.id;
      const isPlayingThis = isCurrent && state.isPlaying;
      const cover = s.coverUrl || generateRaveCoverDataUrl(s, idx);
      const sourceBadge =
        s.sourceType === "upload"
          ? `<span class="badge badge-pink">DIRECT BLOB</span>`
          : `<span class="badge badge-cyan">${escapeHtml((s.embedProvider || "EXTERNAL").toUpperCase())}</span>`;

      const durationText =
        s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");

      const tracklistHtml =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="session-tracklist-details">
               <summary>TRACKLIST (${s.tracklist.length})</summary>
               <ol class="tracklist-ol">${s.tracklist
                 .map((t) => `<li>${escapeHtml(t)}</li>`)
                 .join("")}</ol>
             </details>`
          : "";

      const deleteBtn = state.isAdmin
        ? `<button type="button" class="btn-delete-session" data-delete-id="${escapeHtml(s.id)}">DEL [×]</button>`
        : "";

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
                <button type="button" class="card-play-btn" data-play-id="${escapeHtml(s.id)}">
                  ${isPlayingThis ? "❚❚ PAUSE" : "▶ PLAY MIX"}
                </button>
                ${durationText ? `<span class="session-duration-tag">${escapeHtml(durationText)}</span>` : ""}
              </div>
            </div>
          </div>
          <div class="session-body">
            <div class="session-meta-line">
              <span>${escapeHtml(s.genre || "TECHNO")}</span>
              <span>//</span>
              <span>${escapeHtml(s.recordedAt || "")}</span>
            </div>
            <h3 class="session-title">${escapeHtml(s.title)}</h3>
            ${s.description ? `<p class="session-desc">${escapeHtml(s.description)}</p>` : ""}
            ${tracklistHtml}
            <div class="session-card-footer">
              <span class="session-venue">${escapeHtml(s.venue || "POL4NSKI SOUND SYSTEM")}</span>
              ${deleteBtn}
            </div>
          </div>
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
  setDeckVisualState(
    true,
    "STREAM",
    session.title,
    `${session.genre}${session.bpm ? ` // ${session.bpm} BPM` : ""}${session.venue ? ` // ${session.venue}` : ""}`
  );
  els.deckCurrentTime.textContent = "00:00";
  els.deckDuration.textContent =
    session.durationLabel ||
    (session.durationSeconds ? formatTime(session.durationSeconds) : "--:--");
  els.deckProgressFill.style.width = "0%";
  els.deckProgressBuffered.style.width = "0%";

  connectAudioElement();
  els.audio.src = session.audioUrl || `/api/audio/${session.id}`;
  els.audio.play().catch((err) => {
    showToast(`Could not start audio: ${err.message}`, true);
  });

  // Scroll smoothly up to the Y2K deck if user is far down the page
  els.cdjDisc.scrollIntoView({ behavior: "smooth", block: "nearest" });
  renderSessions();
  renderQuickCrate();
}

function openEmbedModal(session) {
  if (!session.embedSrc) {
    if (session.embedUrl) window.open(session.embedUrl, "_blank", "noopener,noreferrer");
    return;
  }
  els.embedModalProvider.textContent = `${(session.embedProvider || "EXTERNAL").toUpperCase()}_PLAYER.EXE`;
  els.embedModalTitle.textContent = session.title;
  els.embedFrameContainer.innerHTML = `<iframe src="${escapeHtml(session.embedSrc)}" allow="autoplay; encrypted-media; fullscreen" loading="lazy" title="${escapeHtml(session.title)}"></iframe>`;
  els.embedModal.classList.remove("hidden");
}

function closeEmbedModal() {
  els.embedModal.classList.add("hidden");
  els.embedFrameContainer.innerHTML = "";
}

// Admin Drawer & Upload Engine
function updateAdminUI() {
  els.openAdminBtn.classList.toggle("is-unlocked", state.isAdmin);
  els.adminTriggerLabel.textContent = state.isAdmin ? "★ ADMIN ACTIVE" : "UPLOAD / ADMIN";
  els.sessionsUploadCta.classList.toggle("hidden", !state.isAdmin);
  els.quickUploadBtn.classList.toggle("hidden", !state.isAdmin);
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
  els.audioFileMeta.textContent = `${formatBytes(file.size)} · READY FOR CHUNKED UPLOAD`;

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
      els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${formatTime(probe.duration)} · READY`;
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
        showUploadError("Please select an audio file (MP3, WAV, M4A, OGG, or FLAC).");
        els.publishBtn.disabled = false;
        return;
      }

      const chunkCount = Math.ceil(file.size / CHUNK_SIZE);
      setProgress(true, `UPLOADING CHUNK 1 / ${chunkCount}...`, 2);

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
          `UPLOADED ${formatBytes(end)} / ${formatBytes(file.size)} (${i + 1}/${chunkCount})`,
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
      setProgress(true, "VALIDATING LINK...", 45);
    }

    if (coverFile) {
      setProgress(true, "OPTIMIZING COVER ART...", 92);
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

    setProgress(true, "PUBLISHING TO VAULT...", 96);

    const payload = {
      id: sessionId,
      title,
      genre: els.genreInput.value.trim() || "Hard / Rave Techno",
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

    setProgress(true, "PUBLISHED!", 100);
    showToast(`MIX "${title}" ADDED TO VAULT.`);

    els.uploadForm.reset();
    state.selectedAudioFile = null;
    state.detectedDurationSeconds = null;
    els.audioFileLabel.textContent = "Click or drop your DJ session here";
    els.audioFileMeta.textContent = "MP3 · WAV · M4A · OGG · FLAC — Chunked Blobs streaming for full 2h+ sets";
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
  if (!window.confirm(`Delete "${session.title}" and all stored audio chunks?`)) return;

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
      setDeckVisualState(false, "IDLE", "LOAD A SESSION OR HIT RAVE LOOP", "NETLIFY BLOBS 206 RANGE STREAMER · READY");
    }
    showToast(`DELETED "${session.title}".`);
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

  // Filter pills
  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilters();
    renderSessions();
  });

  // Session grid + Quick crate clicks
  const handlePlayOrDelete = (e) => {
    const playBtn = e.target.closest("[data-play-id]");
    if (playBtn) {
      playSessionById(playBtn.dataset.playId);
      return;
    }
    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) deleteSessionById(delBtn.dataset.deleteId);
  };
  els.sessionsGrid.addEventListener("click", handlePlayOrDelete);
  els.quickCrateList.addEventListener("click", handlePlayOrDelete);

  // Rave demo synth
  els.demoSynthBtn.addEventListener("click", toggleDemoSynth);
  els.emptySignalBtn.addEventListener("click", toggleDemoSynth);

  // Visualizer mode toggle
  els.vizModeBtn.addEventListener("click", () => {
    state.vizMode = state.vizMode === "bars" ? "scope" : "bars";
    els.vizModeBtn.textContent = state.vizMode === "bars" ? "SCOPE" : "BARS";
  });

  // Live DJ Filter FX & Volume
  els.deckFilterSlider.addEventListener("input", (e) => {
    const freq = Number(e.target.value);
    if (djFilterNode && audioCtx) {
      djFilterNode.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.02);
    }
  });

  els.deckVolumeSlider.addEventListener("input", (e) => {
    const vol = Number(e.target.value);
    els.audio.volume = vol;
    if (masterGainNode && audioCtx) {
      masterGainNode.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.02);
    }
  });

  // Transport controls
  els.deckPlayBtn.addEventListener("click", () => {
    if (state.isDemoRunning) {
      stopDemoSynth();
      return;
    }
    if (!els.audio.src) {
      const firstUpload = state.sessions.find((s) => s.sourceType === "upload");
      if (firstUpload) {
        playSessionById(firstUpload.id);
      } else {
        toggleDemoSynth();
      }
      return;
    }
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

  els.deckProgressWrap.addEventListener("click", (e) => {
    if (!els.audio.src || !Number.isFinite(els.audio.duration)) return;
    const rect = els.deckProgressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    els.audio.currentTime = ratio * els.audio.duration;
  });

  els.audio.addEventListener("play", () => {
    state.isPlaying = true;
    setDeckVisualState(true);
    renderSessions();
    renderQuickCrate();
  });

  els.audio.addEventListener("pause", () => {
    state.isPlaying = false;
    setDeckVisualState(false);
    renderSessions();
    renderQuickCrate();
  });

  els.audio.addEventListener("ended", () => {
    state.isPlaying = false;
    setDeckVisualState(false);
    renderSessions();
    renderQuickCrate();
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

  // Admin drawer open/close
  els.openAdminBtn.addEventListener("click", openAdminDrawer);
  els.sessionsUploadCta.addEventListener("click", openAdminDrawer);
  els.quickUploadBtn.addEventListener("click", openAdminDrawer);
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
      if (!res.ok) throw new Error(data.error || "Authentication failed.");
      state.isAdmin = true;
      if (data.token) {
        state.adminToken = data.token;
        sessionStorage.setItem("pol4nski_admin_token", data.token);
      }
      els.adminPasswordInput.value = "";
      updateAdminUI();
      showToast("STUDIO BOOTH UNLOCKED.");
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
    showToast("STUDIO BOOTH LOCKED.");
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

  // Netlify Forms Booking AJAX
  els.bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.bookingSubmitBtn.disabled = true;
    els.bookingStatus.textContent = "TRANSMITTING...";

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
      els.bookingStatus.textContent = "DISPATCH RECEIVED ★";
      showToast("BOOKING TICKET TRANSMITTED.");
    } catch {
      els.bookingStatus.textContent = "ERROR SENDING DISPATCH.";
      showToast("Booking submission failed.", true);
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

// Init
initRaveBackground();
startDeckVisualizer();
bindEvents();
checkAdminStatus();
fetchSessions();
