const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

// Full Trilingual Copy (Catalan · Spanish · English) — Natural, Grounded Human Voice
const I18N = {
  ca: {
    pageTitle: "Pol4nski — Breakbeat · Techno · Acid",
    heroLine1: "BREAKBEAT · TECHNO · ACID",
    navSessions: "SESSIONS",
    navAbout: "SOBRE MI",
    navStory: "HISTÒRIA",
    navContact: "CONTACTE",
    navStudio: "ESTUDI",
    btnUpload: "+ PUJAR",
    sessionsIntro:
      "Sessions gravades i seleccions per escoltar senceres, directament des d'aquí o enllaçades.",
    filterAll: "TOT",
    filterDirect: "ÀUDIO DIRECTE",
    filterExternal: "EXTERN",
    emptyLead: "Encara no hi ha sessions penjades.",
    emptySub:
      "Entra a <strong>Estudi</strong> (a baix) per pujar sessions en MP3, WAV, M4A, OGG o FLAC o afegir enllaços de SoundCloud, Mixcloud i YouTube.",
    emptyFilter: "No hi ha cap sessió en aquest filtre.",
    btnOpenStudio: "OBRIR ESTUDI",
    btnSignalShort: "PROVA 140 BPM",
    aboutP1:
      "De Reus i sempre a prop d'un equip de so. Pol4nski punxa amb una idea simple: llegir la pista, trobar el ritme del moment i fer que la gent connecti, sense postures ni pressa per demostrar res.",
    aboutP2:
      "Sobretot treballa en digital, amb alguna aventura muntant directes controlats a distància des d'un <strong>iPad</strong> i una etapa produint temes propis a base de <strong>Korg Electribe</strong>. Però el que realment mana és la selecció en cabina.",
    aboutP3:
      "Amb els anys els gustos es mouen, però la base no falla: <strong>breakbeat</strong> i <strong>techno amb punts d'acid</strong> al voltant dels <strong>140 BPM</strong>, amb espai per al tribe, el jungle o el hardtek quan la nit ho demana. Una part petita d'una escena a Reus i Tarragona que aguanta gràcies a molta gent que s'hi deixa hores per pur amor a la música.",
    coreSoundTitle: "ESTILS I EQUIP",
    btnDemoStart: "PROVAR 140 BPM",
    btnDemoStop: "ATURAR 140 BPM",
    storyIntro:
      "Com va començar tot a Reus el 2015, la gent que ha format part de Breaking Beats i l'equip de so.",
    tabCrew: "COL·LECTIU",
    tabLive: "EN DIRECTE",
    contactCollective: "BREAKING BEATS · @BREAKINGBEATS_",
    contactDirectBtn: "MISSATGE / BOOKING",
    lblName: "NOM",
    lblEmail: "CORREU",
    lblSubject: "ASSUMPTE",
    lblDatePlace: "DATA I LLOC",
    lblMessage: "MISSATGE",
    optBooking: "Booking / Festa",
    optRadio: "Sound System / Ràdio",
    optCollab: "Col·laboració",
    optOther: "Altres",
    btnSend: "ENVIAR",
    studioIntro:
      "Contrasenya d'estudi per pujar sessions d'àudio (MP3, WAV, M4A, OGG, FLAC) o enllaços de SoundCloud, Mixcloud i YouTube.",
    lblPasscode: "CONTRASENYA",
    btnUnlock: "ENTRAR",
    studioUnlocked: "ESTUDI OBERT",
    btnLock: "TANCAR",
    tabDirect: "ÀUDIO DIRECTE",
    tabExternal: "ENLLAÇ EXTERN",
    dropTitle: "ARROSSEGA O TRIA L'ÀUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — PUJADA PER FRAGMENTS",
    lblEmbedUrl: "URL (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TÍTOL *",
    lblGenre: "ESTIL",
    lblVenue: "LLOC / FESTA",
    lblDate: "DATA",
    lblDuration: "DURADA",
    lblCover: "PORTADA (OPCIONAL)",
    lblNotes: "NOTES",
    lblTracklist: "TRACKLIST (UN TEMA PER LÍNIA)",
    btnPublish: "PUBLICAR SESSIÓ",
    play: "PLAY",
    pause: "PAUSA",
    directBadge: "DIRECTE",
    sending: "Enviant...",
    sentOk: "Rebut.",
    sentErr: "Error en enviar.",
    studioUnlockedToast: "Estudi obert",
    studioLockedToast: "Estudi tancat",
    chapters: {
      "2015": {
        image: "/images/soterrani-2015.jpg",
        imageClass: "is-contain",
        caption: "Primer cartell · 08.10.2015 · Soterrani Culture Club (Reus)",
        kicker: "08.10.2015 · EL SOTERRANI, REUS",
        title: "El primer dijous",
        p1: "Tot arrenca el 8 d'octubre de 2015 a la sala El Soterrani (C/ Llovera 56 – Amargura 44, Reus), en una primera nit amb Rapapunkas i Nexium. Aquell cartell va acabar sent el logo de Breaking Beats durant força temps.",
        p2: "Al principi eren només El Pardo i Pol4nski, muntant festes per ganes de posar ritmes trencats i bass a Reus.",
        artifacts: "08.10.2015 · El Soterrani (Reus) · El Pardo & Pol4nski",
      },
      crew: {
        image: "/images/breaking-beats-logo.jpg",
        imageClass: "is-contain",
        caption: "Logo oficial de Breaking Beats",
        kicker: "BREAKING BEATS · LA CREW",
        title: "Qui hi ha darrere",
        p1: "Després dels primers passos amb El Pardo, s'hi va sumar l'Àlex (DJ Slice), que més tard va tirar endavant el seu propi projecte, La Kultural, sempre amb molt bon rotllo.",
        p2: "Més endavant van entrar l'Èric GBN (Signal Noise) i el Burlo (Burlo23), deixant el grup tal com és ara juntament amb El Pardo i Pol4nski. Anys de muntar coses, equivocar-se i aprendre junts.",
        artifacts: "El Pardo · Burlo23 · Signal Noise · Pol4nski · Respecte a La Kultural",
      },
      martin: {
        image: "/images/martin-audio-stack.jpg",
        imageClass: "is-contain",
        caption: "Equip Martin Audio de Breaking Beats",
        kicker: "SOUND SYSTEM · MARTIN AUDIO",
        title: "Equip propi",
        p1: "El salt gros del col·lectiu va ser comprar un Sound System Martin Audio. Un equip que respon fort, net i que fa gaudir cada cop que s'encén.",
        p2: "Tenir caixes pròpies et canvia la manera de muntar festes: carregues, cableges, ajustes i ho fas sonar exactament com vols.",
        artifacts: "Martin Audio Sound System · Reus / Tarragona",
      },
      selector: {
        image: "/images/pol4nski-dj-bw.jpg",
        imageClass: "is-bw",
        caption: "Cabina · Digital, mesclador i control amb iPad",
        kicker: "EN DIRECTE · CABINA",
        title: "Posar el tema que toca",
        p1: "En cabina la cosa és clara: escoltar com respira la sala i no forçar res. Principalment en digital, amb algun live controlat des d'un iPad i tot l'aprenentatge d'hores fent patrons amb la Korg Electribe.",
        p2: "Breakbeat, techno, acid i 140 BPM com a casa base; la resta la decideix la nit.",
        artifacts: "Digital DJ · iPad Remote Live · Korg Electribe · 140 BPM",
      },
    },
  },
  es: {
    pageTitle: "Pol4nski — Breakbeat · Techno · Acid",
    heroLine1: "BREAKBEAT · TECHNO · ACID",
    navSessions: "SESIONES",
    navAbout: "SOBRE MÍ",
    navStory: "HISTORIA",
    navContact: "CONTACTO",
    navStudio: "ESTUDIO",
    btnUpload: "+ SUBIR",
    sessionsIntro:
      "Sesiones grabadas y selecciones para escuchar del tirón, alojadas aquí o enlazadas.",
    filterAll: "TODO",
    filterDirect: "AUDIO DIRECTO",
    filterExternal: "EXTERNO",
    emptyLead: "Todavía no hay sesiones subidas.",
    emptySub:
      "Entra en <strong>Estudio</strong> (abajo) para subir sesiones en MP3, WAV, M4A, OGG o FLAC o añadir enlaces de SoundCloud, Mixcloud y YouTube.",
    emptyFilter: "No hay sesiones en este filtro.",
    btnOpenStudio: "ABRIR ESTUDIO",
    btnSignalShort: "PRUEBA 140 BPM",
    aboutP1:
      "De Reus y siempre cerca de un equipo de sonido. Pol4nski pincha con una idea sencilla: leer la pista, pillar el punto del momento y hacer que la gente conecte, sin poses ni ganas de demostrar nada.",
    aboutP2:
      "Sobre todo trabaja en digital, con algún directo controlado a distancia desde un <strong>iPad</strong> y una buena temporada sacando temas con una <strong>Korg Electribe</strong>. Pero lo que realmente manda es la selección en cabina.",
    aboutP3:
      "Con los años los gustos se mueven, pero la base no falla: <strong>breakbeat</strong> y <strong>techno con toques de acid</strong> alrededor de los <strong>140 BPM</strong>, dejando sitio al tribe, al jungle o al hardtek cuando la noche lo pide. Una parte pequeña de una escena en Reus y Tarragona que sigue viva gracias a mucha gente que le mete horas por puro amor a la música.",
    coreSoundTitle: "ESTILOS Y EQUIPO",
    btnDemoStart: "PROBAR 140 BPM",
    btnDemoStop: "PARAR 140 BPM",
    storyIntro:
      "Cómo empezó todo en Reus en 2015, la gente de Breaking Beats y el equipo de sonido.",
    tabCrew: "COLECTIVO",
    tabLive: "EN DIRECTO",
    contactCollective: "BREAKING BEATS · @BREAKINGBEATS_",
    contactDirectBtn: "MENSAJE / BOOKING",
    lblName: "NOMBRE",
    lblEmail: "CORREO",
    lblSubject: "ASUNTO",
    lblDatePlace: "FECHA Y LUGAR",
    lblMessage: "MENSAJE",
    optBooking: "Booking / Fiesta",
    optRadio: "Sound System / Radio",
    optCollab: "Colaboración",
    optOther: "Otros",
    btnSend: "ENVIAR",
    studioIntro:
      "Contraseña de estudio para subir sesiones de audio (MP3, WAV, M4A, OGG, FLAC) o enlaces de SoundCloud, Mixcloud y YouTube.",
    lblPasscode: "CONTRASEÑA",
    btnUnlock: "ENTRAR",
    studioUnlocked: "ESTUDIO ABIERTO",
    btnLock: "CERRAR",
    tabDirect: "AUDIO DIRECTO",
    tabExternal: "ENLACE EXTERNO",
    dropTitle: "ARRASTRA O ELIGE EL AUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — SUBIDA POR FRAGMENTOS",
    lblEmbedUrl: "URL (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TÍTULO *",
    lblGenre: "ESTILO",
    lblVenue: "LUGAR / FIESTA",
    lblDate: "FECHA",
    lblDuration: "DURACIÓN",
    lblCover: "PORTADA (OPCIONAL)",
    lblNotes: "NOTAS",
    lblTracklist: "TRACKLIST (UN TEMA POR LÍNEA)",
    btnPublish: "PUBLICAR SESIÓN",
    play: "PLAY",
    pause: "PAUSA",
    directBadge: "DIRECTO",
    sending: "Enviando...",
    sentOk: "Recibido.",
    sentErr: "Error al enviar.",
    studioUnlockedToast: "Estudio abierto",
    studioLockedToast: "Estudio cerrado",
    chapters: {
      "2015": {
        image: "/images/soterrani-2015.jpg",
        imageClass: "is-contain",
        caption: "Primer cartel · 08.10.2015 · Soterrani Culture Club (Reus)",
        kicker: "08.10.2015 · EL SOTERRANI, REUS",
        title: "El primer jueves",
        p1: "Todo arranca el 8 de octubre de 2015 en la sala El Soterrani (C/ Llovera 56 – Amargura 44, Reus), en una primera noche junto a Rapapunkas y Nexium. Aquel cartel acabó siendo el logo de Breaking Beats durante bastante tiempo.",
        p2: "Al principio solo estaban El Pardo y Pol4nski, montando fiestas por ganas de poner ritmos rotos y bass en Reus.",
        artifacts: "08.10.2015 · El Soterrani (Reus) · El Pardo & Pol4nski",
      },
      crew: {
        image: "/images/breaking-beats-logo.jpg",
        imageClass: "is-contain",
        caption: "Logo oficial de Breaking Beats",
        kicker: "BREAKING BEATS · LA CREW",
        title: "Quién está detrás",
        p1: "Tras los primeros pasos con El Pardo, se sumó Àlex (DJ Slice), que más adelante montaría su propio proyecto, La Kultural, siempre con muy buen rollo.",
        p2: "Después entraron Èric GBN (Signal Noise) y Burlo (Burlo23), formando el grupo actual junto a El Pardo y Pol4nski. Años montando cosas, metiendo la pata y aprendiendo juntos.",
        artifacts: "El Pardo · Burlo23 · Signal Noise · Pol4nski · Respeto a La Kultural",
      },
      martin: {
        image: "/images/martin-audio-stack.jpg",
        imageClass: "is-contain",
        caption: "Equipo Martin Audio de Breaking Beats",
        kicker: "SOUND SYSTEM · MARTIN AUDIO",
        title: "Equipo propio",
        p1: "El gran salto del colectivo llegó al comprar un Sound System Martin Audio. Un equipo que pega limpio, fuerte y que da gusto encender.",
        p2: "Tener cajas propias cambia cómo montas cada fiesta: cargas, cableas, ajustas y lo haces sonar justo como quieres.",
        artifacts: "Martin Audio Sound System · Reus / Tarragona",
      },
      selector: {
        image: "/images/pol4nski-dj-bw.jpg",
        imageClass: "is-bw",
        caption: "Cabina · Digital, mesa y control con iPad",
        kicker: "EN DIRECTO · CABINA",
        title: "Poner el tema que toca",
        p1: "En cabina la cosa es simple: escuchar la sala y no forzar nada. Principalmente en digital, con algún directo controlado desde un iPad y las horas de rodaje haciendo patrones con la Korg Electribe.",
        p2: "Breakbeat, techno, acid y 140 BPM como casa base; el resto lo manda la noche.",
        artifacts: "Digital DJ · iPad Remote Live · Korg Electribe · 140 BPM",
      },
    },
  },
  en: {
    pageTitle: "Pol4nski — Breakbeat · Techno · Acid",
    heroLine1: "BREAKBEAT · TECHNO · ACID",
    navSessions: "SESSIONS",
    navAbout: "ABOUT",
    navStory: "STORY",
    navContact: "CONTACT",
    navStudio: "STUDIO",
    btnUpload: "+ UPLOAD",
    sessionsIntro:
      "Recorded sets and mixes to listen front to back, hosted right here or linked.",
    filterAll: "ALL",
    filterDirect: "DIRECT AUDIO",
    filterExternal: "EXTERNAL",
    emptyLead: "No sessions uploaded yet.",
    emptySub:
      "Open <strong>Studio</strong> below to upload MP3, WAV, M4A, OGG, or FLAC sets or link SoundCloud, Mixcloud, and YouTube mixes.",
    emptyFilter: "No sessions under this filter.",
    btnOpenStudio: "OPEN STUDIO",
    btnSignalShort: "140 BPM TEST",
    aboutP1:
      "From Reus, always close to a sound system. Pol4nski plays with a simple goal: read the room, catch the mood, and connect with the floor — no gimmicks and nothing to prove.",
    aboutP2:
      "Mostly digital behind the decks, with a few remote live setups driven from an <strong>iPad</strong> and a stretch writing tracks on a <strong>Korg Electribe</strong>. At the end of the day, selection comes first.",
    aboutP3:
      "Tastes shift over the years, yet the core stays put: <strong>breakbeat</strong> and <strong>techno with acid edges</strong> around <strong>140 BPM</strong>, with tribe, jungle, or hardtek slipping in when the night asks for it. One small piece of a Reus &amp; Tarragona scene kept running by plenty of people who put in the hours purely for the love of it.",
    coreSoundTitle: "SOUND & SETUP",
    btnDemoStart: "TEST 140 BPM",
    btnDemoStop: "STOP 140 BPM",
    storyIntro:
      "How it started in Reus back in 2015, the Breaking Beats crew, and the Martin Audio rig.",
    tabCrew: "CREW",
    tabLive: "LIVE",
    contactCollective: "BREAKING BEATS · @BREAKINGBEATS_",
    contactDirectBtn: "MESSAGE / BOOKING",
    lblName: "NAME",
    lblEmail: "EMAIL",
    lblSubject: "SUBJECT",
    lblDatePlace: "DATE & PLACE",
    lblMessage: "MESSAGE",
    optBooking: "Booking / Party",
    optRadio: "Sound System / Radio",
    optCollab: "Collaboration",
    optOther: "Other",
    btnSend: "SEND",
    studioIntro:
      "Studio passcode to upload audio sessions (MP3, WAV, M4A, OGG, FLAC) or SoundCloud, Mixcloud, and YouTube links.",
    lblPasscode: "PASSCODE",
    btnUnlock: "ENTER",
    studioUnlocked: "STUDIO OPEN",
    btnLock: "LOCK",
    tabDirect: "DIRECT AUDIO",
    tabExternal: "EXTERNAL LINK",
    dropTitle: "DROP OR PICK AUDIO FILE",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — CHUNKED UPLOAD",
    lblEmbedUrl: "URL (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TITLE *",
    lblGenre: "STYLE",
    lblVenue: "VENUE / PARTY",
    lblDate: "DATE",
    lblDuration: "DURATION",
    lblCover: "COVER (OPTIONAL)",
    lblNotes: "NOTES",
    lblTracklist: "TRACKLIST (ONE PER LINE)",
    btnPublish: "PUBLISH SESSION",
    play: "PLAY",
    pause: "PAUSE",
    directBadge: "DIRECT",
    sending: "Sending...",
    sentOk: "Received.",
    sentErr: "Failed to send.",
    studioUnlockedToast: "Studio open",
    studioLockedToast: "Studio locked",
    chapters: {
      "2015": {
        image: "/images/soterrani-2015.jpg",
        imageClass: "is-contain",
        caption: "First flyer · 08.10.2015 · Soterrani Culture Club (Reus)",
        kicker: "08.10.2015 · EL SOTERRANI, REUS",
        title: "First Thursday",
        p1: "It kicked off on October 8, 2015 at El Soterrani (C/ Llovera 56 – Amargura 44, Reus), on a first night with Rapapunkas and Nexium. That flyer doubled as the Breaking Beats logo for years.",
        p2: "Early on it was just El Pardo and Pol4nski, throwing nights simply to hear broken beats and proper bass in Reus.",
        artifacts: "08.10.2015 · El Soterrani (Reus) · El Pardo & Pol4nski",
      },
      crew: {
        image: "/images/breaking-beats-logo.jpg",
        imageClass: "is-contain",
        caption: "Official Breaking Beats logo",
        kicker: "BREAKING BEATS · THE CREW",
        title: "Who's Behind It",
        p1: "Not long after starting with El Pardo, Àlex (DJ Slice) jumped in — later moving on to build his own project, La Kultural, always on great terms.",
        p2: "Then Èric GBN (Signal Noise) and Burlo (Burlo23) joined, rounding out the current crew alongside El Pardo and Pol4nski. Years of throwing parties, messing up, and learning together.",
        artifacts: "El Pardo · Burlo23 · Signal Noise · Pol4nski · Shoutout La Kultural",
      },
      martin: {
        image: "/images/martin-audio-stack.jpg",
        imageClass: "is-contain",
        caption: "Breaking Beats Martin Audio stack",
        kicker: "SOUND SYSTEM · MARTIN AUDIO",
        title: "Own Rig",
        p1: "The big step forward was buying a Martin Audio sound system. Clean, punchy, and a joy every time it fires up.",
        p2: "Owning your own boxes changes everything: loading in, wiring up, tuning the room, and hearing the night exactly as intended.",
        artifacts: "Martin Audio Sound System · Reus / Tarragona",
      },
      selector: {
        image: "/images/pol4nski-dj-bw.jpg",
        imageClass: "is-bw",
        caption: "Booth · Digital rig, mixer & iPad control",
        kicker: "LIVE · BOOTH",
        title: "Right Track, Right Time",
        p1: "In the booth it's straightforward: pay attention to the room and don't force it. Mostly digital, with remote iPad live setups when it calls for it, plus plenty of past hours sketching patterns on a Korg Electribe.",
        p2: "Breakbeat, techno, acid, and 140 BPM as home base; the night decides the rest.",
        artifacts: "Digital DJ · iPad Remote Live · Korg Electribe · 140 BPM",
      },
    },
  },
};

