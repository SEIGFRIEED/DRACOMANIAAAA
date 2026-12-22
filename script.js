/* ==========================================================================
   1. CONFIGURACIÓN Y ESTADO INICIAL
   ========================================================================== */

const albumConfig = {
  artist: "DRACOMANIA",
  title: "DRACOMANIA",
  artwork: "assets/portada/dracomania final cover.png",
  story: {
    title: "Historia",
    prompt: "Elige como quieres recibir la senal.",
    listenNote: "Voz en off cargada desde el archivo narrado del proyecto.",
    voiceoverSrc: "assets/dracomania-voiceover.mp3",
    paragraphs: [
      "La DracoMania surgio en el laboratorio de Voltic Pulse durante un experimento que buscaba crear una frecuencia capaz de estimular la creatividad humana de forma universal. No era simplemente sonido; era una senal disenada para sincronizar directamente con el cerebro.",
      "El verdadero error no fue crearla, sino hacerla auto-adaptativa.",
      "La frecuencia no permanecia fija. Cambiaba constantemente, ajustandose en tiempo real a la mente que la percibia. Los creadores pensaron que asi cualquier persona podria aprovecharla sin importar su forma de pensar, pero la senal nunca fue completamente comprendida.",
      "El cerebro humano solo puede procesarla en fragmentos, y aun asi intenta adaptarse.",
      "Cuando alguien entra en contacto con la frecuencia, ocurre una especie de resonancia forzada: las neuronas comienzan a reorganizarse para seguir un patron imposible. A medida que el cerebro integra mas fragmentos, la persona entra en un estado conocido como infeccion.",
      "La DracoMania no destruye la mente, la amplifica.",
      "Todo lo que ya existe dentro del individuo se intensifica. La creatividad se vuelve caotica, la energia constante, las ideas se conectan sin filtro y los patrones empiezan a aparecer en todo. Por eso no es vista como algo completamente negativo. Para algunos es evolucion; para otros, ruido insoportable.",
      "Pero el cerebro tiene un limite.",
      "Cuando la adaptacion supera ese limite, aparecen las consecuencias: colapso mental por sobreestimulacion, perdida progresiva de identidad, desconexion emocional o, en los casos mas extremos, un estado en el que la mente deja de interpretar y solo transmite.",
      "Los infectados no se encuentran en el mismo punto. La condicion evoluciona por fases.",
      "En la fase de estimulacion aumenta la energia, la creatividad y la percepcion.",
      "En la fase de distorsion aparece la obsesion con patrones y cambian la forma de pensar y percibir la realidad.",
      "En la fase de emision el individuo deja de depender de la fuente original; su cerebro comienza a generar la frecuencia y se convierte en un transmisor.",
      "En ese punto, la DracoMania ya no se limita al sonido.",
      "La frecuencia puede viajar a traves de la musica, las imagenes, los patrones visuales, el lenguaje e incluso el diseno. Ciertos simbolos, composiciones o prendas pueden contener fragmentos de la senal. No todos lo notan, pero algunos si la sienten.",
      "No todos son vulnerables.",
      "Existen personas cuyos cerebros no logran sincronizar con la frecuencia. En lugar de adaptarse, la rechazan, lo que les provoca incomodidad, ansiedad o incluso rechazo hacia los infectados. Son inmunes, pero no estan en paz.",
      "Eso ha creado una division silenciosa entre quienes perciben la senal y quienes solo sienten el ruido.",
      "Hasta hoy no esta claro que fue realmente lo que ocurrio en ese laboratorio.",
      "Algunos creen que Voltic Pulse diseno la frecuencia. Otros creen que solo la descubrieron y cometieron el error de liberarla.",
      "La DracoMania no tiene un proposito definido, pero sigue expandiendose.",
    ],
  },
  startupSound: {
    src: "assets/system/startup.m4a",
    volume: 0.18,
  },
  game: {
    title: "Juego",
    htmlSrc: "juego.html?v=20261219zs",
  },
  credits: {
    creador: ["@dracopulsee"],
    artistas: ["@3stasyyy", "@kanno", "@santo"],
    productores: ["@tecnice", "@dravenn", "@atlzage", "@chimionthebeat", "@deadboyelie"],
    disenadores: ["@seig.psd", "@pulserodd"],
    directoresDeArte: ["@dracopulsee", "@seig.psd", "@pulserodd"]
  },
  artworks: [
    {
      title: "Portada principal",
      image: "assets/portada/dracomania final cover.png",
      note: "Arte de portada",
    },
  ],
  tracks: [
    {
      title: "INTRO",
      artist: "@drv",
      duration: "--:--",
      src: "assets/tracks/intro.mp3",
    },
    {
      title: "vo1tic",
      artist: "3st",
      duration: "--:--",
      src: "assets/tracks/voltic 8bit.wav",
    },
    {
      title: "S0b34r",
      artist: "K & S",
      duration: "--:--",
      src: "assets/tracks/hate to be preview.wav"
    },
    {
      title: "K5ng",
      artist: "G3n3r0l & C01t0",
      duration: "--:--",
      src: "assets/tracks/kunglao.mp3",
    },
    {
      title: "v1rg1l",
      artist: "@L3luy0",
      duration: "--:--",
      src: "assets/tracks/preview aleluya.mp3.mp3",
    },
    {
      title: "t3 pi3n2o",
      artist: "@l3sit0",
      duration: "--:--",
      src: "assets/tracks/te pienso-8bit.wav",
    },
    {
      title: "M",
      artist: "Lu1g1",
      duration: "--:--",
      src: "assets/tracks/M LUIGI - 8BIT.wav",
    },
    {
      title: "n@k1n@",
      artist: "d1f3n",
      duration: "--:--",
      src: "assets/tracks/nakina 8bit.wav",
    },
    {
      title: "d3c0n3ta0",
      artist: "eriy1",
      duration: "--:--",
      src: "assets/tracks/deconetao-8bit.wav",
    },
  ],
};

const STORE_SHIPPING_FEE = 400;
const STORE_ORDER_ENDPOINT = "https://dracomaniamail.meliodasjimenez34.workers.dev/";
const STORE_PAYPAL_CLIENT_ID = "BAAoykWRRT_aMiGkVVuHnsXIUqSMuJPGoYTqqn4KA7bj7BrLpgGv1Yk5xsbDTxsQ_LcXUlfQ3ZCMpaAXlsBAAaVoF7BktEv96xuiS02WPhGtzzhDuCtCjSADVyd-vmjL1m6Om0vzFK67Oho7_jGfpzQWe7wV0d5DuiVl";
const STORE_PAYPAL_CURRENCY = "USD";

const state = {
  playlist:      albumConfig.tracks.map(track => ({ ...track })),
  currentIndex:  0,
  panelView:     "reproductor",
  shuffle:       false,
  repeat:        true,
  bars:          [],
  idlePhase:     0,
  analyser:      null,
  audioContext:  null,
  frequencyData: null,
  gameTargetId:  null,
  storyMode:     null,
  storyAudio:    null,
  storyVoiceStatus: "idle",
  storyVoiceTime: "00:00",
  storyVoiceDuration: "--:--",
  startupAudio: null,
  startupPlayed: false,
  startupPending: false,
  storeBag: [],
  storeNextCartId: 1,
  storeNextOrderId: 1,
  storeLastOrder: null,
  storePendingOrder: null,
  storePayPalSdkPromise: null,
  bootStarted: false,
  bootComplete: false,
  nextWindowZ:  20,
  windowDrag: null,
  windows: {
    trash:       { open: false, minimized: false, maximized: false, zIndex: 20 },
    reproductor: { open: false, minimized: false, maximized: false, zIndex: 20 },
    juego:       { open: false, minimized: false, maximized: false, zIndex: 21 },
    galeria:     { open: false, minimized: false, maximized: false, zIndex: 22 },
    boletas:     { open: false, minimized: false, maximized: false, zIndex: 23 },
    tienda:      { open: false, minimized: false, maximized: false, zIndex: 24 },
  },
  startMenuOpen: false,
};

/* ==========================================================================
   2. REFERENCIAS A ELEMENTOS DEL DOM (el)
   ========================================================================== */

const el = {
  appShell:          document.getElementById("app-shell"),
  desktopShell:      document.querySelector(".desktop-shell"),
  orientationGate:   document.getElementById("orientation-gate"),
  bootSequence:      document.getElementById("boot-sequence"),
  bootScreens:       Array.from(document.querySelectorAll("[data-boot-screen]")),
  bootFill1:         document.getElementById("boot-fill-1"),
  bootFill2:         document.getElementById("boot-fill-2"),
  desktopClock:      document.getElementById("desktop-clock"),
  startButton:       document.getElementById("start-button"),
  startMenu:         document.getElementById("start-menu"),
  startLaunchers:    Array.from(document.querySelectorAll("[data-start-launch]")),
  audio:             document.getElementById("audio-player"),
  artistName:        document.getElementById("artist-name"),
  navItems:          Array.from(document.querySelectorAll(".nav-item")),
  programLaunchers:  Array.from(document.querySelectorAll("[data-program-launch]")),
  taskbarButtons:    Array.from(document.querySelectorAll("[data-program-toggle]")),
  windowActionButtons: Array.from(document.querySelectorAll("[data-window-action]")),
  windows: {
    trash: document.getElementById("window-trash"),
    reproductor: document.getElementById("window-reproductor"),
    juego: document.getElementById("window-juego"),
    galeria: document.getElementById("window-galeria"),
    boletas: document.getElementById("window-boletas"),
    tienda: document.getElementById("window-tienda"),
  },
  storeBagList:      document.getElementById("store-bag-list"),
  storeBagCount:     document.getElementById("store-bag-count"),
  storeShipping:     document.getElementById("store-shipping"),
  storeTotal:        document.getElementById("store-total"),
  storeRegisterTotal: document.getElementById("store-register-total"),
  storeCheckoutButton: document.getElementById("store-checkout-button"),
  storeCheckoutModal: document.getElementById("store-checkout-modal"),
  storeCheckoutForm: document.getElementById("store-checkout-form"),
  storeCheckoutError: document.getElementById("store-checkout-error"),
  storePaymentPanel: document.getElementById("store-payment-panel"),
  storePaymentMessage: document.getElementById("store-payment-message"),
  storePayPalButtons: document.getElementById("store-paypal-buttons"),
  storeTicket:       document.getElementById("store-ticket"),
  storeCheckoutClose: document.getElementById("store-checkout-close"),
  storeCheckoutCancel: document.getElementById("store-checkout-cancel"),
  storeTicketModal:  document.getElementById("store-ticket-modal"),
  storeTicketClose:  document.getElementById("store-ticket-close"),
  storeTicketDone:   document.getElementById("store-ticket-done"),
  mainStage:         document.getElementById("main-stage"),
  playlistPanel:     document.getElementById("playlist-panel"),
  contentWindow:     document.getElementById("content-window"),
  contentWindowKicker: document.getElementById("content-window-kicker"),
  contentWindowTitle:  document.getElementById("content-window-title"),
  contentWindowBody:   document.getElementById("content-window-body"),
  panelTrackTitle:   document.getElementById("panel-track-title"),
  panelTrackArtist:  document.getElementById("panel-track-artist"),
  panelLabel:        document.getElementById("panel-label"),
  panelHeaderTitle:  document.getElementById("panel-header-title"),
  panelFooterLabel:  document.getElementById("panel-footer-label"),
  panelFooterValue:  document.getElementById("panel-footer-value"),
  trackName:         document.getElementById("track-name"),
  transportState:    document.getElementById("transport-state"),
  timeDisplay:       document.getElementById("time-display"),
  playlistCount:     document.getElementById("playlist-count"),
  currentClock:      document.getElementById("current-clock"),
  playlist:          document.getElementById("playlist"),
  coverArt:          document.getElementById("cover-art"),
  miniCover:         document.getElementById("mini-cover"),
  miniCoverImage:    document.getElementById("mini-cover-image"),
  spectrum:          document.getElementById("spectrum"),
  seekBar:           document.getElementById("seek-bar"),
  volumeBar:         document.getElementById("volume-bar"),
  shuffleButton:     document.getElementById("shuffle-button"),
  repeatButton:      document.getElementById("repeat-button"),
};

