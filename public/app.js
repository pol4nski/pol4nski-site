const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

// Full Trilingual Copy (Catalan · Spanish · English) — Crafted Editorial Voice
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
      "Transmissions en brut, gravacions de cabina i seleccions pensades per sonar sense filtres.",
    filterAll: "TOT",
    filterDirect: "ÀUDIO DIRECTE",
    filterExternal: "EXTERN",
    emptyLead: "L'arxiu és a punt per a la primera transmissió.",
    emptySub:
      "Obre <strong>Estudi</strong> al peu de pàgina per pujar sessions senceres en MP3, WAV, M4A, OGG o FLAC via Netlify Blobs, o enllaçar sets de SoundCloud, Mixcloud i YouTube.",
    emptyFilter: "Cap sessió coincideix amb aquest filtre.",
    btnOpenStudio: "OBRIR ESTUDI",
    btnSignalShort: "PROVA 140 BPM",
    aboutP1:
      "Hi ha qui entén la música electrònica com un aparador i qui la viu com un refugi. <strong>Pol4nski</strong> pertany al segon bàndol: sense focs artificials ni poses, només l'instint de llegir una sala a les fosques i trobar el punt exacte on el ritme i la pista respiren alhora.",
    aboutP2:
      "Forjat en cabina i en directe, el seu llenguatge neix del pols digital i de l'experimentació en temps real — des de configuracions remotes i directes conduïts amb <strong>iPad</strong> fins a les hores perdudes esculpint patrons crus amb una <strong>Korg Electribe</strong>. Més que seguir fórmules, selecciona per pell i tensió.",
    aboutP3:
      "Cada etapa vital deixa el seu rastre — del <strong>Tribe</strong> al <strong>Jungle</strong> o el <strong>Hardtek</strong> —, però la columna vertebral sempre torna a la mateixa gravetat: <strong>Breakbeat</strong>, <strong>Techno</strong> i espurnes d'<strong>Acid</strong> bategant al voltant dels <strong>140 BPM</strong>. Una peça més dins d'una escena viva a Reus, Tarragona i arreu que existeix gràcies a tota la gent que l'empeny des del silenci.",
    coreSoundTitle: "ADN SONOR I SETUP",
    btnDemoStart: "PROVAR POLS 140 BPM",
    btnDemoStop: "ATURAR POLS 140 BPM",
    storyIntro:
      "De la primera nit a un soterrani de Reus fins a aixecar un equip propi: una història escrita a base de nits llargues, amistat i so real.",
    tabCrew: "COL·LECTIU",
    tabLive: "EN DIRECTE",
    contactCollective: "BREAKING BEATS · @BREAKINGBEATS_",
    contactDirectBtn: "MISSATGE DIRECTE / BOOKING",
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
      "Introdueix la contrasenya d'estudi per pujar sessions d'àudio (MP3, WAV, M4A, OGG, FLAC) a Netlify Blobs o afegir enllaços de SoundCloud, Mixcloud i YouTube.",
    lblPasscode: "CONTRASENYA",
    btnUnlock: "DESBLOQUEJAR",
    studioUnlocked: "ESTUDI DESBLOQUEJAT",
    btnLock: "BLOQUEJAR",
    tabDirect: "ÀUDIO DIRECTE",
    tabExternal: "ENLLAÇ EXTERN",
    dropTitle: "ARROSSEGA O SELECCIONA L'ÀUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — STREAMING PER FRAGMENTS",
    lblEmbedUrl: "URL DE LA SESSIÓ (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TÍTOL DE LA SESSIÓ *",
    lblGenre: "ESTIL",
    lblVenue: "LLOC / COL·LECTIU",
    lblDate: "DATA",
    lblDuration: "DURADA",
    lblCover: "PORTADA (OPCIONAL)",
    lblNotes: "NOTES",
    lblTracklist: "TRACKLIST (UN TEMA PER LÍNIA)",
    btnPublish: "PUBLICAR SESSIÓ",
    play: "REPRODUIR",
    pause: "PAUSA",
    directBadge: "DIRECTE",
    sending: "Enviant...",
    sentOk: "Missatge rebut.",
    sentErr: "No s'ha pogut enviar.",
    studioUnlockedToast: "Estudi desbloquejat",
    studioLockedToast: "Estudi bloquejat",
    chapters: {
      "2015": {
        image: "/images/soterrani-2015.jpg",
        imageClass: "is-contain",
        caption: "Primer cartell · 08.10.2015 · Soterrani Culture Club (Reus)",
        kicker: "08 D'OCTUBRE DE 2015 · EL SOTERRANI, REUS",
        title: "La primera espurna",
        p1: "Un dijous de tardor, a les entranyes de la sala El Soterrani (C/ Llovera 56 – Amargura 44, Reus), va prendre forma una idea que encara ressona avui. Juntament amb El Pardo —i amb aquell primer cartell al costat de Rapapunkas i Nexium que durant anys seria la imatge del projecte— naixia Breaking Beats.",
        p2: "Sense pressupost ni guió: només l'impuls d'obrir una esquerda honesta per als ritmes trencats i els greus profunds a la ciutat.",
        artifacts: "08.10.2015 · El Soterrani (Reus) · El Pardo & Pol4nski",
      },
      crew: {
        image: "/images/breaking-beats-logo.jpg",
        imageClass: "is-contain",
        caption: "Identitat oficial actual de Breaking Beats",
        kicker: "BREAKING BEATS · CAMÍ COMPARTIT",
        title: "Més enllà d'un sol nom",
        p1: "Les històries que valen la pena no s'escriuen mai soles. Al recorregut iniciat amb El Pardo s'hi va sumar Àlex (DJ Slice) —qui més endavant emprendria el seu propi camí al capdavant de La Kultural, sempre amb bona sintonia i respecte mutu—.",
        p2: "Més tard hi van entrar Èric GBN (Signal Noise) i Burlo (Burlo23), consolidant l'equip actual al costat del Pardo i Pol4nski. Un aprenentatge constant on cadascú suma el seu caràcter a la pista.",
        artifacts: "El Pardo · Burlo23 · Signal Noise · Pol4nski · Bona onda a La Kultural",
      },
      martin: {
        image: "/images/martin-audio-stack.jpg",
        imageClass: "is-contain",
        caption: "Stack Martin Audio de Breaking Beats",
        kicker: "SOUND SYSTEM · MARTIN AUDIO",
        title: "El pes físic del so",
        p1: "Hi ha un abans i un després en qualsevol col·lectiu: el dia que deixes de dependre d'altres equips i dones veu pròpia a la pista. L'adquisició del Sound System Martin Audio va portar Breaking Beats a un altre terreny.",
        p2: "Pressió neta, greus que es noten al pit i la llibertat d'aixecar una nit sencera des de zero, entenent el so no només com a música sinó com a espai físic.",
        artifacts: "Martin Audio Sound System · Reus / Tarragona · Autogestió",
      },
      selector: {
        image: "/images/pol4nski-dj-bw.jpg",
        imageClass: "is-bw",
        caption: "Cabina en directe · Digital, mesclador i control remot amb iPad",
        kicker: "EN DIRECTE · CABINA I INSTINT",
        title: "Llegir la foscor",
        p1: "Darrere dels plats no hi ha màscara possible: ets tu, l'equip i la temperatura exacta de la sala. Entre la precisió digital, els directes muntats en remot amb iPad i l'empremta tàctil de la Korg Electribe, cada sessió és una conversa directa amb qui balla.",
        p2: "L'objectiu és sempre el mateix: apagar el soroll de fora, tensar el fil i deixar que el Breakbeat, el Techno i l'Acid a 140 BPM facin la resta.",
        artifacts: "Sound Selector · Digital · iPad Remote Live · Korg Electribe · 140 BPM",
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
      "Transmisiones en crudo, grabaciones de cabina y selecciones pensadas para sonar sin filtros.",
    filterAll: "TODO",
    filterDirect: "AUDIO DIRECTO",
    filterExternal: "EXTERNO",
    emptyLead: "El archivo está listo para la primera transmisión.",
    emptySub:
      "Abre <strong>Estudio</strong> al pie de página para subir sesiones completas en MP3, WAV, M4A, OGG o FLAC mediante Netlify Blobs, o enlazar sets de SoundCloud, Mixcloud y YouTube.",
    emptyFilter: "Ninguna sesión coincide con este filtro.",
    btnOpenStudio: "ABRIR ESTUDIO",
    btnSignalShort: "PRUEBA 140 BPM",
    aboutP1:
      "Hay quien entiende la electrónica como un escaparate y quien la vive como un refugio. <strong>Pol4nski</strong> pertenece al segundo bando: sin artificios ni poses, solo el instinto de leer una sala a oscuras y encontrar el instante exacto en que el ritmo y la pista respiran al unísono.",
    aboutP2:
      "Forjado entre cabinas y directos, su lenguaje nace del pulso digital y la experimentación en tiempo real — desde configuraciones remotas y directos conducidos con <strong>iPad</strong> hasta horas esculpiendo patrones crudos con una <strong>Korg Electribe</strong>. Más que seguir fórmulas, selecciona por intuición y tensión.",
    aboutP3:
      "Cada etapa vital deja su huella — del <strong>Tribe</strong> al <strong>Jungle</strong> o el <strong>Hardtek</strong> —, pero la columna vertebral siempre regresa a la misma gravedad: <strong>Breakbeat</strong>, <strong>Techno</strong> y destellos de <strong>Acid</strong> latiendo en torno a los <strong>140 BPM</strong>. Una pieza más dentro de una escena viva en Reus, Tarragona y más allá, sostenida por toda la gente que la empuja en silencio.",
    coreSoundTitle: "ADN SONORO Y SETUP",
    btnDemoStart: "PROBAR PULSO 140 BPM",
    btnDemoStop: "DETENER PULSO 140 BPM",
    storyIntro:
      "De la primera noche en un sótano de Reus hasta levantar un equipo propio: una historia escrita a base de noches largas, amistad y sonido real.",
    tabCrew: "COLECTIVO",
    tabLive: "EN DIRECTO",
    contactCollective: "BREAKING BEATS · @BREAKINGBEATS_",
    contactDirectBtn: "MENSAJE DIRECTO / BOOKING",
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
      "Introduce tu contraseña de estudio para subir sesiones de audio (MP3, WAV, M4A, OGG, FLAC) a Netlify Blobs o añadir enlaces de SoundCloud, Mixcloud y YouTube.",
    lblPasscode: "CONTRASEÑA",
    btnUnlock: "DESBLOQUEAR",
    studioUnlocked: "ESTUDIO DESBLOQUEADO",
    btnLock: "BLOQUEAR",
    tabDirect: "AUDIO DIRECTO",
    tabExternal: "ENLACE EXTERNO",
    dropTitle: "ARRASTRA O SELECCIONA EL AUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — STREAMING POR FRAGMENTOS",
    lblEmbedUrl: "URL DE LA SESIÓN (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TÍTULO DE LA SESIÓN *",
    lblGenre: "ESTILO",
    lblVenue: "LUGAR / COLECTIVO",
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
    sentOk: "Mensaje recibido.",
    sentErr: "No se pudo enviar.",
    studioUnlockedToast: "Estudio desbloqueado",
    studioLockedToast: "Estudio bloqueado",
    chapters: {
      "2015": {
        image: "/images/soterrani-2015.jpg",
        imageClass: "is-contain",
        caption: "Primer cartel · 08.10.2015 · Soterrani Culture Club (Reus)",
        kicker: "8 DE OCTUBRE DE 2015 · EL SOTERRANI, REUS",
        title: "La primera chispa",
        p1: "Un jueves de otoño, en las entrañas de la sala El Soterrani (C/ Llovera 56 – Amargura 44, Reus), tomó forma una idea que todavía resuena hoy. Junto a El Pardo —y con aquel primer cartel junto a Rapapunkas y Nexium que durante años dio rostro al proyecto— nacía Breaking Beats.",
        p2: "Sin presupuesto ni guion: solo el impulso de abrir una grieta honesta para los ritmos rotos y los graves profundos en la ciudad.",
        artifacts: "08.10.2015 · El Soterrani (Reus) · El Pardo & Pol4nski",
      },
      crew: {
        image: "/images/breaking-beats-logo.jpg",
        imageClass: "is-contain",
        caption: "Identidad oficial actual de Breaking Beats",
        kicker: "BREAKING BEATS · CAMINO COMPARTIDO",
        title: "Más allá de un solo nombre",
        p1: "Las historias que merecen la pena nunca se escriben a solas. Al camino iniciado junto a El Pardo se sumó Àlex (DJ Slice) —quien más adelante emprendería su propio proyecto al frente de La Kultural, siempre con buena onda y respeto mutuo—.",
        p2: "Después llegaron Èric GBN (Signal Noise) y Burlo (Burlo23), consolidando el colectivo actual junto al Pardo y Pol4nski. Un aprendizaje constante donde cada uno aporta su pulso a la pista.",
        artifacts: "El Pardo · Burlo23 · Signal Noise · Pol4nski · Buena onda a La Kultural",
      },
      martin: {
        image: "/images/martin-audio-stack.jpg",
        imageClass: "is-contain",
        caption: "Stack Martin Audio de Breaking Beats",
        kicker: "SOUND SYSTEM · MARTIN AUDIO",
        title: "El peso físico del sonido",
        p1: "Hay un antes y un después en cualquier colectivo: el día que dejas de depender de equipos ajenos y das voz propia a la pista. La llegada del Sound System Martin Audio llevó a Breaking Beats a otra dimensión.",
        p2: "Presión limpia, graves que se sienten en el pecho y la libertad de levantar una noche entera desde cero, entendiendo el sonido no solo como música sino como espacio físico.",
        artifacts: "Martin Audio Sound System · Reus / Tarragona · Autogestión",
      },
      selector: {
        image: "/images/pol4nski-dj-bw.jpg",
        imageClass: "is-bw",
        caption: "Cabina en directo · Digital, mesa y control remoto con iPad",
        kicker: "EN DIRECTO · CABINA E INSTINTO",
        title: "Leer la oscuridad",
        p1: "Detrás de los platos no hay máscara posible: eres tú, el equipo y la temperatura exacta de la sala. Entre el pulso digital, los directos controlados en remoto con iPad y el recuerdo táctil de la Korg Electribe, cada sesión es una conversación directa con quien baila.",
        p2: "El objetivo es siempre el mismo: apagar el ruido exterior, tensar el hilo y dejar que el Breakbeat, el Techno y el Acid a 140 BPM hagan el resto.",
        artifacts: "Sound Selector · Digital · iPad Remote Live · Korg Electribe · 140 BPM",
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
      "Raw transmissions, booth recordings, and selections built to play loud and unfiltered.",
    filterAll: "ALL",
    filterDirect: "DIRECT AUDIO",
    filterExternal: "EXTERNAL",
    emptyLead: "The archive is armed for its first transmission.",
    emptySub:
      "Open <strong>Studio</strong> in the footer to upload full MP3, WAV, M4A, OGG, or FLAC sets via Netlify Blobs, or link SoundCloud, Mixcloud, and YouTube mixes.",
    emptyFilter: "No sessions match this filter.",
    btnOpenStudio: "OPEN STUDIO",
    btnSignalShort: "140 BPM TEST",
    aboutP1:
      "Some approach electronic music as a showcase; others live it as a refuge. <strong>Pol4nski</strong> belongs to the latter — stripped of spectacle or ego, guided by the instinct to read a dark room and find the exact moment where rhythm and floor breathe as one.",
    aboutP2:
      "Forged across booths and live rigs, his language grows out of digital precision and real-time experimentation — from remote <strong>iPad</strong>-driven live setups to raw late-night patterns sculpted on a <strong>Korg Electribe</strong>. Rather than chasing formulas, he builds sets by tension and feel.",
    aboutP3:
      "Every chapter leaves its trace — from <strong>Tribe</strong> to <strong>Jungle</strong> and <strong>Hardtek</strong> — yet the spine always returns to the same gravity: <strong>Breakbeat</strong>, <strong>Techno</strong>, and flashes of <strong>Acid</strong> pulsing around <strong>140 BPM</strong>. One piece within a living Reus &amp; Tarragona underground kept alive by countless people working quietly behind the scenes.",
    coreSoundTitle: "SONIC DNA & SETUP",
    btnDemoStart: "TEST 140 BPM PULSE",
    btnDemoStop: "STOP 140 BPM PULSE",
    storyIntro:
      "From a basement Thursday in Reus to building a sound system of their own: a story shaped by late nights, friendship, and real low-end weight.",
    tabCrew: "COLLECTIVE",
    tabLive: "LIVE",
    contactCollective: "BREAKING BEATS · @BREAKINGBEATS_",
    contactDirectBtn: "DIRECT MESSAGE / BOOKING",
    lblName: "NAME",
    lblEmail: "EMAIL",
    lblSubject: "SUBJECT",
    lblDatePlace: "DATE & LOCATION",
    lblMessage: "MESSAGE",
    optBooking: "Booking / Party",
    optRadio: "Sound System / Radio",
    optCollab: "Collaboration",
    optOther: "Other",
    btnSend: "SEND",
    studioIntro:
      "Enter your studio passcode to upload audio sessions (MP3, WAV, M4A, OGG, FLAC) to Netlify Blobs or add SoundCloud, Mixcloud, and YouTube links.",
    lblPasscode: "PASSCODE",
    btnUnlock: "UNLOCK",
    studioUnlocked: "STUDIO UNLOCKED",
    btnLock: "LOCK",
    tabDirect: "DIRECT AUDIO",
    tabExternal: "EXTERNAL LINK",
    dropTitle: "DROP OR SELECT AUDIO FILE",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — CHUNKED BLOBS STREAMING",
    lblEmbedUrl: "SESSION URL (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "SESSION TITLE *",
    lblGenre: "STYLE",
    lblVenue: "VENUE / CREW",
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
    sentOk: "Message received.",
    sentErr: "Could not send message.",
    studioUnlockedToast: "Studio unlocked",
    studioLockedToast: "Studio locked",
    chapters: {
      "2015": {
        image: "/images/soterrani-2015.jpg",
        imageClass: "is-contain",
        caption: "First flyer · 08.10.2015 · Soterrani Culture Club (Reus)",
        kicker: "OCTOBER 8, 2015 · EL SOTERRANI, REUS",
        title: "The First Spark",
        p1: "On an autumn Thursday inside Reus's El Soterrani (C/ Llovera 56 – Amargura 44), an idea took shape that still echoes today. Alongside El Pardo — and that first flyer with Rapapunkas and Nexium that became the collective's emblem for years — Breaking Beats was born.",
        p2: "No budget, no script: just the urge to carve out an honest space for broken beats and deep low-end in the city.",
        artifacts: "08.10.2015 · El Soterrani (Reus) · El Pardo & Pol4nski",
      },
      crew: {
        image: "/images/breaking-beats-logo.jpg",
        imageClass: "is-contain",
        caption: "Current official Breaking Beats emblem",
        kicker: "BREAKING BEATS · SHARED PATH",
        title: "Beyond One Name",
        p1: "The stories that endure are never written alone. Joining the early journey with El Pardo came Àlex (DJ Slice) — who would later build his own path leading La Kultural, always with good energy and mutual respect.",
        p2: "Later Èric GBN (Signal Noise) and Burlo (Burlo23) stepped in, shaping the collective as it stands today alongside El Pardo and Pol4nski: four distinct pulses learning together on every dancefloor.",
        artifacts: "El Pardo · Burlo23 · Signal Noise · Pol4nski · Respect to La Kultural",
      },
      martin: {
        image: "/images/martin-audio-stack.jpg",
        imageClass: "is-contain",
        caption: "Breaking Beats Martin Audio rig",
        kicker: "SOUND SYSTEM · MARTIN AUDIO",
        title: "The Physical Weight of Sound",
        p1: "Every collective hits a turning point the day it stops relying on borrowed rigs and gives the room its own voice. Bringing in a Martin Audio sound system pushed Breaking Beats into a different league.",
        p2: "Clean pressure, chest-level sub-bass, and the freedom to build a night from the ground up — treating sound not just as music, but as physical architecture.",
        artifacts: "Martin Audio Sound System · Reus / Tarragona · Independent",
      },
      selector: {
        image: "/images/pol4nski-dj-bw.jpg",
        imageClass: "is-bw",
        caption: "Live booth · Digital rig, mixer & remote iPad control",
        kicker: "LIVE · BOOTH & INSTINCT",
        title: "Reading the Dark",
        p1: "Behind the decks there is nowhere to hide: only you, the rig, and the exact temperature of the floor. Between digital control, remote iPad live setups, and the tactile grit of the Korg Electribe, every session is an unfiltered dialogue with the crowd.",
        p2: "The goal never changes: shut out the noise outside, hold the tension, and let Breakbeat, Techno, and Acid at 140 BPM take over.",
        artifacts: "Sound Selector · Digital · iPad Remote Live · Korg Electribe · 140 BPM",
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
