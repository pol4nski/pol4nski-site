const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB chunks for Netlify Blobs

// Full Trilingual Copy (Catalan · Spanish · English)
const I18N = {
  ca: {
    pageTitle: "Pol4nski — DJ, Productor i Fundador de Breaking Beats",
    heroRole: "DJ & PRODUCTOR · FUNDADOR DE",
    navSessions: "SESSIONS",
    navCulture: "CULTURA",
    navAbout: "SOBRE MI",
    navContact: "CONTACTE",
    navStudio: "ESTUDI",
    btnUpload: "+ PUJAR",
    sessionsIntro:
      "Sessions enregistrades, sets de sound system i transmissions d'estudi — allotjades directament a l'arxiu o enllaçades des de plataformes externes.",
    filterAll: "TOT",
    filterDirect: "ÀUDIO DIRECTE",
    filterExternal: "EXTERN",
    emptyLead: "Encara no hi ha cap sessió arxivada.",
    emptySub:
      "Obre <strong>Estudi</strong> a sota per pujar sets sencers en MP3, WAV, M4A, OGG o FLAC directament via Netlify Blobs, o enllaçar sessions de SoundCloud, Mixcloud i YouTube.",
    emptyFilter: "Cap sessió coincideix amb aquest filtre.",
    btnOpenStudio: "OBRIR ESTUDI",
    btnSignalShort: "SENYAL 140 BPM",
    cultureIntro:
      "De tot o res. Un recorregut per l'herència dels sound systems, les free parties i l'evolució de la música electrònica underground.",
    eraNow: "ARA",
    aboutP1:
      '<strong>Pol4nski</strong> és DJ, productor electrònic i <strong>fundador de <a href="https://www.instagram.com/breakingbeats_/" target="_blank" rel="noopener noreferrer" class="underline-link">@breakingbeats_</a></strong>, col·lectiu arrelat a la cultura underground de rave i sound system de Reus i Tarragona.',
    aboutP2:
      "Movent-se amb llibertat entre el <strong>Breakbeat, Jungle, Techno, Tribe, Acid i Drum &amp; Bass</strong>, cada sessió es construeix al voltant de la pressió de greus, ritmes trencats i l'energia de tot o res dels sound systems independents.",
    sonicPalette: "PALETA SONORA",
    btnDemoStart: "PROVAR POLS BREAK 140 BPM",
    btnDemoStop: "ATURAR POLS 140 BPM",
    contactCollective: "FUNDADOR · @BREAKINGBEATS_",
    contactDirectBtn: "BOOKING / MISSATGE DIRECTE",
    lblName: "NOM",
    lblEmail: "CORREU",
    lblSubject: "ASSUMPTE",
    lblDatePlace: "DATA I LLOC",
    lblMessage: "MISSATGE",
    optBooking: "Booking / Sound System",
    optRadio: "Guest Mix / Ràdio",
    optCollab: "Col·laboració / Remix",
    optOther: "Altres",
    btnSend: "ENVIAR MISSATGE",
    studioIntro:
      "Introdueix la contrasenya d'estudi per pujar sessions d'àudio (MP3, WAV, M4A, OGG, FLAC) a Netlify Blobs o afegir enllaços de SoundCloud, Mixcloud i YouTube.",
    lblPasscode: "CONTRASENYA",
    btnUnlock: "DESBLOQUEJAR ESTUDI",
    studioUnlocked: "ESTUDI DESBLOQUEJAT",
    btnLock: "BLOQUEJAR",
    tabDirect: "ÀUDIO DIRECTE",
    tabExternal: "ENLLAÇ EXTERN",
    dropTitle: "ARROSSEGA O SELECCIONA L'ÀUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — STREAMING PER FRAGMENTS",
    lblEmbedUrl: "URL DE LA SESSIÓ (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TÍTOL DE LA SESSIÓ *",
    lblGenre: "GÈNERE",
    lblVenue: "SALA / COL·LECTIU",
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
    eras: {
      "1970s": {
        kicker: "ANYS 70 · KINGSTON I DÜSSELDORF",
        title: "Sound Systems i les primeres màquines",
        p1: "Dos pilars que encara defineixen la música electrònica underground: els sound systems jamaicans convertint els greus en un ritual comunitari al carrer, i els pioners alemanys reduint el so a repetició sintètica pura.",
        p2: "Abans dels clubs moderns, les torres d'altaveus i els primers seqüenciadors ja van demostrar que la baixa freqüència i el ritme uneixen la pista sense jerarquies.",
        artifacts: "Torres de Sound System · Dub Echo · Seqüenciadors Analògics · Tape Loops",
      },
      "1985": {
        kicker: "1985 · DETROIT I CHICAGO",
        title: "Caixes de ritmes i ànima industrial",
        p1: "A Detroit i Chicago, els pioners van transformar màquines Roland assequibles —TR-808, TR-909, TB-303— en un llenguatge futurista cru i visceral. El house va encendre el cos; el techno va obrir l'horitzó.",
        p2: "Premsat en vinils de 12 polzades i punxat en soterranis foscos: música feta amb eines limitades i convicció absoluta.",
        artifacts: "TR-808 · TR-909 · TB-303 · Vinils 12\"",
      },
      "1988": {
        kicker: "1988 · CAMPS I NAUS INDUSTRIALS",
        title: "De tot o res — El naixement de la Rave",
        p1: "L'acid house i la cultura rave van sortir dels clubs comercials per conquerir naus abandonades, camps oberts i ràdios pirates. Sense reservats ni VIPs: només foscor, so i llibertat col·lectiva.",
        p2: "De tot o res: quedar-se fins a la sortida del sol en un espai autònom construït per qui hi és present.",
        artifacts: "Acid House · Ràdio Pirata · Naus Industrials · Ritual Col·lectiu",
      },
      "1992": {
        kicker: "1992 · REGNE UNIT I EUROPA",
        title: "Breakbeat, Jungle i cultura Free Party",
        p1: "Els breaks samplejats accelerats a 140–170 BPM van xocar amb el sub-bass del reggae per fer néixer el Breakbeat Hardcore i el Jungle, mentre col·lectius nòmades com Spiral Tribe portaven sound systems lliures per tot Europa.",
        p2: "El Tribe, l'Acid Techno i el Free Tekno van convertir espais oblidats i camins rurals en catedrals sonores temporals.",
        artifacts: "Amen Break · Jungle · Spiral Tribe · Free Tekno · 23",
      },
      "1996": {
        kicker: "1996—2010s · SOUND SYSTEMS INDEPENDENTS",
        title: "Greus, formigó i col·lectius locals",
        p1: "Des de Bristol i Londres fins a Berlín, Andalusia i Catalunya, els col·lectius independents van mantenir viva la flama — construint caixes de greus a mà i barrejant Breakbeat, DnB, Techno, Acid i Dub.",
        p2: "A Reus i Tarragona, la cultura de sound system independent va forjar una escena underground autèntica moguda només per la passió.",
        artifacts: "Scoops fets a mà · Breakbeat · Jungle · Techno · Tribe",
      },
      "NOW": {
        kicker: "ARA · POL4NSKI — FUNDADOR DE BREAKING BEATS",
        title: "World Is Better at 140 BPM",
        p1: "Com a fundador de Breaking Beats (@breakingbeats_), Pol4nski manté viva tota aquesta herència a Reus i Tarragona, connectant Breakbeat, Jungle, Techno, Tribe i pressió de sound system.",
        p2: "Cada sessió arxivada en aquesta web és una transmissió sense talls: pensada per sonar fort i fora dels algoritmes.",
        artifacts: "Pol4nski · Fundador de @breakingbeats_ · Reus Sound System Culture · 140 BPM",
      },
    },
  },
  es: {
    pageTitle: "Pol4nski — DJ, Productor y Fundador de Breaking Beats",
    heroRole: "DJ & PRODUCTOR · FUNDADOR DE",
    navSessions: "SESIONES",
    navCulture: "CULTURA",
    navAbout: "SOBRE MÍ",
    navContact: "CONTACTO",
    navStudio: "ESTUDIO",
    btnUpload: "+ SUBIR",
    sessionsIntro:
      "Sesiones grabadas, sets de sound system y transmisiones de estudio — alojadas directamente en el archivo o enlazadas desde plataformas externas.",
    filterAll: "TODO",
    filterDirect: "AUDIO DIRECTO",
    filterExternal: "EXTERNO",
    emptyLead: "Todavía no hay sesiones archivadas.",
    emptySub:
      "Abre <strong>Estudio</strong> abajo para subir sets completos en MP3, WAV, M4A, OGG o FLAC directamente mediante Netlify Blobs, o enlazar mezclas de SoundCloud, Mixcloud y YouTube.",
    emptyFilter: "Ninguna sesión coincide con este filtro.",
    btnOpenStudio: "ABRIR ESTUDIO",
    btnSignalShort: "SEÑAL 140 BPM",
    cultureIntro:
      "A todo o nada. Un viaje por la herencia de los sound systems, las free parties y la evolución de la música electrónica underground.",
    eraNow: "AHORA",
    aboutP1:
      '<strong>Pol4nski</strong> es DJ, productor electrónico y <strong>fundador de <a href="https://www.instagram.com/breakingbeats_/" target="_blank" rel="noopener noreferrer" class="underline-link">@breakingbeats_</a></strong>, colectivo arraigado en la cultura underground de rave y sound system de Reus y Tarragona.',
    aboutP2:
      "Moviéndose con libertad entre el <strong>Breakbeat, Jungle, Techno, Tribe, Acid y Drum &amp; Bass</strong>, cada sesión se construye alrededor de la presión de graves, ritmos rotos y la energía a todo o nada de los sound systems independientes.",
    sonicPalette: "PALETA SONORA",
    btnDemoStart: "PROBAR PULSO BREAK 140 BPM",
    btnDemoStop: "DETENER PULSO 140 BPM",
    contactCollective: "FUNDADOR · @BREAKINGBEATS_",
    contactDirectBtn: "BOOKING / MENSAJE DIRECTO",
    lblName: "NOMBRE",
    lblEmail: "CORREO",
    lblSubject: "ASUNTO",
    lblDatePlace: "FECHA Y LUGAR",
    lblMessage: "MENSAJE",
    optBooking: "Booking / Sound System",
    optRadio: "Guest Mix / Radio",
    optCollab: "Colaboración / Remix",
    optOther: "Otros",
    btnSend: "ENVIAR MENSAJE",
    studioIntro:
      "Introduce tu contraseña de estudio para subir sesiones de audio (MP3, WAV, M4A, OGG, FLAC) a Netlify Blobs o añadir enlaces de SoundCloud, Mixcloud y YouTube.",
    lblPasscode: "CONTRASEÑA",
    btnUnlock: "DESBLOQUEAR ESTUDIO",
    studioUnlocked: "ESTUDIO DESBLOQUEADO",
    btnLock: "BLOQUEAR",
    tabDirect: "AUDIO DIRECTO",
    tabExternal: "ENLACE EXTERNO",
    dropTitle: "ARRASTRA O SELECCIONA EL AUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — STREAMING POR FRAGMENTOS",
    lblEmbedUrl: "URL DE LA SESIÓN (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "TÍTULO DE LA SESIÓN *",
    lblGenre: "GÉNERO",
    lblVenue: "SALA / COLECTIVO",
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
    eras: {
      "1970s": {
        kicker: "AÑOS 70 · KINGSTON Y DÜSSELDORF",
        title: "Sound Systems y las primeras máquinas",
        p1: "Dos pilares que aún definen la música electrónica underground: los sound systems jamaicanos convirtiendo el grave en un ritual comunitario en la calle, y los pioneros alemanes reduciendo el sonido a repetición sintética pura.",
        p2: "Antes de los clubes modernos, las torres de altavoces y los primeros secuenciadores demostraron que la baja frecuencia y el ritmo unen a la pista sin jerarquías.",
        artifacts: "Torres de Sound System · Dub Echo · Secuenciadores Analógicos · Tape Loops",
      },
      "1985": {
        kicker: "1985 · DETROIT Y CHICAGO",
        title: "Cajas de ritmos y alma industrial",
        p1: "En Detroit y Chicago, los pioneros transformaron hardware Roland asequible —TR-808, TR-909, TB-303— en un lenguaje futurista crudo y visceral. El house encendió el cuerpo; el techno abrió el horizonte.",
        p2: "Prensado en vinilos de 12 pulgadas y pinchado en sótanos oscuros: música hecha con herramientas limitadas y convicción total.",
        artifacts: "TR-808 · TR-909 · TB-303 · Vinilos 12\"",
      },
      "1988": {
        kicker: "1988 · CAMPOS Y NAVES INDUSTRIALES",
        title: "A todo o nada — El nacimiento de la Rave",
        p1: "El acid house y la cultura rave escaparon de los clubes comerciales para tomar naves abandonadas, campos abiertos y radios piratas. Sin reservados ni VIPs: solo oscuridad, sonido y libertad colectiva.",
        p2: "A todo o nada: quedarse hasta el amanecer en un espacio autónomo levantado por quienes están ahí.",
        artifacts: "Acid House · Radio Pirata · Naves Industriales · Ritual Colectivo",
      },
      "1992": {
        kicker: "1992 · REINO UNIDO Y EUROPA",
        title: "Breakbeat, Jungle y cultura Free Party",
        p1: "Los breaks sampleados acelerados a 140–170 BPM chocaron con el sub-bass del reggae para alumbrar el Breakbeat Hardcore y el Jungle, mientras colectivos nómadas como Spiral Tribe llevaban sound systems libres por toda Europa.",
        p2: "El Tribe, el Acid Techno y el Free Tekno convirtieron espacios olvidados y caminos rurales en catedrales sonoras temporales.",
        artifacts: "Amen Break · Jungle · Spiral Tribe · Free Tekno · 23",
      },
      "1996": {
        kicker: "1996—2010s · SOUND SYSTEMS INDEPENDIENTES",
        title: "Graves, hormigón y colectivos locales",
        p1: "Desde Bristol y Londres hasta Berlín, Andalucía y Cataluña, los colectivos independientes mantuvieron viva la llama — construyendo cajas de graves a mano y mezclando Breakbeat, DnB, Techno, Acid y Dub.",
        p2: "En Reus y Tarragona, la cultura de sound system independiente forjó una escena underground auténtica impulsada únicamente por la pasión.",
        artifacts: "Scoops artesanales · Breakbeat · Jungle · Techno · Tribe",
      },
      "NOW": {
        kicker: "AHORA · POL4NSKI — FUNDADOR DE BREAKING BEATS",
        title: "World Is Better at 140 BPM",
        p1: "Como fundador de Breaking Beats (@breakingbeats_), Pol4nski mantiene viva toda esta herencia en Reus y Tarragona, conectando Breakbeat, Jungle, Techno, Tribe y presión de sound system.",
        p2: "Cada sesión archivada en esta web es una transmisión sin cortes: pensada para sonar fuerte y fuera de los algoritmos.",
        artifacts: "Pol4nski · Fundador de @breakingbeats_ · Reus Sound System Culture · 140 BPM",
      },
    },
  },
  en: {
    pageTitle: "Pol4nski — DJ, Producer & Founder of Breaking Beats",
    heroRole: "DJ & PRODUCER · FOUNDER OF",
    navSessions: "SESSIONS",
    navCulture: "CULTURE",
    navAbout: "ABOUT",
    navContact: "CONTACT",
    navStudio: "STUDIO",
    btnUpload: "+ UPLOAD",
    sessionsIntro:
      "Recorded sets, sound system sessions, and studio transmissions — hosted directly on the archive or linked from external platforms.",
    filterAll: "ALL",
    filterDirect: "DIRECT AUDIO",
    filterExternal: "EXTERNAL",
    emptyLead: "No sessions archived yet.",
    emptySub:
      "Open <strong>Studio</strong> below to upload full-length MP3, WAV, M4A, OGG, or FLAC sets directly via Netlify Blobs, or link SoundCloud, Mixcloud &amp; YouTube mixes.",
    emptyFilter: "No sessions match this filter.",
    btnOpenStudio: "OPEN STUDIO",
    btnSignalShort: "140 BPM SIGNAL",
    cultureIntro:
      "All or nothing. A lineage through sound system heritage, free parties, and the evolution of underground electronic music.",
    eraNow: "NOW",
    aboutP1:
      '<strong>Pol4nski</strong> is a DJ, electronic producer, and <strong>founder of <a href="https://www.instagram.com/breakingbeats_/" target="_blank" rel="noopener noreferrer" class="underline-link">@breakingbeats_</a></strong>, an underground rave and sound system collective rooted in Reus &amp; Tarragona.',
    aboutP2:
      "Moving freely across <strong>Breakbeat, Jungle, Techno, Tribe, Acid, and Drum &amp; Bass</strong>, every set is built around raw sub-bass pressure, broken rhythms, and the all-or-nothing energy of independent sound systems.",
    sonicPalette: "SONIC PALETTE",
    btnDemoStart: "TEST 140 BPM BREAK PULSE",
    btnDemoStop: "STOP 140 BPM PULSE",
    contactCollective: "FOUNDER · @BREAKINGBEATS_",
    contactDirectBtn: "BOOKING / DIRECT MESSAGE",
    lblName: "NAME",
    lblEmail: "EMAIL",
    lblSubject: "SUBJECT",
    lblDatePlace: "DATE & LOCATION",
    lblMessage: "MESSAGE",
    optBooking: "Booking / Sound System",
    optRadio: "Guest Mix / Radio",
    optCollab: "Collaboration / Remix",
    optOther: "Other",
    btnSend: "SEND MESSAGE",
    studioIntro:
      "Enter your studio passcode to upload audio sessions (MP3, WAV, M4A, OGG, FLAC) to Netlify Blobs or add external SoundCloud, Mixcloud, and YouTube links.",
    lblPasscode: "PASSCODE",
    btnUnlock: "UNLOCK STUDIO",
    studioUnlocked: "STUDIO UNLOCKED",
    btnLock: "LOCK",
    tabDirect: "DIRECT AUDIO",
    tabExternal: "EXTERNAL LINK",
    dropTitle: "DROP OR SELECT AUDIO FILE",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC — CHUNKED BLOBS STREAMING",
    lblEmbedUrl: "MIX URL (SOUNDCLOUD / MIXCLOUD / YOUTUBE)",
    lblTitle: "SESSION TITLE *",
    lblGenre: "GENRE",
    lblVenue: "VENUE / CREW",
    lblDate: "RECORDED DATE",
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
    eras: {
      "1970s": {
        kicker: "1970s · KINGSTON & DÜSSELDORF",
        title: "Sound Systems & The First Machines",
        p1: "Two foundations that still define underground dance music: Jamaican sound systems turning bass into a physical communal ritual in the street, and German pioneers stripping music down to pure synthetic repetition.",
        p2: "Before modern clubs existed, towering speaker stacks and early sequencers proved that low frequency and rhythm unite a crowd without hierarchy.",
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
        kicker: "PRESENT · POL4NSKI — FOUNDER OF BREAKING BEATS",
        title: "World Is Better at 140 BPM",
        p1: "As founder of Breaking Beats (@breakingbeats_), Pol4nski carries this entire lineage forward in Reus & Tarragona — bridging Breakbeat, Jungle, Techno, Tribe, and heavy bass pressure.",
        p2: "Every session archived on this site is an unedited transmission: built for the sound system, kept outside algorithms.",
        artifacts: "Pol4nski · Founder of @breakingbeats_ · Reus Sound System Culture · 140 BPM",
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
  const particles = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.3,
    vx: (Math.random() - 0.5) * 0.00016,
    vy: -0.00007 - Math.random() * 0.00014,
    a: 0.08 + Math.random() * 0.22,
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
  els.demoSynthLabel.textContent = t("btnDemoStop");
  els.audioDeck.classList.remove("hidden");
  els.deckLiveDot.classList.add("active");
  els.deckTitle.textContent = "140 BPM Break Signal";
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
// 4. CULTURE LINEAGE & SESSIONS API
// ======================================================
function renderLineage() {
  const eras = I18N[state.lang].eras;
  const era = eras[state.era] || eras["1970s"];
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