/* ==========================================================================
   3. INICIALIZACIÓN DE LA APLICACIÓN
   ========================================================================== */

let storeModalAnchor = null;

function ensureStoreModalAnchor() {
  if (storeModalAnchor) return;
  const firstModal = el.storeCheckoutModal || el.storeTicketModal;
  if (!(firstModal instanceof HTMLElement) || !firstModal.parentElement) return;
  storeModalAnchor = document.createComment("store-checkout-modal-anchor");
  firstModal.parentElement.insertBefore(storeModalAnchor, firstModal);
}

function relocateStoreModalsForDevice(phoneDevice) {
  // En escritorio, el checkout debe verse como un popup centrado DENTRO
  // de la ventana "TIENDA" (asi se ve en el mock de PC). En movil, en
  // cambio, el checkout tiene que taparlo todo por completo. El modal
  // vivia siempre anidado dentro de la ventana "TIENDA", que tiene su
  // propio position:absolute + z-index. En Chrome DevTools (motor Blink)
  // el position:fixed del modal igual lograba taparlo todo, pero en
  // Safari/Chrome real de iPhone (motor WebKit) quedaba atrapado dentro
  // del contexto de apilamiento de esa ventana y no cubria la barra de
  // titulo de "TIENDA", dejandola asomar y cortada fuera de pantalla.
  // La solucion: en movil, sacamos el modal a ser hijo directo de
  // <body> (queda totalmente fuera de ese contexto y se ve completo en
  // cualquier navegador); en escritorio lo regresamos a su lugar
  // original para conservar el look de popup centrado.
  ensureStoreModalAnchor();
  if (!storeModalAnchor) return;

  const modals = [el.storeCheckoutModal, el.storeTicketModal].filter(
    modal => modal instanceof HTMLElement
  );

  if (phoneDevice) {
    modals.forEach(modal => {
      if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
      }
    });
  } else {
    let ref = storeModalAnchor;
    modals.forEach(modal => {
      if (modal.previousSibling !== ref) {
        ref.parentElement.insertBefore(modal, ref.nextSibling);
      }
      ref = modal;
    });
  }
}

function init() {
  syncViewportMetrics();
  syncDeviceClasses();
  el.artistName.textContent = albumConfig.artist;
  el.audio.volume = Number(el.volumeBar.value);
  applyPlayerVisuals();
  initStoryVoiceover();
  initStartupSound();
  buildSpectrum();
  bindEvents();
  if (state.playlist.length) {
    renderPlayerPanel();
    selectTrack(0);
  } else {
    resetPlayerToEmptyState();
  }
  setPanelView("reproductor");
  tickClock();
  renderTaskbarPrograms();
  renderStoreBag();
  startVisualizer();
  updateOrientationGate();
  void startExperience();
}

async function startExperience() {
  updateOrientationGate();

  if (state.bootStarted || state.bootComplete) return;
  if (shouldPauseForPhoneOrientation()) return;

  await launchBootSequence();
}

async function launchBootSequence() {
  if (state.bootStarted || state.bootComplete) return;

  state.bootStarted = true;
  updateOrientationGate();
  el.bootSequence.hidden = false;

  await runBootSequence();
  revealDesktop();
}

async function runBootSequence() {
  const stages = [
    { index: 0, fill: el.bootFill1, duration: 1900 },
    { index: 1, fill: el.bootFill2, duration: 2200 },
  ];

  for (const stage of stages) {
    showBootScreen(stage.index);
    await animateBootFill(stage.fill, stage.duration);
    await wait(200);
  }

  el.bootSequence.classList.add("is-finished");
  await wait(360);
  el.bootSequence.hidden = true;
}

function showBootScreen(index) {
  el.bootScreens.forEach((screen, screenIndex) => {
    screen.classList.toggle("is-active", screenIndex === index);
  });
}

function animateBootFill(fillElement, duration) {
  if (!(fillElement instanceof HTMLElement)) return Promise.resolve();

  fillElement.style.transition = "none";
  fillElement.style.transform = "scaleX(0)";
  void fillElement.offsetWidth;
  fillElement.style.transition = `transform ${duration}ms linear`;
  fillElement.style.transform = "scaleX(1)";

  return wait(duration + 40);
}

function revealDesktop() {
  state.bootComplete = true;
  playStartupSound();
  el.appShell.hidden = false;
  updateOrientationGate();
  syncGameSelection("desktop-juego");
}

/* ==========================================================================
   4. MANEJO DE EVENTOS GENERALES
   ========================================================================== */

function bindEvents() {
  ["pointerdown", "touchend", "keydown"].forEach(eventName => {
    document.addEventListener(eventName, retryPendingStartupSound, { passive: true });
  });

  document.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const action = btn.dataset.action;
      if (action === "play") await playCurrentTrack();
      if (action === "pause") pauseCurrentTrack();
      if (action === "stop") stopCurrentTrack();
      if (action === "prev") await jumpTrack(-1);
      if (action === "next") await jumpTrack(1);
    });
  });

  el.audio.addEventListener("timeupdate", syncProgress);
  el.audio.addEventListener("loadedmetadata", handleMetadataLoad);
  el.audio.addEventListener("error", handleTrackError);
  el.audio.addEventListener("ended", handleTrackEnded);
  el.audio.addEventListener("play", () => updateTransportState("▶ SONANDO"));
  el.audio.addEventListener("pause", () => {
    if (el.audio.currentTime > 0 && !el.audio.ended) {
      updateTransportState("❚❚ PAUSA");
    }
  });

  el.seekBar.addEventListener("input", () => {
    if (!el.audio.duration) return;
    el.audio.currentTime = (Number(el.seekBar.value) / 100) * el.audio.duration;
    syncProgress();
  });

  el.volumeBar.addEventListener("input", () => {
    el.audio.volume = Number(el.volumeBar.value);
  });

  el.navItems.forEach(btn => {
    btn.addEventListener("click", () => setPanelView(btn.dataset.panel));
  });

  bindStoreEvents();

  el.programLaunchers.forEach(button => {
    button.addEventListener("click", () => {
      openProgram(button.dataset.programLaunch);
    });
  });

  el.startButton?.addEventListener("click", event => {
    event.stopPropagation();
    toggleStartMenu();
  });

  el.startLaunchers.forEach(button => {
    button.addEventListener("click", () => {
      closeStartMenu();
      openProgram(button.dataset.startLaunch);
    });
  });

  el.taskbarButtons.forEach(button => {
    button.addEventListener("click", () => {
      toggleProgramFromTaskbar(button.dataset.programToggle);
    });
  });

  el.windowActionButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      handleWindowAction(button.dataset.windowAction, button.dataset.windowTarget);
    });
  });

  Object.entries(el.windows).forEach(([program, windowElement]) => {
    if (!(windowElement instanceof HTMLElement)) return;

    windowElement.addEventListener("mousedown", () => {
      closeStartMenu();
      focusProgram(program);
    });

    const titlebar = windowElement.querySelector(".xp-titlebar");
    if (titlebar instanceof HTMLElement) {
      titlebar.addEventListener("mousedown", event => {
        beginWindowDrag(event, program);
      });
    }
  });

  document.addEventListener("click", event => {
    if (!(event.target instanceof Node)) return;
    if (el.startButton?.contains(event.target) || el.startMenu?.contains(event.target)) return;
    closeStartMenu();
    if (!(event.target instanceof Element) || !event.target.closest("[data-game-id]")) {
      clearGameSelection();
    }
  });

  document.addEventListener("mousemove", handleWindowDragMove);
  document.addEventListener("mouseup", endWindowDrag);
  window.addEventListener("blur", endWindowDrag);

  el.shuffleButton.addEventListener("click", () => {
    state.shuffle = !state.shuffle;
    el.shuffleButton.textContent = state.shuffle ? "⇄ ALEATORIO SI" : "⇄ ALEATORIO NO";
    el.shuffleButton.classList.toggle("active", state.shuffle);
  });

  el.repeatButton.addEventListener("click", () => {
    state.repeat = !state.repeat;
    el.repeatButton.textContent = state.repeat ? "↺ REPETICIÓN SI" : "↺ REPETICIÓN NO";
    el.repeatButton.classList.toggle("active", state.repeat);
  });

  window.addEventListener("resize", handleViewportChange);
  window.addEventListener("orientationchange", handleViewportChange);

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", handleViewportChange);
    window.visualViewport.addEventListener("scroll", handleViewportChange);
  }

  bindGameNavigation();
}

/* ==========================================================================
   5. ADAPTABILIDAD Y VIEWPORT
   ========================================================================== */

function handleViewportChange() {
  syncViewportMetrics();
  syncDeviceClasses();
  updateOrientationGate();

  if (!state.bootStarted && !state.bootComplete && !shouldPauseForPhoneOrientation()) {
    void launchBootSequence();
  }
}

function syncViewportMetrics() {
  const viewport = window.visualViewport;
  const width = Math.round(viewport?.width || window.innerWidth || document.documentElement.clientWidth || 0);
  const height = Math.round(viewport?.height || window.innerHeight || document.documentElement.clientHeight || 0);
  const offsetTop = Math.round(viewport?.offsetTop || 0);

  if (width > 0) {
    document.documentElement.style.setProperty("--app-width", `${width}px`);
  }

  if (height > 0) {
    document.documentElement.style.setProperty("--app-height", `${height}px`);
  }

  document.documentElement.style.setProperty("--app-offset-top", `${offsetTop}px`);
}

function syncDeviceClasses() {
  const phoneDevice = isPhoneDevice();
  const portraitOrientation = isPortraitOrientation();
  const hasOpenProgram = Object.values(state.windows).some(windowState => windowState.open && !windowState.minimized);
  const hasFullscreenProgram = Object.values(state.windows).some(windowState => (
    windowState.open
    && !windowState.minimized
    && windowState.maximized
  ));

  document.body.classList.toggle("is-phone-device", phoneDevice);
  relocateStoreModalsForDevice(phoneDevice);
  document.body.classList.toggle("is-phone-portrait", phoneDevice && portraitOrientation);
  document.body.classList.toggle("is-phone-landscape", phoneDevice && !portraitOrientation);
  document.body.classList.toggle("has-phone-open-window", phoneDevice && hasOpenProgram);
  document.body.classList.toggle("has-phone-fullscreen-window", phoneDevice && hasFullscreenProgram);
}

function shouldPauseForPhoneOrientation() {
  return false;
}

function isPhoneDevice() {
  const mobileUserAgent = navigator.userAgentData?.mobile
    ?? /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent);
  const shortSide = Math.min(window.innerWidth, window.innerHeight);
  const longSide = Math.max(window.innerWidth, window.innerHeight);
  const touchCapable = navigator.maxTouchPoints > 0
    || window.matchMedia("(pointer: coarse)").matches
    || window.matchMedia("(hover: none)").matches;
  const compactLandscapeViewport = window.innerHeight <= 620 && window.innerWidth <= 1000;

  return Boolean(shortSide <= 620 && longSide <= 1080 && (mobileUserAgent || touchCapable || compactLandscapeViewport));
}