function detectInitialLang() {
  const saved = localStorage.getItem("pol4nski_lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "ca").toLowerCase();
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("en")) return "en";
  return "ca";
}

const state = {
  lang: detectInitialLang(),
  activePanel: null,
  era: "2015",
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

const $ = (id) => document.getElementById(id);

const els = {
  langSwitch: $("lang-switch"),
  bgDustCanvas: $("bg-dust-canvas"),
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

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.ca[key] ?? key;
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  state.lang = lang;
  localStorage.setItem("pol4nski_lang", lang);
  document.documentElement.lang = lang;
  document.title = t("pageTitle");

  els.langSwitch.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key === "btnDemoStart" && state.isDemoRunning) {
      el.textContent = t("btnDemoStop");
    } else if (I18N[lang][key] !== undefined) {
      el.textContent = I18N[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (I18N[lang][key] !== undefined) {
      el.innerHTML = I18N[lang][key];
    }
  });

  updateAdminUI();
  renderLineage();
  renderFilters();
  renderSessions();
}

// ======================================================
// 1. HASH-BASED PANEL NAVIGATION
// ======================================================
const VALID_PANELS = new Set(["sessions", "about", "story", "contact", "studio"]);

function openPanel(name, updateHash = true) {
  const normalized = name === "culture" ? "story" : name;
  if (!VALID_PANELS.has(normalized)) {
    closePanels(updateHash);
    return;
  }

  state.activePanel = normalized;
  document.body.classList.add("is-panel-open");

  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${normalized}`);
  });

  if (updateHash && window.location.hash !== `#${normalized}`) {
    history.pushState(null, "", `#${normalized}`);
  }

  if (normalized === "studio" && !state.isAdmin) {
    setTimeout(() => els.adminPasswordInput.focus(), 80);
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
  if (hash === "culture" || VALID_PANELS.has(hash)) {
    openPanel(hash, false);
  } else {
    closePanels(false);
  }
}