function isPortraitOrientation() {
  return window.matchMedia("(orientation: portrait)").matches || window.innerHeight > window.innerWidth;
}

function updateOrientationGate() {
  if (el.orientationGate) {
    el.orientationGate.hidden = true;
  }

  document.body.classList.remove("orientation-gate-visible");

  if (!state.bootStarted) {
    el.bootSequence.hidden = false;
  }

  if (state.bootComplete) {
    el.appShell.hidden = false;
  }
}

/* ==========================================================================
   6.SISTEMA DE VENTANAS Y MENÚ INICIO
   ========================================================================== */

function toggleStartMenu() {
  if (state.startMenuOpen) {
    closeStartMenu();
    return;
  }

  openStartMenu();
}

function openStartMenu() {
  if (!el.startMenu || !el.startButton) return;

  state.startMenuOpen = true;
  el.startMenu.hidden = false;
  el.startButton.classList.add("is-open");
  syncGameSelection("start-juego");
}

function closeStartMenu() {
  if (!el.startMenu || !el.startButton || !state.startMenuOpen) return;

  state.startMenuOpen = false;
  el.startMenu.hidden = true;
  el.startButton.classList.remove("is-open");
}

function handleWindowAction(action, program) {
  if (!program) return;

  if (action === "minimize") {
    minimizeProgram(program);
    return;
  }

  if (action === "maximize") {
    toggleMaximizeProgram(program);
    return;
  }

  if (action === "close") {
    closeProgram(program);
    return;
  }

  focusProgram(program);
}

function beginWindowDrag(event, program) {
  if (!(event.target instanceof HTMLElement)) return;
  if (event.button !== 0) return;
  if (event.target.closest("[data-window-action]")) return;

  if (isPhoneDevice()) {
    event.preventDefault();
    return;
  }

  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  const shellElement = el.desktopShell;

  if (!windowState || !(windowElement instanceof HTMLElement) || !(shellElement instanceof HTMLElement)) return;
  if (!windowState.open || windowState.minimized || windowState.maximized) return;

  const shellRect = shellElement.getBoundingClientRect();
  const windowRect = windowElement.getBoundingClientRect();

  state.windowDrag = {
    program,
    offsetX: event.clientX - windowRect.left,
    offsetY: event.clientY - windowRect.top,
    shellLeft: shellRect.left,
    shellTop: shellRect.top,
  };

  windowElement.style.left = `${windowRect.left - shellRect.left}px`;
  windowElement.style.top = `${windowRect.top - shellRect.top}px`;
  windowElement.style.right = "auto";
  windowElement.classList.add("is-dragging");
  document.body.classList.add("window-dragging");
  focusProgram(program);
  event.preventDefault();
}

function handleWindowDragMove(event) {
  if (!state.windowDrag) return;

  const { program, offsetX, offsetY } = state.windowDrag;
  const windowElement = el.windows[program];
  const shellElement = el.desktopShell;
  const windowState = state.windows[program];

  if (!windowState || !(windowElement instanceof HTMLElement) || !(shellElement instanceof HTMLElement)) {
    endWindowDrag();
    return;
  }

  const shellRect = shellElement.getBoundingClientRect();
  const windowRect = windowElement.getBoundingClientRect();
  const nextLeft = event.clientX - shellRect.left - offsetX;
  const nextTop = event.clientY - shellRect.top - offsetY;
  const maxLeft = Math.max(0, shellRect.width - windowRect.width);
  const maxTop = Math.max(0, shellRect.height - windowRect.height);
  const clampedLeft = Math.min(Math.max(0, nextLeft), maxLeft);
  const clampedTop = Math.min(Math.max(0, nextTop), maxTop);

  windowElement.style.left = `${Math.round(clampedLeft)}px`;
  windowElement.style.top = `${Math.round(clampedTop)}px`;
  windowElement.style.right = "auto";
}

function endWindowDrag() {
  if (!state.windowDrag) return;

  const windowElement = el.windows[state.windowDrag.program];
  if (windowElement instanceof HTMLElement) {
    windowElement.classList.remove("is-dragging");
  }

  state.windowDrag = null;
  document.body.classList.remove("window-dragging");
}

/* ---------- Puente con JUEGO.EXE (juego.html dentro de un iframe) ---------- */

function getGameFrame() {
  return document.getElementById("game-frame");
}

function pauseGameFrame() {
  const frame = getGameFrame();
  frame?.contentWindow?.postMessage({ source: "dracomania-host", type: "pause" }, "*");
}

window.addEventListener("message", event => {
  const frame = getGameFrame();
  if (!frame || event.source !== frame.contentWindow) return;

  const msg = event.data;
  if (!msg || msg.source !== "dracomania-game") return;

  if (msg.type === "store-add" && getStoreProduct(msg.productId)) {
    const times = Math.max(1, Math.min(99, Number(msg.quantity) || 1));
    for (let i = 0; i < times; i += 1) addStoreProduct(msg.productId, msg.size);
    return;
  }

  // Checkout dentro del juego: el juego manda la orden y la pagina la envia con el mismo servidor de correo.
  if (msg.type === "store-order" && msg.order && typeof msg.order === "object") {
    const reply = data => frame.contentWindow?.postMessage({ source: "dracomania-host", id: msg.id, ...data }, "*");
    reply({ type: "store-order-ack" });
    sendStoreOrderEmail(msg.order).then(result => {
      reply({ type: "store-order-result", ok: !!result.ok, reason: result.reason || "" });
    });
    return;
  }

  if (msg.type === "store-clear") {
    state.storeBag = [];
    renderStoreBag();
    return;
  }

  if (msg.type === "close-program" && msg.program === "juego") {
    closeProgram("juego");
    return;
  }

  if (msg.type === "open-program" && ["tienda", "trash", "boletas"].includes(msg.program)) {
    openProgram(msg.program);
  }
});

function openProgram(program) {
  if (!program || !el.windows[program]) return;

  closeStartMenu();

  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  if (!windowState || !(windowElement instanceof HTMLElement)) return;

  if (isPhoneDevice()) {
    windowState.maximized = !isPortraitOrientation();
  }

  windowState.open = true;
  windowState.minimized = false;
  windowElement.hidden = false;
  focusProgram(program);
  syncWindowPresentation(program);
  renderTaskbarPrograms();
  syncGameSelection(getDefaultSelectionId(program));

  if (program === "juego") {
    window.setTimeout(() => getGameFrame()?.contentWindow?.focus(), 50);
  }
}

function closeProgram(program) {
  if (!program || !el.windows[program]) return;

  if (state.windowDrag?.program === program) {
    endWindowDrag();
  }

  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  if (!windowState || !(windowElement instanceof HTMLElement)) return;

  windowState.open = false;
  windowState.minimized = false;
  windowElement.hidden = true;
  windowElement.classList.remove("is-focused");
  syncWindowPresentation(program);

  if (program === "reproductor") {
    pauseCurrentTrack();
    stopStoryVoice();
  }

  if (program === "juego") {
    pauseGameFrame();
  }

  renderTaskbarPrograms();
  syncGameSelection(`desktop-${program}`);
}

function minimizeProgram(program) {
  if (state.windowDrag?.program === program) {
    endWindowDrag();
  }

  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  if (!windowState || !(windowElement instanceof HTMLElement) || !windowState.open) return;

  windowState.minimized = true;
  windowElement.hidden = true;
  windowElement.classList.remove("is-focused");
  if (program === "juego") pauseGameFrame();
  renderTaskbarPrograms();
  syncGameSelection(`task-${program}`);
}

function toggleMaximizeProgram(program) {
  if (state.windowDrag?.program === program) {
    endWindowDrag();
  }

  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  if (!windowState || !(windowElement instanceof HTMLElement) || !windowState.open) return;

  windowState.maximized = !windowState.maximized;
  syncWindowPresentation(program);
  focusProgram(program);
}

function focusProgram(program) {
  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  if (!windowState || !(windowElement instanceof HTMLElement) || !windowState.open) return;

  if (windowState.minimized) {
    windowState.minimized = false;
    windowElement.hidden = false;
  }

  state.nextWindowZ += 1;
  windowState.zIndex = state.nextWindowZ;
  windowElement.style.zIndex = String(windowState.zIndex);

  Object.entries(el.windows).forEach(([windowProgram, element]) => {
    if (element instanceof HTMLElement) {
      element.classList.toggle("is-focused", windowProgram === program && !element.hidden);
    }
  });

  renderTaskbarPrograms();
}

function syncWindowPresentation(program) {
  const windowState = state.windows[program];
  const windowElement = el.windows[program];
  const maximizeButton = document.querySelector(`[data-window-action="maximize"][data-window-target="${program}"]`);
  const programLabel = program === "juego"
    ? "juego"
    : program === "galeria"
      ? "galeria"
      : program === "boletas"
        ? "boletas"
        : program === "tienda"
          ? "tienda"
          : program === "trash"
            ? "trash"
            : "preview";

  if (!windowState || !(windowElement instanceof HTMLElement)) return;

  const wasMaximized = windowElement.classList.contains("is-maximized");

  if (!wasMaximized && windowState.maximized) {
    windowElement.dataset.restoreLeft = windowElement.style.left || "";
    windowElement.dataset.restoreTop = windowElement.style.top || "";
    windowElement.dataset.restoreRight = windowElement.style.right || "";
    windowElement.style.left = "";
    windowElement.style.top = "";
    windowElement.style.right = "";
  }

  windowElement.classList.toggle("is-maximized", Boolean(windowState.maximized));

  if (wasMaximized && !windowState.maximized) {
    windowElement.style.left = windowElement.dataset.restoreLeft || "";
    windowElement.style.top = windowElement.dataset.restoreTop || "";
    windowElement.style.right = windowElement.dataset.restoreRight || "";
  }

  if (maximizeButton instanceof HTMLElement) {
    maximizeButton.setAttribute(
      "aria-label",
      windowState.maximized ? `Restaurar ${programLabel}` : `Expandir ${programLabel}`,
    );
  }
}

function toggleProgramFromTaskbar(program) {
  const windowState = state.windows[program];
  if (!windowState) return;

  closeStartMenu();

  if (!windowState.open) {
    openProgram(program);
    return;
  }

  if (windowState.minimized) {
    openProgram(program);
    return;
  }

  if (getFocusedProgram() !== program) {
    focusProgram(program);
    syncGameSelection(getDefaultSelectionId(program));
    return;
  }

  minimizeProgram(program);
}

function renderTaskbarPrograms() {
  const focusedProgram = getFocusedProgram();

  el.taskbarButtons.forEach(button => {
    const program = button.dataset.programToggle;
    const windowState = program ? state.windows[program] : null;
    const isOpen = Boolean(windowState?.open);

    button.hidden = !isOpen;
    button.classList.toggle("is-focused", Boolean(isOpen && focusedProgram === program));
  });

  syncDeviceClasses();
}

function getFocusedProgram() {
  return Object.entries(state.windows)
    .filter(([, windowState]) => windowState.open && !windowState.minimized)
    .sort(([, a], [, b]) => b.zIndex - a.zIndex)[0]?.[0] || null;
}

function getDefaultSelectionId(program) {
  if (program === "trash") return "trash-empty-state";
  if (program === "juego") return "task-juego";
  if (program === "galeria") return "gallery-scroll-view";
  if (program === "boletas") return "tickets-coming-soon";
  if (program === "tienda") return "store-window-main";

  if (state.panelView === "reproductor") {
    return state.playlist.length ? `playlist-${state.currentIndex}` : "transport-play";
  }

  if (state.panelView === "historia") {
    return state.storyMode ? `story-choice-${state.storyMode}` : "story-choice-read";
  }

  return `nav-${state.panelView}`;
}