// ======================================================
// 2. SUBTLE ATMOSPHERIC DUST & AUDIO ENGINE
// ======================================================
let audioCtx = null;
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
    masterGain.connect(audioCtx.destination);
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

function initVisuals() {
  const bg = els.bgDustCanvas;
  const bgCtx = bg.getContext("2d");
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.2,
    vx: (Math.random() - 0.5) * 0.00015,
    vy: -0.00007 - Math.random() * 0.00013,
    a: 0.07 + Math.random() * 0.2,
  }));

  const resizeBg = () => {
    bg.width = window.innerWidth;
    bg.height = window.innerHeight;
  };
  resizeBg();
  window.addEventListener("resize", resizeBg);

  const frame = () => {
    requestAnimationFrame(frame);
    bgCtx.clearRect(0, 0, bg.width, bg.height);
    for (const p of particles) {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      bgCtx.fillStyle = `rgba(236, 229, 216, ${p.a})`;
      bgCtx.beginPath();
      bgCtx.arc(p.x * bg.width, p.y * bg.height, p.r, 0, Math.PI * 2);
      bgCtx.fill();
    }
  };
  frame();
}

// ======================================================
// 3. 140 BPM BREAKBEAT / ACID SIGNAL TEST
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
  const kickSteps = new Set([0, 6, 10]);
  const snareSteps = new Set([4, 12]);
  const acidNotes = [55, 0, 55, 65.41, 0, 55, 73.42, 0, 55, 0, 82.41, 55, 0, 65.41, 49, 0];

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
      g.gain.setValueAtTime(0.26, now);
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
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      src.connect(hp).connect(g).connect(masterGain);
      src.start(now);
    }

    const note = acidNotes[step % acidNotes.length];
    if (note > 0) {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(note, now);
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(step === 6 || step === 10 ? 1100 : 540, now);
      flt.frequency.exponentialRampToValueAtTime(160, now + 0.14);
      flt.Q.value = 6.5;
      g.gain.setValueAtTime(0.2, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(flt).connect(g).connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.16);
    }

    step = (step + 1) % 16;
  };

  state.isDemoRunning = true;
  state.activeSessionId = "__demo__";
  els.demoSynthLabel.textContent = t("btnDemoStop");
  els.audioDeck.classList.remove("hidden");
  els.deckLiveDot.classList.add("active");
  els.deckTitle.textContent = "140 BPM Break / Acid Signal";
  els.deckSub.textContent = "POL4NSKI · LIVE SYNTH";
  els.deckPlayText.textContent = t("pause");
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
  els.demoSynthLabel.textContent = t("btnDemoStart");
  if (state.activeSessionId === "__demo__") {
    state.activeSessionId = null;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = t("play");
    els.deckProgressFill.style.width = "0%";
  }
}