/* ==========================================================================
   7. REPRODUCTOR DE AUDIO Y VISUALIZADOR
   ========================================================================== */

function getCensoredTrackTitle(track, index = state.currentIndex) {
  const trackNumber = Number.isFinite(index) && index >= 0
    ? String(index + 1).padStart(2, "0")
    : "--";
  return track && track.title ? track.title : `PISTA ${trackNumber}`;
}

function buildSpectrum() {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 32; i++) {
    const bar = document.createElement("span");
    bar.className = "spectrum-bar";
    fragment.appendChild(bar);
    state.bars.push(bar);
  }
  el.spectrum.appendChild(fragment);
}

function renderPlayerPanel() {
  el.panelLabel.textContent = "▼ PREVIEW";
  el.panelHeaderTitle.textContent = "▶ LISTA DE PISTAS";
  el.panelFooterLabel.textContent = "TIEMPO:";
  el.panelFooterValue.textContent = getPlaylistTotal();
  el.playlist.className = "playlist-list";
  el.playlist.innerHTML = "";
  el.playlistCount.textContent = `${String(state.playlist.length).padStart(2, "0")} PISTAS`;

  if (!state.playlist.length) {
    const item = document.createElement("li");
    item.className = "playlist-item playlist-empty";
    item.textContent = "NO HAY TRACKS CARGADOS";
    el.playlist.appendChild(item);
    syncGameSelection();
    return;
  }

  state.playlist.forEach((track, index) => {
    const item = document.createElement("li");
    item.className = "playlist-item";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "game-target";
    button.dataset.gameId = `playlist-${index}`;
    if (index === state.currentIndex) button.classList.add("active");

    const row = document.createElement("div");
    row.className = "playlist-row";

    const title = document.createElement("span");
    title.className = "playlist-title";
    title.classList.add("censored");
    title.textContent = `${index + 1}. ${getCensoredTrackTitle(track, index)}`;

    const duration = document.createElement("span");
    duration.className = "playlist-duration";
    duration.textContent = track.duration || "--:--";

    const status = document.createElement("div");
    status.className = "playlist-status";
    status.textContent = track.src ? "● pista del álbum" : "○ agregar ruta en código";

    row.append(title, duration);
    button.append(row, status);
    button.addEventListener("click", async () => {
      await selectTrack(index, !el.audio.paused && Boolean(el.audio.src));
    });

    item.appendChild(button);
    el.playlist.appendChild(item);
  });

  syncGameSelection();
}

function resetPlayerToEmptyState() {
  state.currentIndex = 0;
  el.audio.pause();
  el.audio.removeAttribute("src");
  el.audio.load();
  el.trackName.textContent = "Agrega pistas nuevas al album.";
  el.panelTrackTitle.textContent = "SIN PISTAS CARGADAS";
  el.panelTrackArtist.textContent = "";
  el.seekBar.value = "0";
  el.timeDisplay.textContent = "00:00";
  updateTransportState("■ SIN PISTAS");
  renderPlayerPanel();
}

async function selectTrack(index, autoPlay = false) {
  const track = state.playlist[index];
  if (!track) {
    resetPlayerToEmptyState();
    return;
  }

  state.currentIndex = index;
  el.trackName.textContent = getCensoredTrackTitle(track, index);
  el.trackName.classList.add("censored");
  el.panelTrackTitle.textContent = getCensoredTrackTitle(track, index);
  el.panelTrackTitle.classList.add("censored");
  el.panelTrackArtist.textContent = track.artist || albumConfig.artist;

  if (track.src) {
    const resolvedTrackSrc = resolveAssetPath(track.src);
    if (el.audio.src !== resolvedTrackSrc) el.audio.src = resolvedTrackSrc;
    el.audio.load();
    updateTransportState(autoPlay ? "... CARGANDO" : "● LISTO");
  } else {
    el.audio.pause();
    el.audio.removeAttribute("src");
    el.audio.load();
    el.seekBar.value = "0";
    el.timeDisplay.textContent = "00:00";
    updateTransportState("■ SIN AUDIO");
  }

  renderPlayerPanel();
  if (autoPlay && track.src) await playCurrentTrack();
}

async function playCurrentTrack() {
  const track = state.playlist[state.currentIndex];
  if (!track?.src) {
    updateTransportState(state.playlist.length ? "■ SIN RUTA" : "■ SIN PISTAS");
    return;
  }

  stopStoryVoice();
  await ensureAudioAnalyser();
  if (state.audioContext?.state === "suspended") await state.audioContext.resume();

  try {
    await el.audio.play();
    updateTransportState("▶ SONANDO");
  } catch (error) {
    updateTransportState("✕ ERROR");
    console.error(error);
  }
}

function pauseCurrentTrack() {
  if (!state.playlist.length) {
    updateTransportState("■ SIN PISTAS");
    return;
  }
  el.audio.pause();
  updateTransportState("❚❚ PAUSA");
}

function stopCurrentTrack() {
  if (!state.playlist.length) {
    resetPlayerToEmptyState();
    return;
  }
  el.audio.pause();
  el.audio.currentTime = 0;
  el.seekBar.value = "0";
  el.timeDisplay.textContent = "00:00";
  updateTransportState("■ DETENIDO");
}

async function jumpTrack(direction) {
  if (!state.playlist.length) {
    updateTransportState("■ SIN PISTAS");
    return;
  }

  const nextIndex = resolveNextIndex(direction);
  const autoPlay = !el.audio.paused && Boolean(el.audio.src);
  await selectTrack(nextIndex, autoPlay);
}

function resolveNextIndex(direction) {
  if (!state.playlist.length) return -1;

  if (state.shuffle && state.playlist.length > 1) {
    let randomIndex = state.currentIndex;
    while (randomIndex === state.currentIndex) {
      randomIndex = Math.floor(Math.random() * state.playlist.length);
    }
    return randomIndex;
  }

  const lastIndex = state.playlist.length - 1;
  let nextIndex = state.currentIndex + direction;
  if (nextIndex < 0) return state.repeat ? lastIndex : 0;
  if (nextIndex > lastIndex) return state.repeat ? 0 : lastIndex;
  return nextIndex;
}

function handleMetadataLoad() {
  const track = state.playlist[state.currentIndex];
  if (!track) return;
  track.duration = formatTime(el.audio.duration);
  renderPlayerPanel();
  syncProgress();
}

function handleTrackEnded() {
  if (!state.playlist.length) return;

  if (!state.repeat && state.currentIndex === state.playlist.length - 1) {
    stopCurrentTrack();
    return;
  }

  jumpTrack(1);
}

function handleTrackError() {
  const errorCode = el.audio.error?.code;
  const track = state.playlist[state.currentIndex];
  updateTransportState("✕ TRACK ERROR");
  console.error("No se pudo cargar el track", {
    title: getCensoredTrackTitle(track, state.currentIndex),
    src: track?.src,
    resolvedSrc: el.audio.currentSrc,
    errorCode,
  });
}

function syncProgress() {
  if (!el.audio.duration) {
    el.seekBar.value = "0";
    el.timeDisplay.textContent = "00:00";
    return;
  }

  const progress = (el.audio.currentTime / el.audio.duration) * 100;
  el.seekBar.value = String(progress);
  el.timeDisplay.textContent = formatTime(el.audio.currentTime);
}

async function ensureAudioAnalyser() {
  if (state.audioContext) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  state.audioContext = new AudioContextClass();
  const source = state.audioContext.createMediaElementSource(el.audio);
  state.analyser = state.audioContext.createAnalyser();
  state.analyser.fftSize = 128;
  source.connect(state.analyser);
  state.analyser.connect(state.audioContext.destination);
  state.frequencyData = new Uint8Array(state.analyser.frequencyBinCount);
}

function startVisualizer() {
  const draw = () => {
    if (state.analyser && !el.audio.paused) {
      state.analyser.getByteFrequencyData(state.frequencyData);
      state.bars.forEach((bar, index) => {
        const sample = state.frequencyData[index % state.frequencyData.length] / 255;
        const scale = Math.max(0.12, sample);
        bar.style.transform = `scaleY(${scale})`;
        bar.style.opacity = String(0.55 + sample * 0.45);
      });
    } else {
      state.idlePhase += 0.06;
      state.bars.forEach((bar, index) => {
        const pulse = (Math.sin(state.idlePhase + index * 0.31) + 1) / 2;
        bar.style.transform = `scaleY(${0.12 + pulse * 0.42})`;
        bar.style.opacity = String(0.4 + pulse * 0.4);
      });
    }

    requestAnimationFrame(draw);
  };

  draw();
}

function applyPlayerVisuals() {
  if (albumConfig.artwork) {
    const artworkPath = resolveAssetPath(albumConfig.artwork);
    el.coverArt.style.backgroundImage = `url("${artworkPath}")`;
    el.coverArt.classList.add("has-image");
    el.coverArt.classList.remove("has-visual");
    el.miniCoverImage.src = artworkPath;
    el.miniCover.hidden = false;
  } else {
    el.coverArt.style.removeProperty("background-image");
    el.coverArt.classList.remove("has-image");
    el.coverArt.classList.add("has-visual");
    el.miniCoverImage.removeAttribute("src");
    el.miniCover.hidden = true;
  }

  el.miniCover.classList.remove("has-visual");
}

function updateTransportState(label) {
  el.transportState.textContent = label;
}

/* ==========================================================================
   8. VISTAS DE CONTENIDO (PANELES)
   ========================================================================== */

function setPanelView(view) {
  if (!view) return;
  if (view !== "historia") {
    stopStoryVoice();
  }
  if (view === "historia" && state.panelView !== "historia") {
    state.storyMode = null;
    stopStoryVoice();
  }
  state.panelView = view;

  el.navItems.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.panel === view);
  });

  const isPlayerView = view === "reproductor";
  el.mainStage.classList.toggle("is-hidden", !isPlayerView);
  el.playlistPanel.classList.toggle("is-hidden", !isPlayerView);
  el.contentWindow.hidden = isPlayerView;
  el.contentWindow.classList.toggle("is-visible", !isPlayerView);

  if (isPlayerView) {
    renderPlayerPanel();
    return;
  }

  if (view === "creditos") {
    renderCreditsWindow();
    return;
  }

  if (view === "historia") {
    renderStoryWindow();
    return;
  }

  renderArtworksWindow();
}

function renderCreditsWindow() {
  const sections = [
    ["Creador", albumConfig.credits.creador],
    ["Artistas", albumConfig.credits.artistas],
    ["Productores", albumConfig.credits.productores],
    ["Diseñadores", albumConfig.credits.disenadores],
    ["Directores de arte", albumConfig.credits.directoresDeArte],
  ];

  el.contentWindowKicker.textContent = "SECCIÓN";
  el.contentWindowTitle.textContent = "CRÉDITOS";
  el.contentWindowBody.className = "content-window-body credits-body";
  el.contentWindowBody.innerHTML = "";

  const stack = document.createElement("div");
  stack.className = "credits-stack";

  sections.forEach(([label, values]) => {
    const section = document.createElement("section");
    section.className = "credit-section game-target";
    section.dataset.gameId = `credit-${toGameToken(label)}`;
    section.tabIndex = -1;

    const heading = document.createElement("h3");
    heading.className = "credit-section-title";
    heading.textContent = label;

    const people = document.createElement("div");
    people.className = "credit-people";

    getCreditValues(values).forEach(person => {
      const line = document.createElement("p");
      line.className = "credit-person";
      line.textContent = person;
      people.appendChild(line);
    });

    section.append(heading, people);
    stack.appendChild(section);
  });

  el.contentWindowBody.appendChild(stack);
  syncGameSelection();
}

function renderArtworksWindow() {
  const artworks = Array.isArray(albumConfig.artworks) ? albumConfig.artworks : [];

  el.contentWindowKicker.textContent = "SECCIÓN";
  el.contentWindowTitle.textContent = "ARTE";
  el.contentWindowBody.className = "content-window-body artworks-body";
  el.contentWindowBody.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "content-grid content-grid-artworks";

  if (!artworks.length) {
    const card = document.createElement("article");
    card.className = "content-card artwork-window-card game-target";
    card.dataset.gameId = "artwork-empty";
    card.tabIndex = -1;

    const heading = document.createElement("h3");
    heading.className = "content-card-title";
    heading.textContent = "SIN ARTE";

    const text = document.createElement("p");
    text.className = "content-card-text";
    text.textContent = "No hay piezas cargadas.";

    card.append(heading, text);
    grid.appendChild(card);
    el.contentWindowBody.appendChild(grid);
    syncGameSelection();
    return;
  }

  artworks.forEach((artwork, index) => {
    const card = document.createElement("article");
    card.className = "content-card artwork-window-card game-target";
    card.dataset.gameId = `artwork-${index}`;
    card.tabIndex = -1;

    const preview = document.createElement("div");
    preview.className = "content-artwork-preview";
    if (artwork.image) {
      preview.style.backgroundImage = `url("${resolveAssetPath(artwork.image)}")`;
    }

    const heading = document.createElement("h3");
    heading.className = "content-card-title";
    heading.textContent = artwork.title || `Pieza ${index + 1}`;

    const text = document.createElement("p");
    text.className = "content-card-text";
    text.textContent = artwork.note || "Pieza visual del álbum";

    card.append(preview, heading, text);
    grid.appendChild(card);
  });

  el.contentWindowBody.appendChild(grid);
  syncGameSelection();
}

function renderStoryWindow() {
  el.contentWindowKicker.textContent = "SECCIÓN";
  el.contentWindowTitle.textContent = albumConfig.story.title.toUpperCase();
  el.contentWindowBody.className = "content-window-body story-body";
  el.contentWindowBody.innerHTML = "";

  const shell = document.createElement("div");
  shell.className = "story-shell";

  const promptPanel = document.createElement("section");
  promptPanel.className = "story-choice-panel";

  const prompt = document.createElement("p");
  prompt.className = "story-prompt";
  prompt.textContent = albumConfig.story.prompt;

  const menu = document.createElement("div");
  menu.className = "story-choice-list";

  menu.append(
    createStoryChoiceButton("read", "LEER HISTORIA"),
    createStoryChoiceButton("listen", "ESCUCHARLA"),
  );

  const hint = document.createElement("p");
  hint.className = "story-choice-hint";
  hint.textContent = "WASD / FLECHAS PARA MOVERTE · ENTER PARA ELEGIR";

  promptPanel.append(prompt, menu, hint);

  const output = document.createElement("div");
  output.className = "story-output";

  if (state.storyMode === "listen") {
    renderStoryListenContent(output);
  } else if (state.storyMode === "read") {
    renderStoryReadContent(output);
  }

  shell.append(promptPanel, output);
  el.contentWindowBody.appendChild(shell);
  syncGameSelection(state.storyMode === "listen" ? "story-choice-listen" : "story-choice-read");
}

function createStoryChoiceButton(mode, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "story-choice-button game-target";
  button.dataset.gameId = `story-choice-${mode}`;
  button.classList.toggle("active", state.storyMode === mode);

  const leftBracket = document.createElement("span");
  leftBracket.className = "story-choice-bracket";
  leftBracket.textContent = ">";

  const buttonLabel = document.createElement("span");
  buttonLabel.className = "story-choice-label";
  buttonLabel.textContent = label;

  const rightBracket = document.createElement("span");
  rightBracket.className = "story-choice-bracket";
  rightBracket.textContent = "<";

  button.append(leftBracket, buttonLabel, rightBracket);
  button.addEventListener("click", () => {
    setStoryMode(mode, {
      autoPlay: mode === "listen",
      preferredSelectionId: `story-choice-${mode}`,
    });
  });

  return button;
}

function renderStoryReadContent(container) {
  const card = document.createElement("article");
  card.className = "content-card story-text-card";

  const heading = document.createElement("h3");
  heading.className = "content-card-title";
  heading.textContent = "LEER HISTORIA";

  card.appendChild(heading);

  albumConfig.story.paragraphs.forEach(paragraph => {
    const text = document.createElement("p");
    text.className = "content-card-text";
    text.textContent = paragraph;
    card.appendChild(text);
  });

  container.appendChild(card);
}

function renderStoryListenContent(container) {
  const panel = document.createElement("article");
  panel.className = "content-card story-listen-panel";

  const controls = document.createElement("div");
  controls.className = "story-control-row";

  const playButton = document.createElement("button");
  playButton.type = "button";
  playButton.className = "story-control-button game-target";
  playButton.dataset.gameId = "story-voice-play";
  playButton.id = "story-voice-play";
  playButton.textContent = "▶ REPRODUCIR VOZ";
  playButton.addEventListener("click", () => {
    playStoryVoice({ restart: true });
  });

  const pauseButton = document.createElement("button");
  pauseButton.type = "button";
  pauseButton.className = "story-control-button game-target";
  pauseButton.dataset.gameId = "story-voice-pause";
  pauseButton.id = "story-voice-pause";
  pauseButton.textContent = "❚❚ PAUSAR";
  pauseButton.addEventListener("click", () => {
    pauseStoryVoice();
  });

  controls.append(playButton, pauseButton);
  panel.append(controls);
  container.appendChild(panel);
  refreshStoryVoiceUI();
}

function renderInfoWindow(config, fallbackTitle) {
  const sections = Array.isArray(config?.sections) && config.sections.length
    ? config.sections
    : [
        {
          heading: fallbackTitle,
          text: "Agrega aquí el contenido de esta sección en el código.",
        },
      ];

  el.contentWindowKicker.textContent = "SECCIÓN";
  el.contentWindowTitle.textContent = (config?.title || fallbackTitle).toUpperCase();
  el.contentWindowBody.className = "content-window-body";
  el.contentWindowBody.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "content-grid";

  sections.forEach((section, index) => {
    const card = document.createElement("article");
    card.className = "content-card game-target";
    card.dataset.gameId = `${toGameToken(fallbackTitle)}-${index}`;
    card.tabIndex = -1;

    const heading = document.createElement("h3");
    heading.className = "content-card-title";
    heading.textContent = section.heading || `${fallbackTitle} ${index + 1}`;

    const text = document.createElement("p");
    text.className = "content-card-text";
    text.textContent = section.text || "Agrega aquí el contenido de esta tarjeta.";

    card.append(heading, text);
    grid.appendChild(card);
  });

  el.contentWindowBody.appendChild(grid);
  syncGameSelection();
}

function renderGameWindow() {
  el.contentWindowKicker.textContent = "SECCIÓN";
  el.contentWindowTitle.textContent = albumConfig.game.title.toUpperCase();
  el.contentWindowBody.className = "content-window-body game-body";
  el.contentWindowBody.innerHTML = "";

  const shell = document.createElement("div");
  shell.className = "game-shell";

  const message = document.createElement("div");
  message.className = "coming-soon-panel game-target";
  message.dataset.gameId = "nav-game-coming-soon";
  message.tabIndex = -1;
  message.innerHTML = "<span>COMING SOON</span>";

  shell.appendChild(message);
  el.contentWindowBody.appendChild(shell);
  syncGameSelection("nav-juego");
}

/* ==========================================================================
   9. MÓDULO HISTORIA (VOZ EN OFF)
   ========================================================================== */

function initStoryVoiceover() {
  if (!albumConfig.story.voiceoverSrc) return;

  const audio = new Audio(resolveAssetPath(albumConfig.story.voiceoverSrc));
  audio.preload = "metadata";

  audio.addEventListener("loadedmetadata", syncStoryVoiceMetrics);
  audio.addEventListener("timeupdate", syncStoryVoiceMetrics);
  audio.addEventListener("play", () => {
    state.storyVoiceStatus = "playing";
    refreshStoryVoiceUI();
  });
  audio.addEventListener("pause", () => {
    if (audio.ended) return;
    state.storyVoiceStatus = audio.currentTime > 0 ? "paused" : "idle";
    syncStoryVoiceMetrics();
  });
  audio.addEventListener("ended", () => {
    state.storyVoiceStatus = "ended";
    audio.currentTime = 0;
    syncStoryVoiceMetrics();
  });

  state.storyAudio = audio;
}

function setStoryMode(mode, options = {}) {
  const nextMode = mode === "listen" ? "listen" : "read";
  state.storyMode = nextMode;

  if (nextMode !== "listen") {
    stopStoryVoice();
  }

  if (state.panelView === "historia") {
    renderStoryWindow();
  }

  if (options.preferredSelectionId) {
    syncGameSelection(options.preferredSelectionId);
  }

  if (nextMode === "listen" && options.autoPlay) {
    playStoryVoice({ restart: true });
  }
}

function playStoryVoice(options = {}) {
  const { restart = false } = options;
  if (!state.storyAudio) return;

  if (!el.audio.paused) {
    pauseCurrentTrack();
  }

  if (restart) {
    state.storyAudio.currentTime = 0;
  }

  state.storyVoiceStatus = "loading";
  refreshStoryVoiceUI();

  const playPromise = state.storyAudio.play();
  if (playPromise?.catch) {
    playPromise.catch(() => {
      state.storyVoiceStatus = "error";
      refreshStoryVoiceUI();
    });
  }
}

function pauseStoryVoice() {
  if (!state.storyAudio) return;
  state.storyAudio.pause();
}

function stopStoryVoice() {
  if (!state.storyAudio) return;
  state.storyAudio.pause();
  state.storyAudio.currentTime = 0;
  state.storyVoiceStatus = "idle";
  syncStoryVoiceMetrics();
}

function syncStoryVoiceMetrics() {
  if (!state.storyAudio) return;

  state.storyVoiceTime = formatTime(state.storyAudio.currentTime || 0);
  state.storyVoiceDuration = isFinite(state.storyAudio.duration)
    ? formatTime(state.storyAudio.duration)
    : "--:--";

  refreshStoryVoiceUI();
}

function refreshStoryVoiceUI() {
  const status = document.getElementById("story-voice-status");
  const timing = document.getElementById("story-voice-time");
  const playButton = document.getElementById("story-voice-play");
  const pauseButton = document.getElementById("story-voice-pause");
  const stopButton = document.getElementById("story-voice-stop");

  if (status) status.textContent = getStoryVoiceStatusLabel();
  if (timing) timing.textContent = `${state.storyVoiceTime} / ${state.storyVoiceDuration}`;

  if (playButton) {
    playButton.classList.toggle("active", state.storyVoiceStatus === "playing" || state.storyVoiceStatus === "loading");
  }

  if (pauseButton) {
    pauseButton.classList.toggle("active", state.storyVoiceStatus === "paused");
  }

  if (stopButton) {
    stopButton.classList.toggle("active", state.storyVoiceStatus === "idle" || state.storyVoiceStatus === "ended");
  }
}

function getStoryVoiceStatusLabel() {
  if (state.storyVoiceStatus === "loading") return "... CARGANDO VOZ";
  if (state.storyVoiceStatus === "playing") return "▶ NARRACION ACTIVA";
  if (state.storyVoiceStatus === "paused") return "❚❚ NARRACION EN PAUSA";
  if (state.storyVoiceStatus === "ended") return "✓ NARRACION COMPLETA";
  if (state.storyVoiceStatus === "error") return "✕ NO SE PUDO REPRODUCIR";
  return "○ LISTA PARA SONAR";
}