// ======================================================
// 4. STORY CHAPTERS & SESSIONS API
// ======================================================
function renderLineage() {
  const chapters = I18N[state.lang].chapters;
  const ch = chapters[state.era] || chapters["2015"];
  els.lineageTabs.querySelectorAll(".era-btn").forEach((btn) => {
    const active = btn.dataset.era === state.era;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  els.lineageStage.innerHTML = `
    <figure class="story-figure ${escapeHtml(ch.imageClass || "")}">
      <img src="${escapeHtml(ch.image)}" alt="${escapeHtml(ch.caption)}" loading="lazy" />
      <figcaption>${escapeHtml(ch.caption)}</figcaption>
    </figure>
    <div class="era-kicker">${escapeHtml(ch.kicker)}</div>
    <h3>${escapeHtml(ch.title)}</h3>
    <p>${escapeHtml(ch.p1)}</p>
    <p>${escapeHtml(ch.p2)}</p>
    <div class="era-artifacts">${escapeHtml(ch.artifacts)}</div>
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
    { key: "all", label: `${t("filterAll")} (${state.sessions.length})` },
    { key: "upload", label: t("filterDirect") },
    { key: "embed", label: t("filterExternal") },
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
    els.sessionsGrid.innerHTML = `<div class="empty-state"><p class="empty-sub">${escapeHtml(t("emptyFilter"))}</p></div>`;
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
          ? t("directBadge")
          : (s.embedProvider || t("filterExternal")).toUpperCase();

      const tracklistHtml =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="session-tracklist">
               <summary>TRACKLIST (${s.tracklist.length})</summary>
               <ol>${s.tracklist.map((tr) => `<li>${escapeHtml(tr)}</li>`).join("")}</ol>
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
                ${isPlayingThis ? escapeHtml(t("pause")) : escapeHtml(t("play"))}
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
  els.footerStudioLink.textContent = state.isAdmin ? `${t("navStudio")} ●` : t("navStudio");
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
  els.audioFileMeta.textContent = `${formatBytes(file.size)} · OK`;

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
    showUploadError("Introdueix un títol / Enter a title.");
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
        showUploadError("Selecciona un fitxer d'àudio / Select an audio file.");
        els.publishBtn.disabled = false;
        return;
      }

      const chunkCount = Math.ceil(file.size / CHUNK_SIZE);
      setProgress(true, `Chunk 1 / ${chunkCount}`, 2);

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
        showUploadError("Enganxa una URL de SoundCloud, Mixcloud o YouTube.");
        els.publishBtn.disabled = false;
        return;
      }
      setProgress(true, "URL...", 45);
    }

    if (coverFile) {
      setProgress(true, "Cover...", 92);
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

    setProgress(true, "Saving...", 96);

    const payload = {
      id: sessionId,
      title,
      genre: els.genreInput.value.trim() || "Breakbeat / Techno",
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

    setProgress(true, "OK", 100);
    showToast(`"${title}" OK`);

    els.uploadForm.reset();
    state.selectedAudioFile = null;
    state.detectedDurationSeconds = null;
    els.audioFileLabel.textContent = t("dropTitle");
    els.audioFileMeta.textContent = t("dropSub");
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
    showToast(`"${session.title}" deleted`);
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

  // Language switch
  els.langSwitch.addEventListener("click", (e) => {
    e.stopPropagation();
    const btn = e.target.closest("[data-lang]");
    if (btn) applyLanguage(btn.dataset.lang);
  });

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
      e.target.closest(".lang-switch") ||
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

  els.sessionsUploadCta.addEventListener("click", (e) => {
    e.stopPropagation();
    openPanel("studio");
  });
  els.emptyOpenAdminBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openPanel("studio");
  });

  els.toggleBookingFormBtn.addEventListener("click", () => {
    els.bookingForm.classList.toggle("hidden");
  });

  els.lineageTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".era-btn");
    if (!btn) return;
    state.era = btn.dataset.era;
    renderLineage();
  });

  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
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
    els.deckPlayText.textContent = t("pause");
    renderSessions();
  });

  els.audio.addEventListener("pause", () => {
    state.isPlaying = false;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = t("play");
    renderSessions();
  });

  els.audio.addEventListener("ended", () => {
    state.isPlaying = false;
    els.deckLiveDot.classList.remove("active");
    els.deckPlayText.textContent = t("play");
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
      showToast(t("studioUnlockedToast"));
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
    showToast(t("studioLockedToast"));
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
    els.bookingStatus.textContent = t("sending");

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
      els.bookingStatus.textContent = t("sentOk");
      showToast(t("sentOk"));
    } catch {
      els.bookingStatus.textContent = t("sentErr");
      showToast(t("sentErr"));
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

// Init
initVisuals();
bindEvents();
applyLanguage(state.lang);
syncFromHash();
checkAdminStatus();
fetchSessions();