/* ==========================================================================
   10. MÓDULO TIENDA (PRODUCTOS, CARRITO Y VISTA 3D)
   ========================================================================== */

function bindStoreEvents() {
  document.querySelectorAll("[data-store-add]").forEach(button => {
    button.addEventListener("click", () => {
      addStoreProduct(button.dataset.storeAdd);
    });
  });

  el.storeBagList?.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const removeButton = event.target.closest("[data-store-remove]");
    if (removeButton instanceof HTMLElement) {
      removeStoreItem(Number(removeButton.dataset.storeRemove));
      return;
    }

    const quantityButton = event.target.closest("[data-store-qty-action]");
    if (!(quantityButton instanceof HTMLElement)) return;

    const cartId = Number(quantityButton.dataset.storeQtyCart);
    const action = quantityButton.dataset.storeQtyAction;
    const item = state.storeBag.find(cartItem => cartItem.cartId === cartId);
    if (!item) return;

    const nextQuantity = action === "increase"
      ? item.quantity + 1
      : item.quantity - 1;
    changeStoreItemQuantity(cartId, nextQuantity);
  });

  el.storeBagList?.addEventListener("change", event => {
    if (!(event.target instanceof HTMLSelectElement)) return;
    if (!event.target.matches("[data-store-size]")) return;

    changeStoreItemSize(Number(event.target.dataset.storeSize), event.target.value);
  });

  el.storeBagList?.addEventListener("input", event => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (!event.target.matches("[data-store-quantity]")) return;

    changeStoreItemQuantity(Number(event.target.dataset.storeQuantity), Number(event.target.value), { keepFocus: true });
  });

  el.storeCheckoutButton?.addEventListener("click", openStoreCheckout);
  el.storeCheckoutClose?.addEventListener("click", closeStoreCheckout);
  el.storeCheckoutCancel?.addEventListener("click", closeStoreCheckout);
  el.storeCheckoutForm?.addEventListener("submit", handleStoreCheckoutSubmit);
  el.storeCheckoutForm?.addEventListener("change", event => {
    if (event.target instanceof HTMLInputElement && event.target.name === "paymentMethod") {
      clearStorePaymentPanel();
    }
  });
  el.storeTicketClose?.addEventListener("click", closeStoreTicket);
  el.storeTicketDone?.addEventListener("click", closeStoreTicket);
}

function getStoreProduct(productId) {
  return Array.from(document.querySelectorAll("[data-store-product]"))
    .find(product => product instanceof HTMLElement && product.dataset.storeProduct === productId);
}

function getStoreProductSizes(product) {
  return String(product.dataset.storeSizes || "S,M,L,XL")
    .split(",")
    .map(size => size.trim())
    .filter(Boolean);
}

function addStoreProduct(productId, requestedSize) {
  const product = getStoreProduct(productId);
  if (!(product instanceof HTMLElement)) return;

  const price = Number(product.dataset.storePrice);
  if (!Number.isFinite(price)) return;

  const sizes = getStoreProductSizes(product);
  const size = sizes.includes(requestedSize) ? requestedSize : (sizes[0] || "M");
  const existingItem = state.storeBag.find(item => item.productId === productId && item.size === size);

  if (existingItem) {
    existingItem.quantity = clampStoreQuantity(existingItem.quantity + 1);
    renderStoreBag();
    return;
  }

  state.storeBag.push({
    cartId: state.storeNextCartId,
    productId,
    name: product.dataset.storeName || "PRODUCTO",
    price,
    quantity: 1,
    size,
    sizes,
  });
  state.storeNextCartId += 1;

  renderStoreBag();
}

function removeStoreItem(cartId) {
  state.storeBag = state.storeBag.filter(item => item.cartId !== cartId);
  renderStoreBag();
  syncGameSelection("store-window-main");
}

function changeStoreItemSize(cartId, nextSize) {
  const item = state.storeBag.find(cartItem => cartItem.cartId === cartId);
  if (!item || !item.sizes.includes(nextSize)) return;

  item.size = nextSize;
  renderStoreBag();
}

function changeStoreItemQuantity(cartId, nextQuantity, options = {}) {
  const item = state.storeBag.find(cartItem => cartItem.cartId === cartId);
  if (!item) return;

  item.quantity = clampStoreQuantity(nextQuantity);
  renderStoreBag();

  if (options.keepFocus) {
    const quantityInput = el.storeBagList?.querySelector(`[data-store-quantity="${cartId}"]`);
    if (quantityInput instanceof HTMLInputElement) {
      quantityInput.focus();
      quantityInput.select();
    }
  }
}

function clampStoreQuantity(value) {
  const quantity = Number.parseInt(value, 10);
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(Math.max(quantity, 1), 99);
}

function getStoreItemCount() {
  return state.storeBag.reduce((sum, item) => sum + clampStoreQuantity(item.quantity), 0);
}

function getStoreSubtotal() {
  return state.storeBag.reduce((sum, item) => {
    return sum + (Number(item.price) || 0) * clampStoreQuantity(item.quantity);
  }, 0);
}

function getStoreShipping() {
  return getStoreItemCount() > 0 ? STORE_SHIPPING_FEE : 0;
}

function getStoreTotal() {
  return getStoreSubtotal() + getStoreShipping();
}

function formatStoreMoney(value, options = {}) {
  const amount = Number(value) || 0;
  const digits = options.cents ? 2 : 0;
  return `RD$${amount.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

function renderStoreBag() {
  if (!el.storeBagList || !el.storeBagCount || !el.storeTotal || !el.storeRegisterTotal) return;

  const itemCount = getStoreItemCount();
  const shipping = getStoreShipping();
  const total = getStoreTotal();
  el.storeBagCount.textContent = `${itemCount} ${itemCount === 1 ? "ITEM" : "ITEMS"}`;
  if (el.storeShipping) el.storeShipping.textContent = formatStoreMoney(shipping);
  el.storeTotal.textContent = formatStoreMoney(total);
  el.storeRegisterTotal.textContent = formatStoreMoney(total, { cents: true });

  if (el.storeCheckoutButton instanceof HTMLButtonElement) {
    el.storeCheckoutButton.disabled = itemCount === 0;
  }

  if (!itemCount) closeStoreCheckout();

  el.storeBagList.innerHTML = "";

  if (!itemCount) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "store-bag-empty";
    emptyItem.textContent = "BOLSA VACIA";
    el.storeBagList.appendChild(emptyItem);
    return;
  }

  state.storeBag.forEach(item => {
    const lineItem = document.createElement("li");
    lineItem.className = "store-bag-item";

    const itemMain = document.createElement("div");
    itemMain.className = "store-bag-main";

    const copy = document.createElement("span");
    copy.className = "store-bag-name";
    copy.textContent = item.name;

    const price = document.createElement("strong");
    price.textContent = formatStoreMoney(item.price * clampStoreQuantity(item.quantity));

    itemMain.append(copy, price);

    const options = document.createElement("div");
    options.className = "store-bag-options";

    const sizeLabel = document.createElement("label");
    sizeLabel.className = "store-bag-field";
    const sizeCaption = document.createElement("span");
    sizeCaption.textContent = "TALLA";
    const sizeSelect = document.createElement("select");
    sizeSelect.className = "store-size-select";
    sizeSelect.dataset.storeSize = String(item.cartId);
    item.sizes.forEach(size => {
      const option = document.createElement("option");
      option.value = size;
      option.textContent = size;
      option.selected = size === item.size;
      sizeSelect.appendChild(option);
    });
    sizeLabel.append(sizeCaption, sizeSelect);

    const quantityLabel = document.createElement("label");
    quantityLabel.className = "store-bag-field";
    const quantityCaption = document.createElement("span");
    quantityCaption.textContent = "CANT";

    const quantityControl = document.createElement("div");
    quantityControl.className = "store-qty-control";

    const decreaseButton = document.createElement("button");
    decreaseButton.className = "store-qty-button game-target";
    decreaseButton.type = "button";
    decreaseButton.dataset.storeQtyAction = "decrease";
    decreaseButton.dataset.storeQtyCart = String(item.cartId);
    decreaseButton.dataset.gameId = `store-qty-minus-${item.cartId}`;
    decreaseButton.setAttribute("aria-label", `Bajar cantidad de ${item.name}`);
    decreaseButton.textContent = "-";

    const quantityInput = document.createElement("input");
    quantityInput.className = "store-qty-input";
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.max = "99";
    quantityInput.inputMode = "numeric";
    quantityInput.value = String(clampStoreQuantity(item.quantity));
    quantityInput.dataset.storeQuantity = String(item.cartId);
    quantityInput.setAttribute("aria-label", `Cantidad de ${item.name}`);

    const increaseButton = document.createElement("button");
    increaseButton.className = "store-qty-button game-target";
    increaseButton.type = "button";
    increaseButton.dataset.storeQtyAction = "increase";
    increaseButton.dataset.storeQtyCart = String(item.cartId);
    increaseButton.dataset.gameId = `store-qty-plus-${item.cartId}`;
    increaseButton.setAttribute("aria-label", `Subir cantidad de ${item.name}`);
    increaseButton.textContent = "+";

    quantityControl.append(decreaseButton, quantityInput, increaseButton);
    quantityLabel.append(quantityCaption, quantityControl);
    options.append(sizeLabel, quantityLabel);

    const removeButton = document.createElement("button");
    removeButton.className = "store-remove-button game-target";
    removeButton.type = "button";
    removeButton.dataset.storeRemove = String(item.cartId);
    removeButton.dataset.gameId = `store-remove-${item.cartId}`;
    removeButton.setAttribute("aria-label", `Quitar ${item.name} del carrito`);
    removeButton.textContent = "QUITAR";

    lineItem.append(itemMain, options, removeButton);
    el.storeBagList.appendChild(lineItem);
  });

  syncGameTargetListeners();
}

function openStoreCheckout() {
  if (!el.storeCheckoutModal || !el.storeCheckoutForm || getStoreItemCount() === 0) return;

  el.storeCheckoutForm.reset();
  clearStoreCheckoutValidation();
  clearStorePaymentPanel();
  if (el.storeTicketModal) el.storeTicketModal.hidden = true;
  renderStoreTicket(null);
  el.storeCheckoutModal.hidden = false;

  window.setTimeout(() => {
    const nameInput = getCheckoutField("name");
    if (nameInput instanceof HTMLInputElement) nameInput.focus();
  }, 0);
}

function closeStoreCheckout() {
  if (!el.storeCheckoutModal) return;

  el.storeCheckoutModal.hidden = true;
  clearStoreCheckoutValidation();
  clearStorePaymentPanel();
  if (el.storeCheckoutButton instanceof HTMLButtonElement && !el.storeCheckoutButton.disabled) {
    el.storeCheckoutButton.focus();
  }
}

function openStoreTicket() {
  if (!el.storeTicketModal) return;

  if (el.storeCheckoutModal) el.storeCheckoutModal.hidden = true;
  el.storeTicketModal.hidden = false;

  window.setTimeout(() => {
    if (el.storeTicketDone instanceof HTMLButtonElement) el.storeTicketDone.focus();
  }, 0);
}

function closeStoreTicket() {
  if (el.storeTicketModal) el.storeTicketModal.hidden = true;
  renderStoreTicket(null);
  if (el.storeCheckoutButton instanceof HTMLButtonElement && !el.storeCheckoutButton.disabled) {
    el.storeCheckoutButton.focus();
  }
}

/* --- Pagos y envio automatico de ordenes por correo (Cloudflare Worker + Resend) --- */

async function sendStoreOrderEmail(order) {
  if (!STORE_ORDER_ENDPOINT) return { ok: false, reason: "not-configured" };

  try {
    const response = await fetch(STORE_ORDER_ENDPOINT, {
      method: "POST",
      // text/plain evita el preflight CORS que Apps Script no responde bien.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(order),
    });

    if (!response.ok) return { ok: false, reason: "http-error" };
    return { ok: true };
  } catch (error) {
    console.error("No se pudo enviar la orden por correo:", error);
    return { ok: false, reason: "network-error" };
  }
}

async function sendStorePaymentRequest(action, payload) {
  if (!STORE_ORDER_ENDPOINT) return { ok: false, reason: "not-configured" };

  try {
    const response = await fetch(STORE_ORDER_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
     body: JSON.stringify({ action, ...payload }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.ok === false) {
      return { ok: false, reason: data.error || "http-error", data };
    }
    return { ok: true, data };
  } catch (error) {
    console.error("No se pudo procesar el pago:", error);
    return { ok: false, reason: "network-error" };
  }
}

function setStoreTicketStatus(text, state) {
  const status = el.storeTicket?.querySelector(".store-ticket-status");
  if (!status) return;

  status.textContent = text;
  status.classList.remove("store-ticket-status--ok", "store-ticket-status--error");
  if (state === "ok") status.classList.add("store-ticket-status--ok");
  if (state === "error") status.classList.add("store-ticket-status--error");
}

function handleStoreCheckoutSubmit(event) {
  event.preventDefault();
  if (!el.storeCheckoutForm) return;

  clearStorePaymentPanel();
  const order = createStoreOrderFromCheckout();
  if (!order) return;

  if (order.payment.method === "paypal") {
    prepareStorePayPalPayment(order);
    return;
  }

  completeStoreOrder(order, { sendEmail: true });
}

function createStoreOrderFromCheckout() {
  if (!el.storeCheckoutForm) return null;

  const formData = new FormData(el.storeCheckoutForm);
  const customer = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    address: String(formData.get("address") || "").trim(),
    city: String(formData.get("city") || "").trim(),
    country: String(formData.get("country") || "").trim(),
    zip: String(formData.get("zip") || "").trim(),
  };

  if (!validateStoreCheckout(customer)) {
    setStoreCheckoutError(true);
    return null;
  }

  const cart = state.storeBag.map(item => ({
    productId: item.productId,
    name: item.name,
    size: item.size,
    quantity: clampStoreQuantity(item.quantity),
    unitPrice: item.price,
    total: item.price * clampStoreQuantity(item.quantity),
  }));
  const total = getStoreTotal();
  const order = {
    orderNumber: createStoreOrderNumber(),
    customer,
    items: cart,
    subtotal: getStoreSubtotal(),
    shipping: getStoreShipping(),
    total,
    status: "Pago pendiente",
    payment: {
      method: getSelectedStorePaymentMethod(),
      status: "pending",
      currency: "DOP",
    },
    createdAt: new Date(),
  };

  return order;
}

function completeStoreOrder(order, options = {}) {
  state.storeLastOrder = order;
  state.storePendingOrder = null;
  console.log(order);
  renderStoreTicket(order);
  openStoreTicket();
  if (options.sendEmail) {
    submitStoreOrderEmail(order);
  } else if (options.statusText) {
    setStoreTicketStatus(options.statusText, options.statusState || "ok");
  }
}

function getSelectedStorePaymentMethod() {
  const field = el.storeCheckoutForm?.elements.namedItem("paymentMethod");
  if (field instanceof RadioNodeList) return String(field.value || "paypal");
  if (field instanceof HTMLInputElement) return field.value || "paypal";
  return "paypal";
}

function clearStorePaymentPanel() {
  state.storePendingOrder = null;
  if (el.storePaymentPanel) el.storePaymentPanel.hidden = true;
  if (el.storePaymentMessage) {
    el.storePaymentMessage.textContent = "";
    el.storePaymentMessage.classList.remove("store-payment-message--error", "store-payment-message--ok");
  }
  if (el.storePayPalButtons) el.storePayPalButtons.innerHTML = "";
}

function setStorePaymentMessage(text, stateName = "") {
  if (!el.storePaymentPanel || !el.storePaymentMessage) return;
  el.storePaymentPanel.hidden = false;
  el.storePaymentMessage.textContent = text;
  el.storePaymentMessage.classList.remove("store-payment-message--error", "store-payment-message--ok");
  if (stateName) el.storePaymentMessage.classList.add(`store-payment-message--${stateName}`);
}

async function prepareStorePayPalPayment(order) {
  if (!STORE_PAYPAL_CLIENT_ID) {
    setStorePaymentMessage("Falta configurar el PayPal Client ID en script.js.", "error");
    return;
  }

  state.storePendingOrder = order;
  setStorePaymentMessage("Conectando con PayPal...");

  try {
    await loadStorePayPalSdk();
    if (!window.paypal || !el.storePayPalButtons) throw new Error("PayPal SDK no disponible.");

    el.storePayPalButtons.innerHTML = "";
    setStorePaymentMessage("Confirma el pago con PayPal para completar la orden.");

    window.paypal.Buttons({
      style: {
        layout: "vertical",
        color: "gold",
        shape: "rect",
        label: "paypal",
      },
      createOrder: async () => {
        const result = await sendStorePaymentRequest("paypal-create-order", { order });
        if (!result.ok) throw new Error(result.reason || "No se pudo crear la orden PayPal.");
        return result.data.paypalOrderId;
      },
      onApprove: async data => {
        setStorePaymentMessage("Capturando pago y enviando correo...");
        const result = await sendStorePaymentRequest("paypal-capture-order", {
          order,
          paypalOrderId: data.orderID,
        });
        if (!result.ok) throw new Error(result.reason || "No se pudo confirmar el pago.");

        const paidOrder = result.data.order || {
          ...order,
          status: "Pago confirmado",
          payment: {
            ...order.payment,
            status: "paid",
            provider: "paypal",
            providerOrderId: data.orderID,
          },
        };
        completeStoreOrder(paidOrder, {
          sendEmail: false,
          statusText: "Pago confirmado y correo enviado.",
          statusState: "ok",
        });
      },
      onError: error => {
        console.error("PayPal checkout error:", error);
        setStorePaymentMessage("PayPal no pudo completar el pago. Intenta otra vez.", "error");
      },
    }).render(el.storePayPalButtons);
  } catch (error) {
    console.error(error);
    setStorePaymentMessage("No se pudo cargar PayPal. Revisa la configuracion del checkout.", "error");
  }
}

function loadStorePayPalSdk() {
  if (window.paypal) return Promise.resolve();
  if (state.storePayPalSdkPromise) return state.storePayPalSdkPromise;

  const script = document.createElement("script");
  const params = new URLSearchParams({
    "client-id": STORE_PAYPAL_CLIENT_ID,
    currency: STORE_PAYPAL_CURRENCY,
    intent: "capture",
  });
  script.src = `https://www.paypal.com/sdk/js?${params.toString()}`;
  script.async = true;

  state.storePayPalSdkPromise = new Promise((resolve, reject) => {
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", reject, { once: true });
  });

  document.head.appendChild(script);
  return state.storePayPalSdkPromise;
}

async function submitStoreOrderEmail(order) {
  setStoreTicketStatus("Enviando orden por correo...", "sending");

  const result = await sendStoreOrderEmail(order);

  // Si el usuario ya cerro el ticket o abrio uno nuevo, no pisar el estado actual.
  if (state.storeLastOrder !== order) return;

  if (result.ok) {
    setStoreTicketStatus("Orden registrada y enviada por correo.", "ok");
  } else if (result.reason === "not-configured") {
    setStoreTicketStatus("Orden registrada. Falta conectar el envio automatico a Gmail.", "error");
  } else {
    setStoreTicketStatus("Orden registrada, pero fallo el envio automatico del correo.", "error");
  }
}

function validateStoreCheckout(customer) {
  clearStoreCheckoutValidation();

  const invalidFields = [];
  if (!customer.name) invalidFields.push("name");
  if (!isValidStoreEmail(customer.email)) invalidFields.push("email");
  if (!customer.phone) invalidFields.push("phone");
  if (!customer.country) invalidFields.push("country");
  if (!customer.city) invalidFields.push("city");
  if (!customer.address) invalidFields.push("address");
  if (!customer.zip) invalidFields.push("zip");

  invalidFields.forEach(fieldName => {
    const field = getCheckoutField(fieldName);
    field?.classList.add("is-invalid");
  });

  return invalidFields.length === 0;
}

function getCheckoutField(fieldName) {
  return el.storeCheckoutForm?.elements.namedItem(fieldName) || null;
}

function isValidStoreEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clearStoreCheckoutValidation() {
  setStoreCheckoutError(false);
  el.storeCheckoutForm?.querySelectorAll(".is-invalid").forEach(field => {
    field.classList.remove("is-invalid");
  });
}

function setStoreCheckoutError(isVisible) {
  if (!el.storeCheckoutError) return;
  el.storeCheckoutError.hidden = !isVisible;
}

function createStoreOrderNumber() {
  const dateStamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const sequence = String(state.storeNextOrderId++).padStart(4, "0");
  return `DM-${dateStamp}-${sequence}`;
}

function renderStoreTicket(order) {
  if (!el.storeTicket) return;

  el.storeTicket.hidden = !order;
  el.storeTicket.innerHTML = "";
  if (!order) return;

  const title = document.createElement("h3");
  title.textContent = `Ticket ${order.orderNumber}`;

  const status = document.createElement("p");
  status.className = "store-ticket-status";
  status.textContent = "Orden registrada.";

  const customer = document.createElement("div");
  customer.className = "store-ticket-block";
  customer.innerHTML = `
    <strong>Cliente</strong>
    <span>${escapeStoreHtml(order.customer.name)} / ${escapeStoreHtml(order.customer.email)}</span>
    <span>${escapeStoreHtml(order.customer.phone)}</span>
    <span>${escapeStoreHtml(order.customer.address)}, ${escapeStoreHtml(order.customer.city)}, ${escapeStoreHtml(order.customer.country)} ${escapeStoreHtml(order.customer.zip)}</span>
  `;

  const items = document.createElement("ol");
  items.className = "store-ticket-items";
  order.items.forEach(item => {
    const line = document.createElement("li");
    line.className = "store-ticket-item";
    line.innerHTML = `
      <span class="store-ticket-item-name">${item.quantity}x ${escapeStoreHtml(item.name)} (${escapeStoreHtml(item.size)})</span>
      <span class="store-ticket-item-price">${formatStoreMoney(item.total)}</span>
    `;
    items.appendChild(line);
  });

  const total = document.createElement("div");
  total.className = "store-ticket-total";
  total.innerHTML = `<span>Total</span><span>${formatStoreMoney(order.total)}</span>`;

  el.storeTicket.append(title, status, customer, items, total);
}

function escapeStoreHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

/* ==========================================================================
   11. SISTEMA DE NAVEGACIÓN Y TECLADO (GAME ACCESS)
   ========================================================================== */

function bindGameNavigation() {
  document.addEventListener("keydown", handleGameKeydown);
  syncGameTargetListeners();
}

function handleGameKeydown(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target instanceof HTMLElement && (event.target.matches("input, select, textarea") || event.target.isContentEditable)) return;

  const command = normalizeGameCommand(event.key);
  if (!command) return;

  event.preventDefault();

  if (command === "confirm") {
    activateGameTarget();
    return;
  }

  moveGameSelection(command);
}

function normalizeGameCommand(key) {
  const loweredKey = key.toLowerCase();
  if (loweredKey === "arrowup" || loweredKey === "w") return "up";
  if (loweredKey === "arrowdown" || loweredKey === "s") return "down";
  if (loweredKey === "arrowleft" || loweredKey === "a") return "left";
  if (loweredKey === "arrowright" || loweredKey === "d") return "right";
  if (loweredKey === "enter" || loweredKey === " " || loweredKey === "spacebar") return "confirm";
  return null;
}

function moveGameSelection(direction) {
  const visibleTargets = getVisibleGameTargets();
  if (!visibleTargets.length) return;

  const currentTarget = visibleTargets.find(target => target.dataset.gameId === state.gameTargetId) || visibleTargets[0];
  const nextTarget = findNextGameTarget(currentTarget, visibleTargets, direction);
  if (nextTarget) setGameSelection(nextTarget);
}

function activateGameTarget() {
  const activeTarget = findVisibleGameTargetById(state.gameTargetId);
  if (!activeTarget) {
    syncGameSelection();
    return;
  }

  if ("click" in activeTarget) activeTarget.click();
}

function syncGameTargetListeners() {
  document.querySelectorAll("[data-game-id]").forEach(target => {
    if (!(target instanceof HTMLElement) || target.dataset.gameBound === "true") return;

    target.dataset.gameBound = "true";
    target.addEventListener("focus", () => setGameSelection(target, false));
    target.addEventListener("click", () => setGameSelection(target, false));
  });
}

function syncGameSelection(preferredId = state.gameTargetId) {
  syncGameTargetListeners();

  const visibleTargets = getVisibleGameTargets();
  if (!visibleTargets.length) {
    clearGameSelection();
    return;
  }

  const preferredTarget = preferredId
    ? visibleTargets.find(target => target.dataset.gameId === preferredId)
    : null;
  const activeTarget = visibleTargets.find(target => target.classList.contains("active"));
  const nextTarget = preferredTarget || activeTarget || visibleTargets[0];

  setGameSelection(nextTarget, false);
}

function setGameSelection(target, shouldScroll = true) {
  if (!(target instanceof HTMLElement) || !isGameTargetVisible(target)) return;

  document.querySelectorAll(".game-selected").forEach(selected => {
    if (selected !== target) selected.classList.remove("game-selected");
  });

  target.classList.add("game-selected");
  state.gameTargetId = target.dataset.gameId || null;

  if (shouldScroll) {
    target.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }
}

function clearGameSelection() {
  document.querySelectorAll(".game-selected").forEach(selected => {
    selected.classList.remove("game-selected");
  });
  state.gameTargetId = null;
}

function findVisibleGameTargetById(targetId) {
  if (!targetId) return null;
  return getVisibleGameTargets().find(target => target.dataset.gameId === targetId) || null;
}

function getVisibleGameTargets() {
  return Array.from(document.querySelectorAll("[data-game-id]")).filter(isGameTargetVisible);
}

function findNextGameTarget(currentTarget, targets, direction) {
  const currentRect = currentTarget.getBoundingClientRect();
  const currentCenter = getRectCenter(currentRect);
  const isHorizontal = direction === "left" || direction === "right";

  let bestTarget = null;
  let bestScore = Number.POSITIVE_INFINITY;

  targets.forEach(target => {
    if (target === currentTarget) return;

    const rect = target.getBoundingClientRect();
    const center = getRectCenter(rect);
    const deltaX = center.x - currentCenter.x;
    const deltaY = center.y - currentCenter.y;

    const primaryDistance = direction === "left"
      ? -deltaX
      : direction === "right"
        ? deltaX
        : direction === "up"
          ? -deltaY
          : deltaY;

    if (primaryDistance <= 0) return;

    const secondaryDistance = Math.abs(isHorizontal ? deltaY : deltaX);
    const sharesLane = isHorizontal
      ? rect.bottom >= currentRect.top && rect.top <= currentRect.bottom
      : rect.right >= currentRect.left && rect.left <= currentRect.right;
    const score = primaryDistance * 100 + secondaryDistance - (sharesLane ? 60 : 0);

    if (score < bestScore) {
      bestScore = score;
      bestTarget = target;
    }
  });

  return bestTarget;
}

function getRectCenter(rect) {
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

function isGameTargetVisible(target) {
  if (!(target instanceof HTMLElement) || target.hidden || target.closest("[hidden]")) return false;

  const styles = window.getComputedStyle(target);
  if (styles.display === "none" || styles.visibility === "hidden") return false;

  const rect = target.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

/* ==========================================================================
   12. FUNCIONES DE UTILIDAD Y AYUDANTES
   ========================================================================== */

function initStartupSound() {
  if (!albumConfig.startupSound?.src) return;

  const audio = new Audio(resolveAssetPath(albumConfig.startupSound.src));
  audio.preload = "auto";
  audio.volume = albumConfig.startupSound.volume;

  state.startupAudio = audio;
}

function playStartupSound() {
  if (!state.startupAudio || state.startupPlayed) return;

  state.startupPlayed = true;
  state.startupPending = false;
  state.startupAudio.currentTime = 0;

  const playPromise = state.startupAudio.play();
  if (playPromise?.catch) {
    playPromise.catch(() => {
      state.startupPlayed = false;
      state.startupPending = true;
    });
  }
}

function retryPendingStartupSound() {
  if (!state.startupPending || state.startupPlayed) return;
  playStartupSound();
}

function resolveAssetPath(path) {
  try {
    const normalizedPath = String(path)
      .split("/")
      .map(segment => {
        if (!segment) return segment;
        try {
          return encodeURIComponent(decodeURIComponent(segment));
        } catch {
          return encodeURIComponent(segment);
        }
      })
      .join("/");

    return new URL(normalizedPath, document.baseURI).href;
  } catch {
    return encodeURI(path);
  }
}

function getPlaylistTotal() {
  const total = state.playlist.reduce((sum, track) => sum + timeToSeconds(track.duration), 0);
  return formatTime(total);
}

function getCreditValues(values) {
  if (!Array.isArray(values) || !values.length) return ["Agregar en código"];
  return values;
}

function tickClock() {
  const refresh = () => {
    const now = new Date();

    el.currentClock.textContent = now.toLocaleTimeString("es-DO", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    if (el.desktopClock) {
      el.desktopClock.textContent = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    }
  };

  refresh();
  setInterval(refresh, 1000);
}

function wait(duration) {
  return new Promise(resolve => {
    window.setTimeout(resolve, duration);
  });
}

function timeToSeconds(value) {
  if (!value || !value.includes(":")) return 0;
  const [minutesText, secondsText] = value.split(":");
  const minutes = Number(minutesText);
  const seconds = Number(secondsText);
  if (!isFinite(minutes) || !isFinite(seconds)) return 0;
  return minutes * 60 + seconds;
}

function formatTime(seconds) {
  if (!isFinite(seconds)) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function toGameToken(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* ==========================================================================
   EJECUCIÓN INICIAL
   ========================================================================== */

init();

/* mantiene el teclado dentro del juego: si el foco se queda en la pagina, WASD no mueve al personaje */
(function keepGameFocus() {
  const refocus = () => {
    try { if (state.windows.juego?.open && !state.windows.juego.minimized) getGameFrame()?.contentWindow?.focus(); } catch (e) {}
  };
  document.addEventListener("pointerup", event => { if (event.target.closest && event.target.closest("#window-juego")) window.setTimeout(refocus, 30); });
  document.getElementById("window-juego")?.addEventListener("pointerenter", refocus);
  window.addEventListener("focus", () => window.setTimeout(refocus, 30));
})();

/* ===== INSTALAR APP + service worker (no toca el juego) ===== */
(function () {
  "use strict";

  // 1) Service worker: permite instalar la web y abrirla sin internet si ya se visito
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  var dialog = document.getElementById("install-dialog");
  if (!dialog) return;
  var lead = document.getElementById("install-lead");
  var steps = document.getElementById("install-steps");
  var note = document.getElementById("install-note");
  var goBtn = document.getElementById("install-go");
  var openers = Array.prototype.slice.call(document.querySelectorAll("[data-install-open]"));
  var deferred = null;

  function isStandalone() {
    try {
      if (window.navigator.standalone === true) return true;
      return ["standalone", "fullscreen", "minimal-ui"].some(function (m) {
        return window.matchMedia("(display-mode: " + m + ")").matches;
      });
    } catch (e) { return false; }
  }

  function platform() {
    var ua = navigator.userAgent || "";
    var iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/.test(ua) || iPadOS) return "ios";
    if (/Android/.test(ua)) return "android";
    return "desktop";
  }

  function refreshOpeners() {
    var hide = isStandalone();
    openers.forEach(function (b) { b.hidden = hide; });
  }

  function fill(text, list, noteText) {
    lead.textContent = text;
    steps.innerHTML = "";
    (list || []).forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      steps.appendChild(li);
    });
    note.textContent = noteText || "";
  }

  function render() {
    var p = platform();
    var inApp = /FBAN|FBAV|Instagram|TikTok|Line\/|; wv\)/.test(navigator.userAgent || "");
    goBtn.hidden = true;
    if (deferred) {
      fill("Instala DRACOMANIA como app: queda en tu pantalla de inicio y abre a pantalla completa.", [], "");
      goBtn.hidden = false;
    } else if (p === "ios") {
      fill("En iPhone / iPad se instala desde Safari:", [
        "Abre dracomania.com en Safari (no dentro de Instagram, TikTok ni otro navegador).",
        "Toca el botón Compartir (el cuadrito con la flecha hacia arriba).",
        "Baja y toca 'Añadir a pantalla de inicio'.",
        "Toca 'Añadir'. Listo: aparece el ícono de DRACOMANIA."
      ], inApp ? "Parece que estás dentro de otra app: abre el enlace en Safari." : "");
    } else if (p === "android") {
      fill("En Android se instala desde Chrome:", [
        "Toca el menú de los tres puntos (arriba a la derecha).",
        "Toca 'Instalar app' o 'Añadir a pantalla de inicio'.",
        "Confirma. Aparece el ícono de DRACOMANIA."
      ], inApp ? "Parece que estás dentro de otra app: abre el enlace en Chrome." : "Si no aparece la opción, recarga la página e intenta de nuevo.");
    } else {
      fill("En PC se instala desde Chrome o Edge:", [
        "Busca el ícono de instalar al final de la barra de direcciones, o abre el menú del navegador.",
        "Elige 'Instalar DRACOMANIA'.",
        "Se abre como programa propio y queda en tu escritorio."
      ], "Firefox y Safari de Mac no instalan webs como app.");
    }
  }

  function open() { render(); dialog.hidden = false; }
  function close() { dialog.hidden = true; }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (!dialog.hidden) render();
  });

  window.addEventListener("appinstalled", function () {
    deferred = null;
    refreshOpeners();
    close();
  });

  openers.forEach(function (b) {
    b.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var menu = document.getElementById("start-menu");
      var sb = document.getElementById("start-button");
      if (menu && !menu.hidden) {
        menu.hidden = true;
        if (sb) sb.classList.remove("is-open");
      }
      open();
    });
  });

  Array.prototype.forEach.call(dialog.querySelectorAll("[data-install-close]"), function (b) {
    b.addEventListener("click", close);
  });
  dialog.addEventListener("click", function (ev) { if (ev.target === dialog) close(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !dialog.hidden) close(); });

  goBtn.addEventListener("click", function () {
    if (!deferred) return;
    var d = deferred;
    deferred = null;
    goBtn.hidden = true;
    d.prompt();
    if (d.userChoice) d.userChoice.then(function () { refreshOpeners(); close(); }).catch(function () {});
  });

  refreshOpeners();
  try {
    window.matchMedia("(display-mode: standalone)").addEventListener("change", refreshOpeners);
  } catch (e) {}
})();
